//操作颜色工具类
var ExtColorUtil = {
	setShapeLineStyle: function (shape, name) {
		var type = ExtColorUtil.getShapeType(shape, name);
		if (type != "") {
			Designer.setLineStyleById(shape.id, eval(type).lineStyle, true, shape);
		}
	},
	setShapeFillStyle: function (shape, name) {
		var type = ExtColorUtil.getShapeType(shape, name);
		if (type != "") {
			Designer.setFillStyleById(shape.id, eval(type).fillStyle, true, shape);
		}
	},
	setShapeProperties: function (shape, name) {
		var type = ExtColorUtil.getShapeType(shape, name);
		if (type != "") {
			var ext = eval(type);
			for (var p in ext) {
				if (p) {
					Object.assign(shape[p], ext[p]);
				}
			}
		}
	},
	getShapeType: function (shape, name) {
		var type = "";
		if (shape) {
			if (shape.name) {
				var shapeType = shape.name;
				if (name) {
					shapeType = name;
				}
				shapeType = shapeType.toLocaleLowerCase();
				if (shapeType.indexOf("startevent") > -1) {//开始事件类
					return "ExtColor.startEventColor";
				} else if (shapeType.indexOf("endevent") > -1 || shapeType == "terminateEndEvent") {//结束节点
					return "ExtColor.endEventColor";
				} else if (shapeType.indexOf("boundary") > -1) {//边界事件
					return "ExtColor.boundaryEventColor";
				} else if (shapeType.indexOf("throwingevent") > -1) {//中间抛出事件
					return "ExtColor.throwingEventColor";
				} else if (shapeType.indexOf("catchevent") > -1) {//中间捕获事件
					return "ExtColor.catchEventColor";
				} else if (shapeType == "usertask") {//UserTask
					return "ExtColor.userTaskColor";
				} else if (shapeType.indexOf("servicetask") > -1 || shapeType.indexOf("sendtask") > -1) {//serviceTask
					return "ExtColor.serviceTaskColor";
				}else if (shapeType.indexOf("gateway")>-1) {//gateway
					return "ExtColor.gatewayColor";
				}else if(shapeType.indexOf("callingprocess")>-1){
					return "ExtColor.callingprocessColor";
				}else if(shapeType.indexOf("task")>-1){
					return "ExtColor.taskColor";
				}
			}
		}
		return type;
	}
};
