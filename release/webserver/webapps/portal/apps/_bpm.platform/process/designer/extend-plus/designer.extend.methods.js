/**designer.methods.js**/

/**
 * ====================================================
 * 覆盖的方法
 * ====================================================
 */
Designer.open = function(definition){
	if(definition == ""){
		$.simpleAlert(流程定义为空,"error");
		return;
	}
	if(definition.result && definition.result=="failure"){
		$.simpleAlert(definition.errorInfo,"error");
		return;
	}
	if(typeof definition == "string"){
		eval('definition = ' + definition);
	}
	$(".shape_box").remove();
	Model.define.elements = {};
	Model.persistence.elements = {};
 	//Model.define.page = definition.page;//流程图不受服务器返回的大小控制

	//*******此处添加AWS流程设计器特有的属性*******//
 	Model.define.processProperties=definition.processProperties;//此处添加aws全局属性
 	Model.define.processDocument=definition.processDocument;//此处添加aws全局属性
 	Model.define.uuid=definition.uuid;//此处添加流程uuid
 	//Model.define.title=definition.title;//此处添加流程title
 	//向页面processDefId  processDefTitle 赋值
 	process.processDefId=definition.uuid;
 	process.title=definition.processName;
	//*******添加结束*******//

 	//Model.persistence.page = Utils.copy(definition.page);//流程图不受服务器返回的大小控制
 	Designer.initialize.initCanvas();
 	var shapes = definition.elements;
 	//先构造形状，再构造连接线，因为连接线的绘制过程有可能依赖所连接的图形
 	var shapeCount = 0;
 	for(var shapeId in shapes){
 		var shape = shapes[shapeId];
 		if(shape.name != "linker"){
 			Schema.initShapeFunctions(shape);
 			Designer.painter.renderShape(shape);
 			Model.add(shape, false);
 		}
 		shapeCount++;
 	}
 	for(var shapeId in shapes){
 		var shape = shapes[shapeId];
 		if(shape.name == "linker"){
 			Designer.painter.renderLinker(shape);
 			Model.add(shape, false);
 		}
 	}
 	if(shapeCount == 0){
 		Model.build();
 	}
 	Navigator.draw();
};

/**
 * 设计器方法：锁定
 */
Designer.lockShapes = function(){
 	var selectedIds = Utils.getSelectedIds();
 	if(selectedIds.length == 0){
 		return;
 	}
 	var changed = [];
 	for(var i = 0; i < selectedIds.length; i++){
		var shape = Model.getShapeById(selectedIds[i]);
		shape.locked = true;
		changed.push(shape);
	}
	Utils.unselect();
	Utils.selectShape(selectedIds);
	Model.updateMulti(changed);
};

/**
 * 设计器方法：解除锁定
 */
Designer.unlockShapes = function(){
	var selectedIds = Utils.getSelectedLockedIds();
 	if(selectedIds.length == 0){
 		return;
 	}
 	var isCanLock = false;
 	if (user == "admin") {
 		isCanLock = true;
 	}
 	if (devTeam.indexOf(user + ",") > -1) {
 		isCanLock = true;
 	}

 	if (isCanLock) {
	 	var changed = [];
	 	for(var i = 0; i < selectedIds.length; i++){
			var shape = Model.getShapeById(selectedIds[i]);
			shape.locked = false;
			changed.push(shape);
		}
		var allIds = Utils.getSelectedIds();
		Utils.unselect();
		Utils.selectShape(allIds);
		Model.updateMulti(changed);
 	} else {
 		$.simpleAlert(没有解锁权限, "info");
 	}
};

/**
 * ====================================================
 * 新增的方法
 * ====================================================
 */
/** 添加设置设计器线条样式方法*/
Designer.addFunction("setLineStyleById", function(id, style,isValidate,shape) {
	var selected = getSelectedArray(id);
	if(isValidate!=undefined){
		selected=putShapeToArray(shape);
	}
	if (selected.length == 0) {
		return;
	}
	var familyShapes = Utils.getFamilyShapes(selected);
	selected = selected.concat(familyShapes);
	for (var i = 0; i < selected.length; i++) {
		var shape = selected[i];
		//重新赋一下，因为有些新建的图形可能没有lineStyle属性
		shape.lineStyle = Utils.copy(shape.lineStyle);
		if ( typeof style.lineWidth != "undefined") {
			shape.lineStyle.lineWidth = style.lineWidth;
		}
		if ( typeof style.lineColor != "undefined") {
			shape.lineStyle.lineColor = style.lineColor;
		}
		if ( typeof style.lineStyle != "undefined") {
			shape.lineStyle.lineStyle = style.lineStyle;
		}
		//连接线和形状不同的样式
		if (shape.name == "linker") {
			//如果是连接线
			if ( typeof style.beginArrowStyle != "undefined") {
				shape.lineStyle.beginArrowStyle = style.beginArrowStyle;
				Schema.linkerDefaults.lineStyle.beginArrowStyle = style.beginArrowStyle;
			}
			if ( typeof style.endArrowStyle != "undefined") {
				shape.lineStyle.endArrowStyle = style.endArrowStyle;
				Schema.linkerDefaults.lineStyle.endArrowStyle = style.endArrowStyle;
			}
			//连接线线条不可以为0
			if (shape.lineStyle.lineWidth == 0) {
				shape.lineStyle.lineWidth = 1;
			}
			Designer.painter.renderLinker(shape);
		} else {
		    if(isValidate){
                Designer.painter.renderShape(shape,isValidate);
            }else {
                Designer.painter.renderShape(shape);
            }
		}
	}
	Schema.linkerDefaults.lineStyle.beginArrowStyle = "none";
	Schema.linkerDefaults.lineStyle.endArrowStyle = "solidArrow";
	Model.updateMulti(selected);
});


Designer.addFunction("setLinkerTypeById", function(id, type){
 	var selected = getSelectedArray(id);
 	if(selected.length == 0){
 		return;
 	}
 	var changed = [];
	for(var i = 0; i < selected.length; i++){
		var shape = selected[i];
		if(shape.name == "linker"){
			//如果是连接线
			shape.linkerType = type;
			Designer.painter.renderLinker(shape, true);
			changed.push(shape);
		}
	}
	Schema.linkerDefaults.linkerType = type;
	var selectedIds = Utils.getSelectedIds();
	if(selectedIds.length > 1){
		Designer.painter.drawControls(selectedIds);
	}
	Model.updateMulti(changed);
	Utils.showLinkerControls();

	Schema.linkerDefaults.linkerType = "broken";
});


/**
 * 设计器方法：修改填充样式
 */
Designer.addFunction("setFillStyleById", function(id, style,isValidate,shape) {
	var selected = getSelectedArray(id);
	if(isValidate!=undefined){
		selected=putShapeToArray(shape);
	}
	if (selected.length == 0) {
		return;
	}
	var changed = [];
	for (var i = 0; i < selected.length; i++) {
		var shape = selected[i];
		if (shape.name != "linker") {
			//重新赋一下，因为有些新建的图形可能没有fillStyle属性
			shape.fillStyle = Utils.copy(shape.fillStyle);
			var type = shape.fillStyle.type;
			if ( typeof style.type != "undefined") {
				//如果要修改填充类型，则要进行初始化
				changeFillType(shape, style.type);
				type = style.type;
			}
			if ( typeof style.color != "undefined") {
				if (type == "solid") {
					//纯色，只可以修改color属性
					shape.fillStyle.color = style.color;
				} else if (type == "gradient") {
					shape.fillStyle.beginColor = GradientHelper.getLighterColor(style.color);
					shape.fillStyle.endColor = GradientHelper.getDarkerColor(style.color);
				}
			}
			if (type == "gradient") {
				//渐变的，可修改渐变色等属性
				if ( typeof style.beginColor != "undefined") {
					shape.fillStyle.beginColor = style.beginColor;
				}
				if ( typeof style.endColor != "undefined") {
					shape.fillStyle.endColor = style.endColor;
				}
				if ( typeof style.gradientType != "undefined") {
					shape.fillStyle.gradientType = style.gradientType;
					if (style.gradientType == "linear") {
						delete shape.fillStyle.radius;
						shape.fillStyle.angle = 0;
					} else {
						delete shape.fillStyle.angle;
						shape.fillStyle.radius = 0.75;
					}
				}
				if ( typeof style.radius != "undefined") {
					shape.fillStyle.radius = style.radius;
				}
				if ( typeof style.angle != "undefined") {
					shape.fillStyle.angle = style.angle;
				}

			}
			if (type == "image") {
				//图片类型
				if ( typeof style.display != "undefined") {
					shape.fillStyle.display = style.display;
				}
				if ( typeof style.fileId != "undefined") {
					//如果要修改图片地址，删除原有的图片元素，绘制时重新加载
					shape.fillStyle.fileId = style.fileId;
				}
				if ( typeof style.imageW != "undefined") {
					shape.fillStyle.imageW = style.imageW;
				}
				if ( typeof style.imageH != "undefined") {
					shape.fillStyle.imageH = style.imageH;
				}
			}
			Designer.painter.renderShape(shape);
			changed.push(shape);
		}
	}
	Model.updateMulti(changed);
	/**
	 * 修改一个图形的填充类型
	 */
	function changeFillType(shape, type) {
		//只有图形具有填充样式
		var oldStyle = shape.fillStyle;
		if (oldStyle.type != type) {
			var newStyle = {
				type : type
			};
			//只调整不是此类型的图形
			if (type == "solid") {
				//改成纯色
				if (oldStyle.type == "gradient") {
					//以前是渐变的
					var newColor = GradientHelper.getDarkerColor(oldStyle.beginColor);
					newStyle.color = newColor;
				} else {
					newStyle.color = "255,255,255";
				}
			} else if (type == "gradient") {
				//改成渐变的
				var oldColor = oldStyle.color;
				if (oldStyle.type != "solid") {
					//如果以前不是纯色的
					oldColor = "255,255,255";
				}
				newStyle.gradientType = "linear";
				newStyle.angle = 0;
				newStyle.beginColor = GradientHelper.getLighterColor(oldColor);
				newStyle.endColor = GradientHelper.getDarkerColor(oldColor);
			} else if (type == "image") {
				newStyle.fileId = "";
				newStyle.display = "fill";
				newStyle.imageW = 10;
				newStyle.imageH = 10;
			}
			shape.fillStyle = newStyle;
		}
	}
});


/**
 * 通过Name获取一条数据属性
 */
Designer.addFunction("getNodeDataAttrByName", function(elementId, attrName){
	var shape = Model.getShapeById(elementId);
	if(!shape.dataAttributes){
		shape.dataAttributes = [];
	}
	for (var i = 0; i < shape.dataAttributes.length; i++) {
		var attr = shape.dataAttributes[i];
		if(attr.name == attrName){
			return attr;
		}
	}
	return null;
});


/**
 * 给指定图形添加数据属性
 */
Designer.addFunction("addDataAttributeById", function(elementId, attr){
	var shape = Model.getShapeById(elementId);
	if(!shape.dataAttributes){
		shape.dataAttributes = [];
	}
	attr.id = Utils.newId();
	attr.category = "custom";
	shape.dataAttributes.push(attr);
	MessageSource.doWithoutUpdateDock(function(){
		Model.update(shape);
	});
	Designer.painter.renderShape(shape);
});

/**
 * 添加数据属性
 */
Designer.addFunction("updateDataAttributeById", function(elementId, newAttr){
	var shape = Model.getShapeById(elementId);
	if(!shape.dataAttributes){
		shape.dataAttributes = [];
	}
	var changed = false;
	for (var i = 0; i < shape.dataAttributes.length; i++) {
		var attr = shape.dataAttributes[i];
		if(attr.id == newAttr.id){
			shape.dataAttributes[i] = newAttr;
			changed = true;
		}
	}
	if(!changed){
		return;
	}
	MessageSource.doWithoutUpdateDock(function(){
		Model.update(shape);
	});
	Designer.painter.renderShape(shape);
});

/**
 * 设计器方法：放大
 */
Designer.addFunction("vueZoomIn", function(){
    var current = Designer.config.scale;
    var newScale = current + 0.1;
    Designer.setVueZoomScale(newScale);
});


/**
 * 设计器方法：缩小
 */
Designer.addFunction("vueZoomOut", function(){
    var current = Designer.config.scale;
    var newScale = current - 0.1;
    Designer.setVueZoomScale(newScale);
});

/**
 * 设计器方法：设置缩放值
 */
Designer.addFunction("setVueZoomScale", function(newScale){
    if(newScale < 0.25 ){
        newScale = 0.25;
    }
    if(newScale > 4){
        newScale = 4;
    }
    Utils.hideLinkerCursor();
    Designer.config.scale = newScale;
    Designer.initialize.initCanvas();
    for(var shapeId in Model.define.elements){
        var shape = Model.define.elements[shapeId];
        Designer.painter.renderShape(shape);
    }
    //重新选中
    var selectedIds = Utils.getSelectedIds();
    var lockIds = Utils.getSelectedLockedIds();
    Utils.mergeArray(selectedIds, lockIds);
    Utils.unselect();
    Utils.selectShape(selectedIds);
    Utils.showLinkerCursor();
});
