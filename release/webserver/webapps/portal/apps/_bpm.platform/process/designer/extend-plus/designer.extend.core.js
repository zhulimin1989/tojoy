//右键菜单添加"属性"和"流程属性" 功能
Designer.contextMenu.show = function (x, y) {
	this.menuPos.x = x;
	this.menuPos.y = y;
	var menu = $("#designer_contextmenu");
	var currentFocus = Utils.getShapeByPosition(x, y, false);
    //鼠标右键画布不显示流程属性
	/*if(currentFocus == null){
	    return "";
    }*/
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
        menu.children(".devi_selectall").hide();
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
            menu.children(".devi_selectall").hide();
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
            menu.children("li[ac=location]").show();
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
                menu.children("li[ac=copyCurrentShape]").show();
				menu.children("li[ac=copyFormToAll]").show();
				menu.children("li[ac=copyCommentsToAll]").show();
				menu.children("li[ac=copyEventTriggerToAll]").show();
			}
			if (shape.bpmnName == BPMN_TYPE_USER_TASK || shape.name == "linker") {
				if (window.PropertiesTpl ||window.isPropertiestpl) {
					menu.children("li[ac=exportPropertiesToTpl]").show();
					menu.children("li[ac=refencePropertiesTpl]").show();
					if(typeof(PropertiesTpl) == "undefined"){
					    window.vueLoadJSPromise("../apps/com.actionsoft.apps.addons.propertiestpl/js/com.actionsoft.apps.addons.tpl.properties.js");
                        window.vueLoadCSSPromise("../apps/com.actionsoft.apps.addons.propertiestpl/css/com.actionsoft.apps.addons.tpl.properties.css");
                    }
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
    let undoStackLength = MessageSource.undoStack.stack.length;
	if(undoStackLength > 0){
        menu.children("li[ac=undo]").show();
    }else {
        menu.children("li[ac=undo]").hide();
    }
    let redoStackLength = MessageSource.redoStack.stack.length;
	if(redoStackLength > 0){
        menu.children("li[ac=redo]").show();
    }else {
        menu.children("li[ac=redo]").hide();
    }
	if(redoStackLength == 0 && undoStackLength == 0){
        menu.children("li[ac=undo]").prev().hide();
    }
	if (Designer.status == "running") {
		menu.children("li[ac=delete]").hide();
		menu.children("li[ac=cut]").hide();
        menu.children("li[ac=cut]").prev().hide();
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
	} else if (action == "forward") {
        Designer.layerShapes("forward");
    } else if (action == "back") {
		Designer.layerShapes("back");
	} else if (action == "backward") {
        Designer.layerShapes("backward");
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
        try{
            window.checkProcessNodeName(this.menuPos.shape.id);
        }catch (e) {
        }
	} else if (action == "subProcess") {
		BPMNBiz.openSubProcess(this.menuPos.shape);
	} else if (action == "processAttribute") {
        try{
            window.openConfigPageEvent();
        }catch (e) {
        }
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
            var ajaxSid = "";
            try {
                ajaxSid = parent.$("[name='sid']").val()
            } catch (e) {
                ajaxSid = $("#sid").val()
            }
            var appId = $("#appId").val();
            var processDefId = process.processDefId;
            var elementId = shape.id;
            var nodeType = shape.bpmnName;
            $.ajax({
                type: "POST", contentType: "application/json;charset=UTF-8", async: false, url: (typeof production !== "undefined" && production === false ? axiosBaseUrl : "./") + "jd?sid=" + ajaxSid + "&cmd=CONSOLE_M_PROCESS_DESIGNER_REMOVE_NODE_CHECK&appId=" + appId + "&processDefId=" + processDefId + "&elementId=" + elementId + "&nodeType=" + nodeType, success: function (r) {
                    if(r.result == "warning" || r.result == "error"){
                        window.vueSimpleAlert(r.result,r.msg);
                    }else {
                        Model.remove(selected);
                        try {
                            window.resetConfigPage();
                        } catch (e) {
                        }
                    }
                }, error: function (a) {
                }
            });
		} else {
			Model.remove(selected);
            try {
                window.resetConfigPage();
            } catch (e) {
            }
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
            Utils.unselect(undefined, function () {
                if (selectIds.length > 0) {
                    Utils.selectShape(selectIds);
                }
            });
		} else if (Utils.selectIds.indexOf(shapeId) < 0) {
            Utils.unselect(true, function () {
                Utils.selectShape(shapeId);
            });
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
		//点击选择图形时调用vue打开图形属性
		var shape = Model.getShapeById(shapeId);
		if (!(shape.locked && document.getElementById("tplSource").value != "") && shape.bpmnName != "sequenceFlow") {
			try{
				window.checkProcessNodeName(shapeId);
			}catch (e) {
			}
		}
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

/**
 * 取消选择
 */
Utils.unselect = function (isInitSelect,callback) {
    var that = this;
    window.isChangeNode().then(function (val) {
        if (val === false) {
            return;
        }
        if (typeof (isInitSelect) == "undefined") {
            //点击画布空白时调用vue打开隐藏图形属性
            try {
                window.checkProcessNodeName("");
            } catch (e) {
            }
        }
        var ids = that.selectIds;
        that.selectIds = [];
        for (var i = 0; i < ids.length; i++) {
            var shapeId = ids[i];
            var shape = Model.getShapeById(shapeId);
            if (shape && shape.name == "linker") {
                Designer.painter.renderLinker(shape);
            }
        }
        $("#shape_controls").hide();
        Utils.removeLockers();
        Utils.removeAnchors();
        if (typeof (isInitSelect) != "undefined" && isInitSelect) {
            var param = {"isInitSelect": true}
            Designer.events.push("vueDesignerSelectChanged", param);
        } else {
            Designer.events.push("selectChanged");
        }
        that.hideLinkerCursor();
        that.hideLinkerControls();
        if(callback){
            callback();
        }
    });
};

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
		/*if (shape.name == "textAnnotation") {
			Designer.op.editShapeText(shape);
		} else {
			//AWS修改，流程设计器在运行时刻需要隐藏节点
			if (!(shape.locked && $("#tplSource").val() != "")) {
				BPMNBiz.showPropertiesDialog(false, shape);
			}
			//AWS修改结束
		}
		canvas.unbind("dblclick.edit");*/
        //AWS修改，vue新设计器双击修改形状名称
        Designer.op.editShapeText(shape);
        canvas.unbind("dblclick.edit");
        //AWS修改结束
	});
};
/**
 * 编辑连接线文本
 * @param {} linker
 */
Designer.op.linkerEditable = function (linker) {
	var canvas = $("#designer_canvas");
	canvas.unbind("dblclick.edit_linker").bind("dblclick.edit_linker", function () {
		Designer.op.editLinkerText(linker);
		//AWS修改，流程设计器在运行时刻需要隐藏节点
		/*if (!(linker.locked && $("#tplSource").val() != "")) {
			BPMNBiz.showPropertiesDialog(false, linker);
		}*/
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
                Utils.unselect(undefined, function () {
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
                });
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

Designer.initialize.initShapes = function () {
    //Init schema items.
    for(var name in Schema.shapes){
        var shape = Schema.shapes[name];
        if(shape.attribute.visible && shape.category != "standard"){

            //AWS修改，运行时刻初始化左侧面板时判断该图形是否能添加
            if (checkRunningTimeShape(shape)) {continue;}
            //AWS修改结束
            if(!shape.groupName){
                appendPanelItem(shape);
            }else{
                appendPanelItem(shape, shape.groupName);
            }
        }
    }
    /**
     * 添加图形DOM元素
     */
    function appendPanelItem(shape, group){
        shape = Utils.copy(shape);
        /*var html = "<div class='panel_box' id='dom_" + shape.name + "' shapeName='" + shape.name + "'><canvas class='panel_item' width='" + (Designer.config.panelItemWidth) + "' height='" + (Designer.config.panelItemHeight) + "'></canvas></div>";
        var panelBox = $(html).appendTo("#panel_" + shape.category);
        if (group) {
            panelBox.append("<div class='group_icon' onmousedown='Designer.op.showPanelGroup(\"" + group + "\", event, this)'></div>")
        }*/
        var shapeDom = $('#dom_' + shape.name);
        var canvas = shapeDom.children()[0];
        //绑定鼠标悬浮时，显示大图
        /*panelBox.bind("mouseenter", function () {
            if ($(this).hasClass("readonly")) {
                return;
            }
            var thumb = $("#shape_thumb");
            thumb.children("div").text(shape.title);
            var ctx = thumb.children("canvas")[0].getContext("2d");
            var props = {
                x: 0,
                y: 0,
                w: shape.props.w,
                h: shape.props.h,
                angle: shape.props.angle
            };
            var maxWidth = 160;
            var maxHeight = 160;
            ctx.clearRect(0, 0, maxWidth, maxHeight);
            //计算图标的宽高以及位移
            if(shape.props.w >= shape.props.h){
                if(shape.props.w > maxWidth){
                    props.w = maxWidth;
                    props.h = parseInt(shape.props.h / shape.props.w * props.w);
                }
            }else{
                if(shape.props.h > maxHeight){
                    props.h = maxHeight;
                    props.w = parseInt(shape.props.w / shape.props.h * props.h);
                }
            }
            thumb.children("canvas").attr({
                "width": maxWidth + 20,
                height: props.h + 20
            });
            thumb.show();
            shape.props = props;
            ctx.save();
            if(shape.name != "text" && shape.name != "umlText"){
                ctx.globalAlpha = shape.shapeStyle.alpha;
                var translateX = (maxWidth + 20 - props.w)/2;
                var translateY = 10;
                ctx.translate(translateX, translateY);
                ctx.translate(props.w/2, props.h/2);
                ctx.rotate(props.angle);
                ctx.translate(-(props.w/2), -(props.h/2));
                Designer.painter.renderShapePath(ctx, shape, true);
                //绘制BPMN Marker
                Designer.painter.renderMarkers(ctx, shape, true);
            }else{
                //绘制文本图形
                ctx.translate(maxWidth/2+10, props.h/2+10);
                ctx.textBaseline = "middle";
                ctx.textAlign = "center";
                var font = "";
                if(shape.fontStyle.italic){
                    font += "italic ";
                }else{
                    font += "normal ";
                }
                if(shape.fontStyle.bold){
                    font += "bold ";
                }else{
                    font += "normal ";
                }
                font += shape.fontStyle.size + "pt ";
                font += shape.fontStyle.fontFamily;
                ctx.font = font;
                ctx.fillStyle = "rgb("+shape.fontStyle.color+")";
                ctx.fillText(shape.text, 0, 0);
            }
            ctx.restore();
            //控制坐标
            var top = panelBox.offset().top - $("#designer_header").outerHeight() + panelBox.height()/2 - thumb.outerHeight()/2;
            if(top < 5){
                top = 5;
            }else if(top + thumb.outerHeight() > $("#designer_viewport").height() - 5){
                top = $("#designer_viewport").height() - 5 - thumb.outerHeight();
            }
            thumb.css("top", top);
        }).bind("mouseleave", function(){
            $("#shape_thumb").hide();
        });*/
        //绘制图形
        if(typeof(canvas) !="undefined"){
            Designer.painter.drawPanelItem(canvas, shape.name);
        }
        if("startEvent" == shape.name){
            var popoverStartEvent = $('.node-popover-body #dom_' + shape.name);
            if(typeof(popoverStartEvent.children()[0]) !="undefined"){
                Designer.painter.drawPanelItem(popoverStartEvent.children()[0], shape.name)
            }
        }else if("userTask" == shape.name){
            var popoverUserTask = $('.node-popover-body #dom_' + shape.name);
            if(typeof(popoverUserTask.children()[0]) !="undefined"){
                Designer.painter.drawPanelItem(popoverUserTask.children()[0], shape.name)
            }
        }else if("exclusiveGateway" == shape.name){
            var popoverExclusiveGateway = $('.node-popover-body #dom_' + shape.name);
            if(typeof(popoverExclusiveGateway.children()[0]) !="undefined"){
                Designer.painter.drawPanelItem(popoverExclusiveGateway.children()[0], shape.name)
            }
        }else if("endEvent" == shape.name){
            var popoverEndEvent = $('.node-popover-body #dom_' + shape.name);
            if(typeof(popoverEndEvent.children()[0]) !="undefined"){
                Designer.painter.drawPanelItem(popoverEndEvent.children()[0], shape.name)
            }
        }
    }
    //Draw panel node items
    initPanelShapes();
    /**
     * 绘制图形面板
     */
    function initPanelShapes(){
        $(".panel_box").die().live("mousedown", function(downE){
            var currentShape = $(this);
            if(currentShape.hasClass("readonly")){
                return;
            }
            var name = currentShape.attr("shapeName");
            //给图片面板绑定Draggable，可创建图形
            var anchorInLinkers = [];
            Designer.op.changeState("creating_from_panel");
            //currentShape.css("position", "absolute");
            var createdShape = null;
            var createdBox = null;
            var designer_canvas = $("#designer_canvas");
            var creatingCanvas = getCreatingCanvas(name,currentShape);
            $("#designer").bind("mousemove.creating", function(moveE){
                setCreatingCanvas(creatingCanvas, moveE);
            });
            $(".left-toolbar-content").bind("mousemove.creating", function (moveE) {
                setCreatingCanvas(creatingCanvas, moveE);
            });
            $(".node-popover-body").bind("mousemove.creating", function (moveE) {
                setCreatingCanvas(creatingCanvas, moveE);
            });
            $("#canvas_container").bind("mousemove.create", function(e){
                var location = Utils.getRelativePos(e.pageX, e.pageY, designer_canvas);
                if(createdShape == null){
                    createdShape = createShape(name, location.x, location.y);
                    createdBox = $("#" + createdShape.id);
                    createdBox.attr("class", "shape_box_creating");
                }
                createdBox.css({
                    left: location.x - createdBox.width()/2 + "px",
                    top: location.y - createdBox.height()/2 + "px",
                    "z-index": Model.orderList.length
                });
                createdShape.props.x = location.x.restoreScale() - createdShape.props.w/2;
                createdShape.props.y = location.y.restoreScale() - createdShape.props.h/2;
                //显示对齐线
                var p = createdShape.props;
                var snaped = Designer.op.snapLine(p, [createdShape.id], true, createdShape);
                if(snaped.attach){
                    createdShape.attachTo = snaped.attach.id;
                }else{
                    delete createdShape.attachTo;
                }
                createdBox.css({
                    left: (createdShape.props.x - 10).toScale() + "px",
                    top: (createdShape.props.y - 10).toScale() + "px",
                    "z-index": Model.orderList.length
                });
                //判断是否有锚点在连接线上
                anchorInLinkers = Utils.getShapeAnchorInLinker(createdShape);
                Designer.op.hideLinkPoint();
                for(var i = 0; i < anchorInLinkers.length; i++){
                    var anchorInLinker = anchorInLinkers[i];
                    for ( var ai = 0; ai < anchorInLinker.anchors.length; ai++) {
                        var an = anchorInLinker.anchors[ai];
                        Designer.op.showLinkPoint(Utils.toScale(an));
                    }
                }
            });
            var created = false;
            //判断mouseup是否发生在了画布上
            $("#canvas_container").bind("mouseup.create", function(e){
                created = true;
            });
            $(document).bind("mouseup.create", function(){
                $(this).unbind("mouseup.create");
                $("#designer").unbind("mousemove.creating");
                $(".left-toolbar-content").unbind("mousemove.creating");
                $(".node-popover-body").unbind("mousemove.creating");
                $("#creating_shape_container").hide();
                Designer.op.hideLinkPoint();
                Designer.op.hideSnapLine();
                $("#canvas_container").unbind("mouseup.create").unbind("mousemove.create");
                if(createdShape != null){
                    if(created == false){
                        createdBox.remove();
                    }else{
                        //创建成功
                        MessageSource.beginBatch();
                        //发送形状创建事件
                        if(createdShape.onCreated){
                            var result = createdShape.onCreated();
                            if(result == false){
                                createdBox.remove();
                                MessageSource.commit();
                                return;
                            }
                        }
                        createdBox.attr("class", "shape_box");
                        Model.add(createdShape);
                        Designer.events.push("created", createdShape);
                        //如果形状锚点有落在连接线上的情况，则要自动连接
                        var shapeCtx = Utils.getShapeContext(createdShape.id);
                        var shapeBoxPos = createdBox.position();
                        var radius = 7;
                        for(var i = 0; i < anchorInLinkers.length; i++){
                            var anchorInLinker = anchorInLinkers[i];
                            var linker = anchorInLinker.linker;
                            if(anchorInLinker.type == "line"){
                                //锚点落在了连接线的线上，这时候要创建出一条连接线
                                var oriLinker = Utils.copy(linker);
                                var newLinker = Utils.copy(linker);
                                newLinker.id = Utils.newId();
                                if(anchorInLinker.anchors.length == 1){
                                    //如果有一个锚点落在了连接线上
                                    var anchor = anchorInLinker.anchors[0];
                                    var angle = Utils.getPointAngle(createdShape.id, anchor.x, anchor.y, radius);
                                    linker.to = {id: createdShape.id, x: anchor.x, y: anchor.y, angle: angle};
                                    newLinker.from = {id: createdShape.id, x: anchor.x, y: anchor.y, angle: angle};
                                }else if(anchorInLinker.anchors.length == 2){
                                    //有两个锚点落在了连接线上
                                    var anchor1 = anchorInLinker.anchors[0];
                                    var anchor2 = anchorInLinker.anchors[1];
                                    //判断两个锚点哪个距离连接线的起点距离较近，则作为以前连线的终点
                                    var distance1 = Utils.measureDistance(linker.from, anchor1);
                                    var distance2 = Utils.measureDistance(linker.from, anchor2);
                                    var toAnchor, fromAnchor;
                                    if(distance1 < distance2){
                                        toAnchor = anchor1;
                                        fromAnchor = anchor2;
                                    }else{
                                        toAnchor = anchor2;
                                        fromAnchor = anchor1;
                                    }
                                    var angle = Utils.getPointAngle(createdShape.id, toAnchor.x, toAnchor.y, radius);
                                    linker.to = {id: createdShape.id, x: toAnchor.x, y: toAnchor.y, angle: angle};
                                    //计算新创建的连接线
                                    angle = Utils.getPointAngle(createdShape.id, fromAnchor.x, fromAnchor.y, radius);
                                    newLinker.from = {id: createdShape.id, x: fromAnchor.x, y: fromAnchor.y, angle: angle};
                                }
                                if(anchorInLinker.anchors.length <= 2){
                                    //最多支持两个点落在连接线上的情况
                                    Designer.painter.renderLinker(linker, true);
                                    Model.update(linker);
                                    Designer.painter.renderLinker(newLinker, true);
                                    newLinker.props.zindex = Model.maxZIndex + 1;
                                    Model.add(newLinker);
                                    //抛出事件
                                    Designer.events.push("linkerCreated", newLinker);
                                }
                            }else{
                                var anchor = anchorInLinker.anchors[0];
                                var angle = Utils.getPointAngle(createdShape.id, anchor.x, anchor.y, radius);
                                if(anchorInLinker.type == "from"){
                                    linker.from = {id: createdShape.id, x: anchor.x, y: anchor.y, angle: angle};
                                }else{
                                    linker.to = {id: createdShape.id, x: anchor.x, y: anchor.y, angle: angle};
                                }
                                Designer.painter.renderLinker(linker, true);
                                Model.update(linker);
                            }
                        }
                        Utils.unselect(undefined, function () {
                            Utils.selectShape(createdShape.id);
                            MessageSource.commit();
                            if (createdShape.attribute.editable) {
                                Designer.op.editShapeText(createdShape);
                            }
                        });
                    }
                }
                currentShape.css({
                    left: "0px",
                    top: "0px"
                });
                Designer.op.resetState();
            });
        });
        //添加vue新版设计器中popover弹框中shape选择区域
        $(".node-popover-item").die().live("mousedown", function(downE){
            var popoverItem = $(this);
            if(popoverItem.children().length > 0 && typeof ($(popoverItem).children(":first").attr("shapename")) !="undefined") {
                var currentShape = $(popoverItem).children(":first");
                if(currentShape.hasClass("readonly")){
                    return;
                }
                var name = currentShape.attr("shapeName");
                //给图片面板绑定Draggable，可创建图形
                var anchorInLinkers = [];
                Designer.op.changeState("creating_from_panel");
                //currentShape.css("position", "absolute");
                var createdShape = null;
                var createdBox = null;
                var designer_canvas = $("#designer_canvas");
                var creatingCanvas = getCreatingCanvas(name,currentShape);
                $("#designer").bind("mousemove.creating", function(moveE){
                    setCreatingCanvas(creatingCanvas, moveE);
                });
                $(".left-toolbar-content").bind("mousemove.creating", function (moveE) {
                    setCreatingCanvas(creatingCanvas, moveE);
                });
                $(".node-popover-body").bind("mousemove.creating", function (moveE) {
                    setCreatingCanvas(creatingCanvas, moveE);
                });
                /*$("#canvas_container").bind("mousemove.create", function(e){
                    var location = Utils.getRelativePos(e.pageX, e.pageY, designer_canvas);
                    if(createdShape == null){
                        createdShape = createShape(name, location.x, location.y);
                        createdBox = $("#" + createdShape.id);
                        createdBox.attr("class", "shape_box_creating");
                    }
                    createdBox.css({
                        left: location.x - createdBox.width()/2 + "px",
                        top: location.y - createdBox.height()/2 + "px",
                        "z-index": Model.orderList.length
                    });
                    createdShape.props.x = location.x.restoreScale() - createdShape.props.w/2;
                    createdShape.props.y = location.y.restoreScale() - createdShape.props.h/2;
                    //显示对齐线
                    var p = createdShape.props;
                    var snaped = Designer.op.snapLine(p, [createdShape.id], true, createdShape);
                    if(snaped.attach){
                        createdShape.attachTo = snaped.attach.id;
                    }else{
                        delete createdShape.attachTo;
                    }
                    createdBox.css({
                        left: (createdShape.props.x - 10).toScale() + "px",
                        top: (createdShape.props.y - 10).toScale() + "px",
                        "z-index": Model.orderList.length
                    });
                    //判断是否有锚点在连接线上
                    anchorInLinkers = Utils.getShapeAnchorInLinker(createdShape);
                    Designer.op.hideLinkPoint();
                    for(var i = 0; i < anchorInLinkers.length; i++){
                        var anchorInLinker = anchorInLinkers[i];
                        for ( var ai = 0; ai < anchorInLinker.anchors.length; ai++) {
                            var an = anchorInLinker.anchors[ai];
                            Designer.op.showLinkPoint(Utils.toScale(an));
                        }
                    }
                });*/
                var created = false;
                //判断mouseup是否发生在了画布上
                $("#canvas_container").bind("mouseup.create", function(e){
                    created = true;
                });
                $(document).bind("mouseup.create", function(){
                    $(this).unbind("mouseup.create");
                    $("#designer").unbind("mousemove.creating");
                    $(".left-toolbar-content").unbind("mousemove.creating");
                    $(".node-popover-body").unbind("mousemove.creating");
                    $("#creating_shape_container").hide();
                    Designer.op.hideLinkPoint();
                    Designer.op.hideSnapLine();
                    $("#canvas_container").unbind("mouseup.create").unbind("mousemove.create");
                    if(createdShape != null){
                        if(created == false){
                            createdBox.remove();
                        }else{
                            //创建成功
                            MessageSource.beginBatch();
                            //发送形状创建事件
                            if(createdShape.onCreated){
                                var result = createdShape.onCreated();
                                if(result == false){
                                    createdBox.remove();
                                    MessageSource.commit();
                                    return;
                                }
                            }
                            createdBox.attr("class", "shape_box");
                            Model.add(createdShape);
                            Designer.events.push("created", createdShape);
                            //如果形状锚点有落在连接线上的情况，则要自动连接
                            var shapeCtx = Utils.getShapeContext(createdShape.id);
                            var shapeBoxPos = createdBox.position();
                            var radius = 7;
                            for(var i = 0; i < anchorInLinkers.length; i++){
                                var anchorInLinker = anchorInLinkers[i];
                                var linker = anchorInLinker.linker;
                                if(anchorInLinker.type == "line"){
                                    //锚点落在了连接线的线上，这时候要创建出一条连接线
                                    var oriLinker = Utils.copy(linker);
                                    var newLinker = Utils.copy(linker);
                                    newLinker.id = Utils.newId();
                                    if(anchorInLinker.anchors.length == 1){
                                        //如果有一个锚点落在了连接线上
                                        var anchor = anchorInLinker.anchors[0];
                                        var angle = Utils.getPointAngle(createdShape.id, anchor.x, anchor.y, radius);
                                        linker.to = {id: createdShape.id, x: anchor.x, y: anchor.y, angle: angle};
                                        newLinker.from = {id: createdShape.id, x: anchor.x, y: anchor.y, angle: angle};
                                    }else if(anchorInLinker.anchors.length == 2){
                                        //有两个锚点落在了连接线上
                                        var anchor1 = anchorInLinker.anchors[0];
                                        var anchor2 = anchorInLinker.anchors[1];
                                        //判断两个锚点哪个距离连接线的起点距离较近，则作为以前连线的终点
                                        var distance1 = Utils.measureDistance(linker.from, anchor1);
                                        var distance2 = Utils.measureDistance(linker.from, anchor2);
                                        var toAnchor, fromAnchor;
                                        if(distance1 < distance2){
                                            toAnchor = anchor1;
                                            fromAnchor = anchor2;
                                        }else{
                                            toAnchor = anchor2;
                                            fromAnchor = anchor1;
                                        }
                                        var angle = Utils.getPointAngle(createdShape.id, toAnchor.x, toAnchor.y, radius);
                                        linker.to = {id: createdShape.id, x: toAnchor.x, y: toAnchor.y, angle: angle};
                                        //计算新创建的连接线
                                        angle = Utils.getPointAngle(createdShape.id, fromAnchor.x, fromAnchor.y, radius);
                                        newLinker.from = {id: createdShape.id, x: fromAnchor.x, y: fromAnchor.y, angle: angle};
                                    }
                                    if(anchorInLinker.anchors.length <= 2){
                                        //最多支持两个点落在连接线上的情况
                                        Designer.painter.renderLinker(linker, true);
                                        Model.update(linker);
                                        Designer.painter.renderLinker(newLinker, true);
                                        newLinker.props.zindex = Model.maxZIndex + 1;
                                        Model.add(newLinker);
                                        //抛出事件
                                        Designer.events.push("linkerCreated", newLinker);
                                    }
                                }else{
                                    var anchor = anchorInLinker.anchors[0];
                                    var angle = Utils.getPointAngle(createdShape.id, anchor.x, anchor.y, radius);
                                    if(anchorInLinker.type == "from"){
                                        linker.from = {id: createdShape.id, x: anchor.x, y: anchor.y, angle: angle};
                                    }else{
                                        linker.to = {id: createdShape.id, x: anchor.x, y: anchor.y, angle: angle};
                                    }
                                    Designer.painter.renderLinker(linker, true);
                                    Model.update(linker);
                                }
                            }
                            Utils.unselect(undefined, function () {
                                Utils.selectShape(createdShape.id);
                                MessageSource.commit();
                                if (createdShape.attribute.editable) {
                                    Designer.op.editShapeText(createdShape);
                                }
                            });
                        }
                    }
                    currentShape.css({
                        left: "0px",
                        top: "0px"
                    });
                    Designer.op.resetState();
                });
            }
        });
    }
    /**
     * 创建一个所创建图形的画布，并在上边绘制图形
     */
    function getCreatingCanvas(name,eventDom){
        var canvas = $("#creating_shape_canvas");
        var container = $("#creating_shape_container");
        if(canvas.length == 0){
            container = $("<div id='creating_shape_container' style='z-index:999999'></div>").appendTo("#designer");
            canvas = $("<canvas id='creating_shape_canvas' width='"+(Designer.config.panelItemWidth)+"' height='"+(Designer.config.panelItemHeight)+"'></canvas>").appendTo(container);
        }
        var shapeContainerWidth = $(".panel_container").width();
        var shapeContainerHeight = $("#shape_panel").outerHeight();
        var shapeContainerTop = "0px";
        var shapeContainerLeft = "0px";
        if(eventDom){
            var parentNode = $(eventDom).parent();
            if(parentNode && $(parentNode).attr("class") == "node-popover-item"){
                shapeContainerWidth = $(eventDom).parent().parent().parent().parent().width();
                shapeContainerHeight = $(eventDom).parent().parent().parent().parent().height();
                shapeContainerTop = "0px";
                shapeContainerLeft = "0px";
                $("#creating_shape_container").appendTo($(eventDom).parent().parent().parent().parent());
            }else {
                if("startEvent" == name || "userTask" == name || "exclusiveGateway" == name || "endEvent" == name){
                    window.closeNodePopover();
                    shapeContainerWidth = 48;
                    shapeContainerHeight = 484;
                    shapeContainerTop = "60px";
                    shapeContainerLeft = "15px";
                    $("#creating_shape_container").appendTo("#designer");
                }
            }
        }
        container.css({
            left: shapeContainerLeft,
            top: shapeContainerTop,
            width: shapeContainerWidth,
            height: shapeContainerHeight
        });
        Designer.painter.drawPanelItem(canvas[0], name);
        return canvas;
    }
    /**
     * 设置创建时图形的坐标
     */
    function setCreatingCanvas(canvas, e){
        $("#creating_shape_container").show();
        var location = Utils.getRelativePos(e.pageX, e.pageY, $("#creating_shape_container"));
        canvas.css({
            left: location.x - Designer.config.panelItemWidth/2,
            top: location.y - Designer.config.panelItemHeight/2
        });
    }
    /**
     * 创建形状
     * @param schemaName
     * @param centerX
     * @param centerY
     * @returns
     */
    function createShape(shapeName, centerX, centerY){
        var newId = Utils.newId();
        var shape = Schema.shapes[shapeName];
        var x = centerX.restoreScale() - shape.props.w / 2;
        var y = centerY.restoreScale() - shape.props.h / 2;
        var newShape = Model.create(shapeName, x, y);
        if(newShape == null){
            return;
        }
        Designer.painter.renderShape(newShape);
        return newShape;
    }
}

Designer.initialize.initCanvas = function () {
    var w = Model.define.page.width.toScale() < 3000 ? 3000 : Model.define.page.width.toScale();
    var h = Model.define.page.height.toScale() < 2500 ? 2500 : Model.define.page.height.toScale();
    var pageColor = Model.define.page.backgroundColor;
    var darker = Utils.getDarkerColor(pageColor); //较深一级的颜色，为画布外围颜色、网格浅色线条
    var darkest = Utils.getDarkestColor(pageColor); //更深一级的颜色，为网格深色线条颜色
    //图形画布容器
    $("#designer_canvas").css({
        "background-color": "rgb("+darker+")"
    });
    //网布网格
    var grids = $("#designer_grids");
    grids.attr({
        width: w,
        height: h
    });
    var ctx = grids[0].getContext("2d");
    ctx.clearRect(0,0,w,h);
    var padding = Model.define.page.padding.toScale();
    var gridsW = w - padding*2;
    var gridsH = h - padding*2;
    //vue新设计器
    if (typeof (awsDesignerVersion) != "undefined" && awsDesignerVersion == '2') {
        padding = 0;
        gridsW = w;
        gridsH = h;
    }
    //绘制网格
    ctx.fillStyle = "rgb(" + pageColor + ")";
    ctx.beginPath();
    ctx.rect(padding, padding, gridsW, gridsH);
    ctx.fill();
    var gridSize = Math.round(Model.define.page.gridSize.toScale());
    if(gridSize < 10){
        gridSize = 10;
    }
    if (typeof (awsDesignerVersion) != "undefined" && awsDesignerVersion == '2') {
        gridSize = 38
    }
    if(Model.define.page.showGrid){
        ctx.translate(padding, padding);
        ctx.lineWidth = 1;
        ctx.save();
        var current = 0.5;
        var index = 0;
        //画横线
        while(current <= gridsH){
            ctx.restore();
            if(index % 4 == 0){
                //画深色线条
                ctx.strokeStyle = "rgb(" + darkest + ")";
            }else{
                //浅色线条
                ctx.strokeStyle = "rgb("+darker+")";
            }
            ctx.beginPath();
            ctx.moveTo(0, current);
            ctx.lineTo(gridsW, current);
            current += gridSize;
            index ++;
            ctx.stroke();
        }
        current = 0.5;
        index = 0;
        //画竖线
        while(current <= gridsW){
            ctx.restore();
            if(index % 4 == 0){
                //画深色线条
                ctx.strokeStyle = "rgb(" + darkest + ")";
            }else{
                //浅色线条
                ctx.strokeStyle = "rgb("+darker+")";
            }
            ctx.beginPath();
            ctx.moveTo(current, 0);
            ctx.lineTo(current, gridsH);
            current += gridSize;
            index ++;
            ctx.stroke();
        }
    }
    //画布的容器区域
    $("#canvas_container").css({
        width: w,
        height: h,
        padding: Designer.config.pageMargin
    });
    if(!this.initialized){
        //如果没有初始化完毕，即第一次初始化，调整滚动条
        $("#designer_layout").scrollTop(Designer.config.pageMargin - 10);
        $("#designer_layout").scrollLeft(Designer.config.pageMargin - 10);
    }
    var domShowGrid = $("#bar_list_page").children("li[ac=set_page_showgrid]");
    domShowGrid.menuitem("unselect");
    if(Model.define.page.showGrid){
        domShowGrid.menuitem("select");
    }
}

/**
 * 扩展打开连接图形的画板
 * @param {} x X坐标
 * @param {} y Y坐标
 * @param {} category 分类
 */
Designer.op.linkDashboard = function (linker) {
    var fromShape = Model.getShapeById(linker.from.id); //拿到起点形状
    var category = fromShape.category; //拿到起点形状的分类
    if($("#panel_" + category).length == 0){
        //如果此分类在当前形状面板中，则可以带出此分类的画板
        var board = $("#shape_dashboard_" + category);
        if(board.length == 0){
            //此分类的画板不存在，则初始化
            board = $("<div id='shape_dashboard_"+category+"' class='shape_dashboard menu'></div>").appendTo("#designer_canvas");
            /**
             * 添加图形DOM元素
             */
            function appendPanelItem(shape, group){
                var html = "<div class='dashboard_box' shapeName='" + shape.name + "'><canvas title='"+shape.title+"' title_pos='right' class='panel_item' width='"+(Designer.config.panelItemWidth)+"' height='"+(Designer.config.panelItemHeight)+"'></canvas></div>";
                var panelBox = $(html).appendTo(board);
                if(group){
                    panelBox.append("<div class='group_icon link_shape_icon' group='"+group+"'></div>");
                }
                var canvas = panelBox.children()[0];
                //绘制图形
                Designer.painter.drawPanelItem(canvas, shape.name);
            }
            for(var key in Schema.shapes){
                var shape = Schema.shapes[key];
                if(shape.category == category){
                    var attribute = shape.attribute;
                    if(attribute.visible && attribute.linkable){
                        //图形是可见的，并且是可以连线的
                        if(!shape.groupName){
                            appendPanelItem(shape);
                        }else{
                            var groupShapes = SchemaGroup.getGroup(shape.groupName);
                            if(groupShapes[0] == shape.name){
                                appendPanelItem(shape, shape.groupName);
                            }
                        }
                    }
                }
            }
            board.bind("mousemove", function(e){
                e.stopPropagation();
            }).bind("mousedown", function(e){
                e.stopPropagation();
            });
        }
        board.css({
            left: linker.to.x.toScale(),
            top: linker.to.y.toScale(),
            "z-index": Model.orderList.length
        }).show();
        board.find(".link_shape_icon").unbind().bind("mousedown", function(e){
            e.stopPropagation();
            var group = $(this).attr("group");
            var pos = $(this).parent().position();
            var boardPos = board.position();
            var left = pos.left + boardPos.left + $(this).parent().outerWidth() - 10;
            var top = pos.top + boardPos.top + $(this).parent().outerHeight();
            Designer.op.groupDashboard(group, left, top, function(name){
                linkShape(name);
                board.hide();
                $(document).unbind("mousedown.dashboard");
            });
        }).bind("click", function(e){
            e.stopPropagation();
        });
        board.children(".dashboard_box").unbind().bind("click", function(){
            board.hide();
            $(document).unbind("mousedown.dashboard");
            var current = $(this);
            var name = current.attr("shapeName");
            linkShape(name);
        });

        //AWS修改，流程设计器在运行时刻需要隐藏节点
        initRunningDashboard(board);
        //AWS修改结束

        $(document).bind("mousedown.dashboard", function(){
            board.hide();
            $(document).unbind("mousedown.dashboard");
        });
        /**
         * 链接一个形状
         */
        function linkShape(name){
            var shape = Schema.shapes[name];
            var toAngle = Utils.getEndpointAngle(linker, "to");
            var dir = Utils.getAngleDir(toAngle);
            var anchors = shape.getAnchors();
            var anchor;
            if(dir == 1){
                //箭头向下，连接图形上方
                var minY = null;
                for ( var ai = 0; ai < anchors.length; ai++) {
                    var an = anchors[ai];
                    if(minY == null || an.y < minY){
                        minY = an.y;
                        anchor = an;
                    }
                }
            }else if(dir == 2){
                //箭头向左，连接图形右方
                var maxX = null;
                for ( var ai = 0; ai < anchors.length; ai++) {
                    var an = anchors[ai];
                    if(maxX == null || an.x > maxX){
                        maxX = an.x;
                        anchor = an;
                    }
                }
            }else if(dir == 3){
                //箭头向上，连接图形下方
                var maxY = null;
                for ( var ai = 0; ai < anchors.length; ai++) {
                    var an = anchors[ai];
                    if(maxY == null || an.y > maxY){
                        maxY = an.y;
                        anchor = an;
                    }
                }
            }else if(dir == 4){
                //箭头向右，连接图形左方
                var minX = null;
                for ( var ai = 0; ai < anchors.length; ai++) {
                    var an = anchors[ai];
                    if(minX == null || an.x < minX){
                        minX = an.x;
                        anchor = an;
                    }
                }
            }
            var newShape = Model.create(name, linker.to.x - anchor.x, linker.to.y - anchor.y);
            Designer.painter.renderShape(newShape);
            MessageSource.beginBatch();
            //发送形状创建事件
            if(newShape.onCreated){
                newShape.onCreated();
            }
            Model.add(newShape);
            //重构连接线
            var anchorAngle = Utils.getPointAngle(newShape.id, linker.to.x, linker.to.y, 7);
            linker.to.id = newShape.id;
            linker.to.angle = anchorAngle;
            Designer.painter.renderLinker(linker, true);
            Model.update(linker);
            MessageSource.commit();
            Utils.unselect(undefined, function () {
                Utils.selectShape(newShape.id);
                //AWS修改，需求调整
                Designer.events.push("created", newShape);
                //AWS修改结束
                Designer.op.editShapeText(newShape);
            });
        }
    }
}
//关闭流程设计骨架屏
var checkDesignerInit = setInterval(function(){
    if (Designer.initialize.initialized) {
        window.closeSkeleton();
        clearInterval(checkDesignerInit);
    }
}, 100);

//键盘触控板双指事件
$("#designer_layout").off("mousewheel DOMMouseScroll").on("mousewheel DOMMouseScroll", function(d) {
    var c = d.originalEvent.wheelDelta || -d.originalEvent.detail;
    var f = Math.max(-1, Math.min(1, c));
    if (d.ctrlKey || d.metaKey) {
        d.preventDefault();
        var b = {
            x: d.originalEvent.pageX,
            y: d.originalEvent.pageY
        };
        if (f < 0) {
            if(Designer.config.scale > Number(0.6)){
                Designer.vueZoomOut(b)
            }
        } else {
            if(Designer.config.scale < Number(2.1)) {
                Designer.vueZoomIn(b)
            }
        }
    }
});

/**
 * 绘制形状
 * 顺序：背景 -> 文字 -> 边框
 * @param {} shapeObj
 */
Designer.painter.renderShape = function(shape,isValidate){
	if(shape.name == "linker"){
		this.renderLinker(shape);
		return;
	}
	//AWS修改，调整已经存在的图形的背景，边框
	//定义元素颜色
	if (shape && typeof(isValidate) == "undefined") {
		ExtColorUtil.setShapeProperties(shape);
	}
	//AWS修改结束
	var shapeBox = $("#" + shape.id);
	if(shapeBox.length == 0){
		//如果不存在，要执行创建
		var superCanvas = $("#designer_canvas");
		shapeBox = $("<div id='"+shape.id+"' class='shape_box'><canvas class='shape_canvas'></canvas></div>").appendTo(superCanvas);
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
	ctx.translate(shape.props.w/2, shape.props.h/2);
	ctx.rotate(shape.props.angle);
	ctx.translate(-(shape.props.w/2), -(shape.props.h/2));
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
 * 绘制连接线
 * @param {} linker 连接线对象
 */
Designer.painter.renderLinker = function(linker, pointChanged){
    if(pointChanged){
        //如果渲染时，连接线的点发成了改变，重新查找
        linker.points = Utils.getLinkerPoints(linker);
    }
    //重新获取一下points，有些错误图形可能没有points
    if(linker.linkerType == "curve" || linker.linkerType == "broken"){
        if(!linker.points || linker.points.length == 0){
            linker.points = Utils.getLinkerPoints(linker);
        }
    }
    //找到连接线上的点
    var points = linker.points;
    var from = linker.from;
    var to = linker.to;
    //先决定矩形容器的坐标、宽高信息
    var minX = to.x;
    var minY = to.y;
    var maxX = from.x;
    var maxY = from.y;
    if(to.x < from.x){
        minX = to.x;
        maxX = from.x;
    }else{
        minX = from.x;;
        maxX = to.x;
    }
    if(to.y < from.y){
        minY = to.y;
        maxY = from.y;
    }else{
        minY = from.y;;
        maxY = to.y;
    }
    for(var i = 0; i < points.length; i++){
        var point = points[i];
        if(point.x < minX){
            minX = point.x;
        }else if(point.x > maxX){
            maxX = point.x;
        }
        if(point.y < minY){
            minY = point.y;
        }else if(point.y > maxY){
            maxY = point.y;
        }
    }
    var box = {
        x: minX,
        y: minY,
        w: maxX - minX,
        h: maxY - minY
    }
    var linkerBox = $("#" + linker.id);
    if(linkerBox.length == 0){
        //如果不存在，要执行创建
        var superCanvas = $("#designer_canvas");
        linkerBox = $("<div id='"+linker.id+"' class='shape_box linker_box'><canvas class='shape_canvas'></canvas></div>").appendTo(superCanvas);
    }
    var linkerCanvas = linkerBox.find(".shape_canvas");
    linkerCanvas.attr({
        width: (box.w + 20).toScale(),
        height: (box.h + 20).toScale()
    });
    linkerBox.css({
        left: (box.x - 10).toScale(),
        top: (box.y - 10).toScale(),
        width: (box.w + 20).toScale(),
        height: (box.h + 20).toScale()
    });
    //执行绘制连线
    var ctx = linkerCanvas[0].getContext("2d");
    ctx.scale(Designer.config.scale, Designer.config.scale);
    ctx.translate(10, 10);
    //定义绘制样式
    var style = linker.lineStyle;
    ctx.lineWidth = style.lineWidth;
    ctx.strokeStyle = "rgb("+style.lineColor+")";
    ctx.fillStyle = "rgb("+style.lineColor+")";
    ctx.save();
    var begin = {x: from.x - box.x, y: from.y - box.y};
    var end = {x: to.x - box.x, y: to.y - box.y};
    ctx.save();
    //开始绘制连线
    if(style.lineStyle == "dashed"){
        //虚线
        this.setLineDash(ctx, [style.lineWidth * 8, style.lineWidth * 4]);
    }else if(style.lineStyle == "dot"){
        //点线
        this.setLineDash(ctx, [style.lineWidth, style.lineWidth * 2]);
    }else if(style.lineStyle == "dashdot"){
        //点线
        this.setLineDash(ctx, [style.lineWidth * 8, style.lineWidth * 3, style.lineWidth, style.lineWidth * 3]);
    }
    ctx.beginPath();
    ctx.moveTo(begin.x, begin.y);
    if(linker.linkerType == "curve"){
        var cp1 = points[0];
        var cp2 = points[1];
        ctx.bezierCurveTo(cp1.x - box.x, cp1.y - box.y, cp2.x - box.x, cp2.y - box.y, end.x, end.y);
    }else{
        for(var i = 0; i < points.length; i++){
            //如果是折线，会有折点
            var linkerPoint = points[i];
            ctx.lineTo(linkerPoint.x - box.x, linkerPoint.y - box.y);
        }
        ctx.lineTo(end.x, end.y);
    }
    var selected = Utils.isSelected(linker.id);
    if(selected){
        //如果是选中了，绘制阴影
        ctx.shadowBlur = 4;
        ctx.shadowColor = "#833";
        if(linker.linkerType == "curve" && Utils.getSelectedIds().length == 1){
            //连接线为曲线，并且只选中了一条
        }
    }
    //当连接线拖拽超出画布时增大画布
    //AWS修改
    Designer.op.changeCanvas(linker.to);
    //AWS修改结束
    ctx.stroke();
    ctx.restore(); //还原虚线样式和阴影
    //开始绘制箭头
    var fromAngle = Utils.getEndpointAngle(linker, "from");
    drawArrow(begin, fromAngle, from.id, style.beginArrowStyle, linker, from.angle);
    var toAngle = Utils.getEndpointAngle(linker, "end");
    drawArrow(end, toAngle, to.id, style.endArrowStyle, linker, to.angle);
    ctx.restore();
    //绘制文字
    this.renderLinkerText(linker);
    /**
     * 绘制箭头
     */
    function drawArrow(point, pointAngle, linkShapeId, style, linker, linkerAngle){
        if(style == "normal"){
            //箭头
            var arrowLength = 12; //箭头长度
            var arrowAngle = Math.PI / 5;  //箭头角度
            var hypotenuse = arrowLength / Math.cos(arrowAngle); //箭头斜边长度
            var leftArrowX = point.x - hypotenuse * Math.cos(pointAngle - arrowAngle);
            var leftArrowY = point.y - hypotenuse * Math.sin(pointAngle - arrowAngle);
            var rightArrowX = point.x - hypotenuse * Math.sin(Math.PI / 2 - pointAngle - arrowAngle);
            var rightArrowY = point.y - hypotenuse * Math.cos(Math.PI / 2 - pointAngle - arrowAngle);
            ctx.beginPath();
            ctx.moveTo(leftArrowX, leftArrowY);
            ctx.lineTo(point.x, point.y);
            ctx.lineTo(rightArrowX, rightArrowY);
            ctx.stroke();
        }else if(style == "solidArrow"){
            //实心箭头
            var arrowLength = 12; //箭头长度
            var arrowAngle = Math.PI / 10;  //箭头角度
            var hypotenuse = arrowLength / Math.cos(arrowAngle); //箭头斜边长度
            var leftArrowX = point.x - hypotenuse * Math.cos(pointAngle - arrowAngle);
            var leftArrowY = point.y - hypotenuse * Math.sin(pointAngle - arrowAngle);
            var rightArrowX = point.x - hypotenuse * Math.sin(Math.PI / 2 - pointAngle - arrowAngle);
            var rightArrowY = point.y - hypotenuse * Math.cos(Math.PI / 2 - pointAngle - arrowAngle);
            ctx.beginPath();
            ctx.moveTo(point.x, point.y);
            ctx.lineTo(leftArrowX, leftArrowY);
            ctx.lineTo(rightArrowX, rightArrowY);
            ctx.lineTo(point.x, point.y);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
        }else if(style == "dashedArrow"){
            //空心箭头
            ctx.save();
            var arrowLength = 12; //箭头长度
            var arrowAngle = Math.PI / 10;  //箭头角度
            var hypotenuse = arrowLength / Math.cos(arrowAngle); //箭头斜边长度
            var leftArrowX = point.x - hypotenuse * Math.cos(pointAngle - arrowAngle);
            var leftArrowY = point.y - hypotenuse * Math.sin(pointAngle - arrowAngle);
            var rightArrowX = point.x - hypotenuse * Math.sin(Math.PI / 2 - pointAngle - arrowAngle);
            var rightArrowY = point.y - hypotenuse * Math.cos(Math.PI / 2 - pointAngle - arrowAngle);
            ctx.beginPath();
            ctx.moveTo(point.x, point.y);
            ctx.lineTo(leftArrowX, leftArrowY);
            ctx.lineTo(rightArrowX, rightArrowY);
            ctx.lineTo(point.x, point.y);
            ctx.closePath();
            ctx.fillStyle = "white";
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        }else if(style == "solidCircle"){
            //实心圆
            ctx.save();
            var circleRadius = 4;
            var circleX = point.x - circleRadius * Math.cos(pointAngle);
            var circleY = point.y - circleRadius * Math.sin(pointAngle);
            ctx.beginPath();
            ctx.arc(circleX, circleY, circleRadius, 0, Math.PI * 2, false);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        }else if(style == "dashedCircle"){
            //空心圆
            ctx.save();
            var circleRadius = 4;
            var circleX = point.x - circleRadius * Math.cos(pointAngle);
            var circleY = point.y - circleRadius * Math.sin(pointAngle);
            ctx.beginPath();
            ctx.arc(circleX, circleY, circleRadius, 0, Math.PI * 2, false);
            ctx.closePath();
            ctx.fillStyle = "white";
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        }else if(style == "solidDiamond"){
            //实心菱形
            ctx.save();
            var arrowLength = 8; //箭头长度
            var arrowAngle = Math.PI / 7;  //箭头角度
            var hypotenuse = arrowLength / Math.cos(arrowAngle); //箭头斜边长度
            var leftArrowX = point.x - hypotenuse * Math.cos(pointAngle - arrowAngle);
            var leftArrowY = point.y - hypotenuse * Math.sin(pointAngle - arrowAngle);
            var rightArrowX = point.x - hypotenuse * Math.sin(Math.PI / 2 - pointAngle - arrowAngle);
            var rightArrowY = point.y - hypotenuse * Math.cos(Math.PI / 2 - pointAngle - arrowAngle);
            //菱形在线上的一点的坐标
            var lineX = point.x - arrowLength * 2 * Math.cos(pointAngle);
            var lineY = point.y - arrowLength * 2 * Math.sin(pointAngle);
            ctx.beginPath();
            ctx.moveTo(point.x, point.y);
            ctx.lineTo(leftArrowX, leftArrowY);
            ctx.lineTo(lineX, lineY);
            ctx.lineTo(rightArrowX, rightArrowY);
            ctx.lineTo(point.x, point.y);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        }else if(style == "dashedDiamond"){
            //空心菱形
            ctx.save();
            var arrowLength = 8; //箭头长度
            var arrowAngle = Math.PI / 7;  //箭头角度
            var hypotenuse = arrowLength / Math.cos(arrowAngle); //箭头斜边长度
            var leftArrowX = point.x - hypotenuse * Math.cos(pointAngle - arrowAngle);
            var leftArrowY = point.y - hypotenuse * Math.sin(pointAngle - arrowAngle);
            var rightArrowX = point.x - hypotenuse * Math.sin(Math.PI / 2 - pointAngle - arrowAngle);
            var rightArrowY = point.y - hypotenuse * Math.cos(Math.PI / 2 - pointAngle - arrowAngle);
            //菱形在线上的一点的坐标
            var lineX = point.x - arrowLength * 2 * Math.cos(pointAngle);
            var lineY = point.y - arrowLength * 2 * Math.sin(pointAngle);
            ctx.beginPath();
            ctx.moveTo(point.x, point.y);
            ctx.lineTo(leftArrowX, leftArrowY);
            ctx.lineTo(lineX, lineY);
            ctx.lineTo(rightArrowX, rightArrowY);
            ctx.lineTo(point.x, point.y);
            ctx.closePath();
            ctx.fillStyle = "white";
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        }else if(style == "cross"){
            //交叉
            var arrowW = 6; //交叉线的宽度
            var arrowL = 14;
            var offsetX = arrowW * Math.cos(Math.PI / 2 - pointAngle);
            var offsetY = arrowW * Math.sin(Math.PI / 2 - pointAngle);
            var x1 = point.x + offsetX;
            var y1 = point.y - offsetY;
            var lineX = point.x - arrowL * Math.cos(pointAngle);
            var lineY = point.y - arrowL * Math.sin(pointAngle);
            var x2 = lineX - offsetX;
            var y2 = lineY + offsetY;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
        }
        if(linkShapeId && style != "solidCircle" && style != "dashedCircle"){
            var linkShape = Model.getShapeById(linkShapeId);
            if(linkShape){
                ctx.save();
                ctx.translate(point.x, point.y);
                ctx.rotate(linkerAngle);
                ctx.translate(-point.x, -point.y);
                var clearX = point.x - linkShape.lineStyle.lineWidth/2;
                var clearY = point.y - linker.lineStyle.lineWidth*1.2;
                var clearW = linker.lineStyle.lineWidth * 2;
                var clearH = linker.lineStyle.lineWidth * 1.8;
                var clearSize = 1;
                var clearingX = clearX;
                while(clearingX <= clearX + clearW){
                    var clearingY = clearY;
                    while(clearingY <= clearY + clearH){
                        ctx.clearRect(clearingX, clearingY, 1.5, 1.5);
                        clearingY += clearSize;
                    }
                    clearingX += clearSize;
                }
                ctx.restore();
            }
        }
    }
};

/**
 * 绘制连接线的文本
 * @param {} linker
 */
Designer.painter.renderLinkerText = function(linker){
    var linkerContainer = $("#" + linker.id);
    var canvas = linkerContainer.find(".text_canvas");
    if(canvas.length == 0){
        canvas = $("<div class='text_canvas linker_text'></div>").appendTo(linkerContainer);
    }
    var fontStyle = linker.fontStyle;
    var scale = "scale("+Designer.config.scale+")";
    var style = {
        "line-height": Math.round(fontStyle.size * 1.25) + "px",
        "font-size": fontStyle.size + "px",
        "font-family": fontStyle.fontFamily,
        "font-weight": fontStyle.bold ? "bold" : "normal",
        "font-style": fontStyle.italic ? "italic" : "normal",
        "text-align": fontStyle.textAlign,
        "color": "rgb(" + fontStyle.color + ")",
        "text-decoration": fontStyle.underline ? "underline" : "none",
        "-webkit-transform": scale,
        "-ms-transform": scale,
        "-o-transform": scale,
        "-moz-transform": scale,
        "transform": scale
    };
    canvas.css(style);
    if(linker.text == null || linker.text == ""){
        canvas.hide();
        return;
    }
    //设置位置
    canvas.show();
    var text = linker.text.replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br/>");
    canvas.html(text + "<br/>");
    var midpoint = this.getLinkerMidpoint(linker);
    var containerPos = linkerContainer.position();
    //AWS修改开始
    if(containerPos.left == 0 && containerPos.top ==0){
        var linkerContainerLeft = $(linkerContainer).css("left").replace('px', '');
        var linkerContainerTop = $(linkerContainer).css("top").replace('px', '');
        containerPos.left = Number(linkerContainerLeft);
        containerPos.top = Number(linkerContainerTop);
    }
    //AWS修改结束
    var canvasWidth = canvas.width();
    var canvasHeight = canvas.height();
    //AWS修改开始
    if(canvasHeight == 0 && canvasHeight ==0){
        var tempCanvasForGetWidthAndHeight = $(canvas).clone(true);
        $(tempCanvasForGetWidthAndHeight).attr("id","tempCanvasForGetWidthAndHeight");
        $("body").append(tempCanvasForGetWidthAndHeight);
        canvasWidth = $("#tempCanvasForGetWidthAndHeight").width();
        canvasHeight = $("#tempCanvasForGetWidthAndHeight").height();
        $("#tempCanvasForGetWidthAndHeight").remove();
    }
    //AWS修改结束
    canvas.css({
        left: midpoint.x.toScale() - containerPos.left - canvasWidth / 2,
        top: midpoint.y.toScale() - containerPos.top - canvasHeight / 2
    });
};

/**
 * 重写执行撤销
 */
MessageSource.undo = function(){
    var messages = this.undoStack.pop();
    if(messages == null){
        return;
    }
    this.doWithoutUndo(function(){
        MessageSource.beginBatch();
        //AWS修改开始
        for (var i = messages.length -1; i >= 0; i--) {
            //AWS修改结束
            var msg = messages[i];
            if(msg.action == "create"){
                //对于创建，撤销时，执行删除
                Utils.unselect();
                Model.remove(msg.content, false);
            }else if(msg.action == "update"){
                //对于更新，撤销时，执行反更新
                var shapes = msg.content.shapes;
                Model.updateMulti(shapes);
                for (var index = 0; index < shapes.length; index++) {
                    var undoShape = shapes[index];
                    Designer.painter.renderShape(undoShape);
                }
                //重新选中
                var ids = Utils.getSelectedIds();
                Utils.unselect();
                Utils.selectShape(ids, false);
            }else if(msg.action == "remove"){
                //对于删除，撤销时，执行添加
                var shapes = msg.content;
                Model.addMulti(shapes);
                for (var index = 0; index < shapes.length; index++) {
                    var undoShape = shapes[index];
                    Designer.painter.renderShape(undoShape);
                }
            }else if(msg.action == "updatePage"){
                //对于更新页面样式，撤销时，执行反更新
                Model.updatePage(msg.content.page);
            }
        }
        MessageSource.commit();
    });
}

/**
 * 重写绘制器-显示icon方法，fillText方法入参直接eval()骨架屏时有问题
 * @param a
 */
Designer.painter.actions.icon = function (a) {
    if (a.src.indexOf('|') != -1) {
        var iconfont = a.src.substring(0, a.src.indexOf('|'));
        var iconColor = a.src.substring(a.src.indexOf('|') + 1);
        if (iconfont.indexOf('&#x') == -1 && iconfont.indexOf('&#') != -1) {
            iconfont = "&#x" + parseInt(iconfont.substring(2, iconfont.length - 1)).toString(16) + ";";
        }
        this.font = (a.fontsize == null ? "16" : a.fontsize) + "px awsui-iconfont";
        this.fillStyle = iconColor;
        //AWS修改开始
        var iconText = eval(('("' + iconfont).replace('&#x', '\\u').replace(';', '') + '")');
        //使用此input存取值过渡一下，要不然会出现icon不显示问题
        $("#iconTextTempInput").val(iconText);
        function sleep (time) {
            return new Promise((resolve) => setTimeout(resolve, time));
        }
        sleep(2000).then(() => {
            this.fillText(eval(('("' + iconfont).replace('&#x', '\\u').replace(';', '') + '")'), a.x, a.y);
        });
        //AWS修改结束
        this.fillText($("#iconTextTempInput").val(), a.x, a.y);
    } else {
        var img = new Image();
        img.src = a.src;
        var that = this;
        img.onload = function () {
            that.drawImage(img, a.x, a.y, 16, 16);
        }
    }
}

Designer.op.shapeMultiSelectable = function () {
    var canvas = $("#designer_canvas");
    var layout = $("#designer_layout");
    layout.unbind("mousedown.multiselect").bind("mousedown.multiselect", function (downE) {
        if (!downE.ctrlKey) {
            Utils.unselect(undefined, function (val) {
                if (typeof(val) == "undefined") {
                    var selector = null;
                    var dLocation = Utils.getRelativePos(downE.pageX, downE.pageY, canvas);
                    Designer.op.changeState("multi_selecting");
                    layout.bind("mousemove.multiselect", function (moveE) {
                        if (selector == null) {
                            selector = $("<div id='selecting_box'></div>").appendTo(canvas);
                        }
                        var location = Utils.getRelativePos(moveE.pageX, moveE.pageY, canvas);
                        var style = {
                            "z-index": Model.orderList.length,
                            left: location.x,
                            top: location.y
                        };
                        if (location.x > dLocation.x) {
                            style.left = dLocation.x;
                        }
                        if (location.y > dLocation.y) {
                            style.top = dLocation.y;
                        }
                        style.width = Math.abs(location.x - dLocation.x);
                        style.height = Math.abs(location.y - dLocation.y);
                        selector.css(style);
                    });
                    $(document).unbind("mouseup.multiselect").bind("mouseup.multiselect", function (upE) {
                        if (selector != null) {
                            //判断选取范围内的图形
                            var range = {
                                x: selector.position().left.restoreScale(),
                                y: selector.position().top.restoreScale(),
                                w: selector.width().restoreScale(),
                                h: selector.height().restoreScale()
                            };
                            var shapeIds = Utils.getShapesByRange(range);
                            if (upE.ctrlKey) {
                                var selected = Utils.getSelectedIds();
                                Utils.mergeArray(shapeIds, selected);
                            }
                            Utils.unselect(undefined,function () {
                                Utils.selectShape(shapeIds);
                                selector.remove();
                            });
                        }
                        Designer.op.resetState();
                        $(document).unbind("mouseup.multiselect");
                        layout.unbind("mousemove.multiselect");
                    });
                    layout.unbind("mousedown.multiselect");
                }
            });
        }
    });
}

Designer.painter.renderText = function(shape, shapeBox){
    var shapeContainer = $("#" + shape.id);
    var textarea = shapeContainer.find(".text_canvas[forshape="+shape.id+"]");
    if(textarea.length == 0){
        textarea = $("<textarea class='text_canvas' forshape='"+shape.id+"'></textarea>").appendTo(shapeContainer);
        textarea.bind("focus", function(){
            $(this).blur();
        });
    }
    textarea.attr("readonly", "readonly");
    if(shape.text == null || shape.text.trim() == ""){
        textarea.css({
            height: "0px",
            width: "0px"
        }).hide();
        return;
    }
    var fontStyle = shape.fontStyle;
    var style = {
        "line-height": Math.round(fontStyle.size * 1.25) + "px",
        "font-size": fontStyle.size + "px",
        "font-family": fontStyle.fontFamily,
        "font-weight": fontStyle.bold ? "bold" : "normal",
        "font-style": fontStyle.italic ? "italic" : "normal",
        "text-align": fontStyle.textAlign,
        "color": "rgb(" + fontStyle.color + ")",
        "text-decoration": fontStyle.underline ? "underline" : "none",
        "opacity": shape.shapeStyle.alpha
    };
    textarea.css(style);
    //设置位置
    textarea.show();
    //计算文本内容的高度
    var textBlock = shape.getTextBlock();
    if(shape.fontStyle.orientation == "horizontal"){
        //如果水平显示文本，做一次宽高颠倒，实质上是逆时针旋转45度
        var blockCenter = {
            x: textBlock.x + textBlock.w/2,
            y: textBlock.y + textBlock.h/2
        };
        textBlock = {
            x: blockCenter.x - textBlock.h/2,
            y: blockCenter.y - textBlock.w/2,
            w: textBlock.h,
            h: textBlock.w
        };
    }
    textarea.css({width: textBlock.w});
    //得到文本的高度
    textarea.height(0);
    textarea.val(shape.text);
    textarea.scrollTop(99999);
    var textH = textarea.scrollTop();
    var top = 0;
    if(fontStyle.vAlign == "middle"){
        top = (textBlock.y + textBlock.h/2 - textH/2);
    }else if(shape.fontStyle.vAlign == "bottom"){
        top = (textBlock.y + textBlock.h - textH);
    }else{
        top = textBlock.y;
    }
    var textCenter = {
        x: textBlock.x + textBlock.w/2,
        y: top + textH/2
    };
    var textAngle = shape.props.angle;
    if(textAngle != 0){
        var center = {x: shape.props.w/2, y: shape.props.h/2};
        textCenter = Utils.getRotated(center, textCenter, textAngle);
    }
    if(fontStyle.orientation == "horizontal"){
        textAngle = (Math.PI * 1.5 + textAngle) % (Math.PI * 2);
    }
    var deg = Math.round(textAngle / (Math.PI*2) * 360);
    var degStr = "rotate(" + deg + "deg) scale("+Designer.config.scale+")";
    var tWidth = textBlock.w;
    var tHeight = textH;
    var tTop = (textCenter.y + (shape.props.y - shapeBox.y) + 10).toScale() - textH/2;
    if (tWidth == 0) {//图形文字给默认宽度
        tWidth = 80;
    }
    if (tHeight == 0) {//图形文字给默认高度
        tHeight = 18;
        tTop = tTop -8;
    }
    textarea.css({
        width: tWidth,
        height: tHeight,
        left: (textCenter.x + (shape.props.x - shapeBox.x) + 10).toScale() - textBlock.w/2,
        top: tTop,
        "-webkit-transform": degStr,
        "-ms-transform": degStr,
        "-o-transform": degStr,
        "-moz-transform": degStr,
        "transform": degStr
    });
    try {
        window.changeEventNodeName(shape.text,shape.id);
    } catch (e) {
    }
}

Designer.op.moveShape = function(shapes, offset){
    if(shapes.length == 0){
        return;
    }
    if(Utils.getSelected().length == 0){
        return;
    }
    var isContainSelectedShape = false;
    var ids = [];
    for(var i = 0; i < shapes.length; i++){
        var shape = shapes[i];
        ids.push(shape.id);
        if(shape.id == Utils.getSelected()[0].id){
            isContainSelectedShape = true;
        }
    }
    if(!isContainSelectedShape){
        return;
    }
    var restored = Utils.restoreScale(offset);
    for(var i = 0; i < shapes.length; i++){
        var shape = shapes[i];
        if(shape.name == "linker"){
            var linker = shape;
            var from = linker.from;
            var to = linker.to;
            var fromChanged = false;
            var toChanged = false;
            if(!Utils.isSelected(linker.id)){
                if(from.id != null && ids.indexOf(from.id) >= 0){
                    //当起点无连接，或者起点形状也被选中了
                    linker.from.x += restored.x;
                    linker.from.y += restored.y;
                    fromChanged = true;
                }
                if(to.id != null && ids.indexOf(to.id) >= 0){
                    linker.to.x += restored.x;
                    linker.to.y += restored.y;
                    toChanged = true;
                }
            }else{
                if(from.id == null || ids.indexOf(from.id) >= 0){
                    //当起点无连接，或者起点形状也被选中了
                    linker.from.x += restored.x;
                    linker.from.y += restored.y;
                    fromChanged = true;
                }
                if(to.id == null || ids.indexOf(to.id) >= 0){
                    linker.to.x += restored.x;
                    linker.to.y += restored.y;
                    toChanged = true;
                }
            }
            if(fromChanged && toChanged){
                for(var pi = 0; pi < linker.points.length; pi++){
                    var p = linker.points[pi];
                    p.x += restored.x;
                    p.y += restored.y;
                }
                var shapeBox = $("#" + shape.id);
                var oriPos = shapeBox.position();
                shapeBox.css({
                    left: oriPos.left += offset.x,
                    top: oriPos.top += offset.y
                });
            }else if(fromChanged || toChanged){
                Designer.painter.renderLinker(linker, true);
            }
        }else{
            relocateShape(shape);
            $(".shape_contour[forshape="+shape.id+"]").css({
                left: shape.props.x.toScale(),
                top: shape.props.y.toScale()
            });
        }
    }
    var linkerIds = Utils.getSelectedLinkerIds();
    //如果选择中只包含一个连接线，不移动选择框
    if(shapes.length == 1 && linkerIds.length == 1){
        return;
    }
    if(linkerIds.length > 0){
        var selectedIds = Utils.getSelectedIds();
        if(selectedIds.length > 1){
            Designer.painter.drawControls(selectedIds);
        }
    }else{
        var controls = $("#shape_controls");
        controls.css({
            left: parseFloat(controls.css("left")) + offset.x,
            top: parseFloat(controls.css("top")) + offset.y
        });
    }
    var controlPos = $("#shape_controls").position();
    Designer.op.showTip("X: " + Math.round(controlPos.left.restoreScale()) + "&nbsp;&nbsp;Y: " + Math.round(controlPos.top.restoreScale()));
    /**
     * 重新放置图形
     */
    function relocateShape(shape){
        shape.props.x += restored.x;
        shape.props.y += restored.y;
        var shapeBox = $("#" + shape.id);
        shapeBox.css({
            left: parseFloat(shapeBox.css("left")) + offset.x,
            top: parseFloat(shapeBox.css("top")) + offset.y
        });
    }
}
