
//default color
//开始节点
var startEventLineColor = "0,100,0";
var startEventFillStyleBeginColor = "0,255,0";
var startEventFillStyleBndColor = "0,180,0";
var startEventContentColor = "145,255,145";

//边界事件
// var boundaryEventLineColor = "47,79,0";
// var boundaryEventFillStyleBeginColor = "170,255,43";
// var boundaryEventFillStyleBndColor = "146,242,0";
// var boundaryEventContentColor = "230,255,191";
var boundaryEventLineColor = "100,0,0";
var boundaryEventFillStyleBeginColor = "241,113,99";
var boundaryEventFillStyleBndColor = "150,28,14";
var boundaryEventContentColor = "242,124,110";

//捕获中间事件
var intermediateCatchEventLineColor = "47,79,0";
var intermediateCatchEventFillStyleBeginColor = "170,255,43";
var intermediateCatchEventFillStyleBndColor = "146,242,0";
var intermediateCatchEventContentColor =  "190,250,101";
//抛出中间事件
var intermediateThrowingEventLineColor = "0,100,0";
var intermediateThrowingEventFillStyleBeginColor = "183,253,77";
var intermediateThrowingEventFillStyleBndColor = "201,253,123";
var intermediateThrowingEventContentColor = "0,0,0";

//人工任务
var userTaskLineColor = "0,100,0";
var userTaskFillStyleBeginColor = "153,255,100";
var userTaskFillStyleBndColor = "116,218,116";
var userTaskContentColor = "";

//服务任务
var servicesTaskLineColor = "79,63,0";
var servicesTaskFillStyleBeginColor = "255,204,120";
var servicesTaskFillStyleBndColor = "255,204,0 ";
var servicesTaskContentColor = "145,255,145";

//任务类型
var taskLineColor = servicesTaskLineColor;
var taskFillStyleBeginColor = servicesTaskFillStyleBeginColor;
var taskFillStyleBndColor = servicesTaskFillStyleBndColor;
var taskContentColor = "0,0,0";

//网关
var gatewayLineColor = "11,108,195";
var gatewayFillStyleBeginColor = "157,215,237";
var gatewayFillStyleBndColor = "137,157,192";
var gatewayContentColor = "193,214,230";

//结束事件
var endEventLineColor = "100,0,0";
var endEventFillStyleBeginColor = "255,0,0";
var endEventFillStyleBndColor = "160,0,0";
var endEventContentColor = "";

var callActivityCallingProcessLineColor = "0,0,0";
var callActivityCallingProcessBeginColor = "201,201,252";
var callActivityCallingProcessBndColor = "160,160,211";
var callActivityCallingProcessContentColor = "255,255,255";

/** 该js中存放扩展设计器功能的相关方法*/

var ExtColor = {
	//开始节点的颜色
	startEventColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "0,100,0" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "255,255,255",
			gradientType : "linear",
			beginColor : "0,255,0",
			endColor : "0,180,0",
			angle : 0
		}
	},
	endEventColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "100,0,0" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "255,255,255",
			gradientType : "linear",
			beginColor : "255,0,0",
			endColor : "160,0,0",
			angle : 0
		}
	},
	boundaryEventColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "0,0,0" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "255,255,255",
			gradientType : "linear",
			beginColor : "255,102,51",
			endColor : "255,102,51",
			angle : 0
		}
	},
	throwingEventColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "0,0,0" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "0,0,0",
			gradientType : "linear",
			beginColor : "255,255,153",
			endColor : "255,255,0",
			angle : 0
		}
	},
	catchEventColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "0,0,0" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "255,255,255",
			gradientType : "linear",
			beginColor : "153,0,255",
			endColor : "153,0,200",
			angle : 0
		}
	},
	userTaskColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "0,100,0" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "255,255,255",
			gradientType : "linear",
			beginColor : "153,255,100",
			endColor : "116,218,116",
			angle : 0
		}
	},
	serviceTaskColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "0,0,0" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "255,255,255",
			gradientType : "linear",
			beginColor : "255,204,120",
			endColor : "255,204,0 ",
			angle : 0
		}
	},
	taskColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "0,0,0" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "255,255,255",
			gradientType : "linear",
			beginColor : "255,210,140",
			endColor : "255,210,110",
			angle : 0
		}
	},
	gatewayColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "11,108,195"
		},
		fillStyle : {
			type : "gradient",
			color : "255,255,255",
			gradientType : "linear",
			beginColor : "157,215,237",
			endColor : "137,157,192",
			angle : 0
		}
	},
    callingprocessColor : {
        lineStyle : {
            lineStyle : "solid",
            lineColor : "0,0,0"
        },
        fillStyle : {
            type : "gradient",
            color : "255,255,255",
            gradientType : "linear",
            beginColor : "201,201,252",
            endColor : "160,160,211",
            angle : 0
        }
    }
};

//操作颜色工具类
var ExtCorolUtil = {
	setShapeLineStyle : function(shape,name) {
		var type = ExtCorolUtil.getShapeType(shape,name);
		if (type != "") {
			Designer.setLineStyleById(shape.id, eval(type).lineStyle, true, shape);
		}
	},
	setShapeFillStyle : function(shape,name) {
		var type = ExtCorolUtil.getShapeType(shape,name);
		if (type != "") {
			Designer.setFillStyleById(shape.id, eval(type).fillStyle, true, shape);
		}
	},
	getShapeType : function(shape,name) {
		var type = "";
		if (shape) {
			if (shape.name) {
				var shapeType = shape.name;
				if(name){
					shapeType=name;
				}
				shapeType = shapeType.toLocaleLowerCase();
				return type;
				//已经作废了，上边定义了颜色，直接修改的bpmn.js文件的定义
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
				} else if (shapeType == "servicetask") {//serviceTask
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
