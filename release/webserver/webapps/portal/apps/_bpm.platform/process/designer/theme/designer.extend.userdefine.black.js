
//default color
//开始节点
var startEventLineColor = "0,0,0";
var startEventFillStyleBeginColor = "239,248,244";
var startEventFillStyleBndColor = "239,248,244";
var startEventContentColor = "239,248,244";

//边界事件
// var boundaryEventLineColor = "47,79,0";
// var boundaryEventFillStyleBeginColor = "170,255,43";
// var boundaryEventFillStyleBndColor = "146,242,0";
// var boundaryEventContentColor = "230,255,191";
var boundaryEventLineColor = "0,0,0";
var boundaryEventFillStyleBeginColor = "255,255,255";
var boundaryEventFillStyleBndColor = "255,255,255";
var boundaryEventContentColor = "0,0,0";

//捕获中间事件
var intermediateCatchEventLineColor = "0,0,0";
var intermediateCatchEventFillStyleBeginColor = "255,255,255";
var intermediateCatchEventFillStyleBndColor = "255,255,255";
var intermediateCatchEventContentColor =  "0,0,0";
//抛出中间事件
var intermediateThrowingEventLineColor = "0,0,0";
var intermediateThrowingEventFillStyleBeginColor = "255,255,255";
var intermediateThrowingEventFillStyleBndColor = "255,255,255";
var intermediateThrowingEventContentColor = "0,0,0";

//人工任务
var userTaskLineColor = "0,0,0";
var userTaskFillStyleBeginColor = "255,255,255";
var userTaskFillStyleBndColor = "255,255,255";
var userTaskContentColor = "";

//服务任务
var servicesTaskLineColor = "0,0,0";
var servicesTaskFillStyleBeginColor = "255,255,255";
var servicesTaskFillStyleBndColor = "255,255,255";
var servicesTaskContentColor = "";

//任务类型
var taskLineColor = servicesTaskLineColor;
var taskFillStyleBeginColor = servicesTaskFillStyleBeginColor;
var taskFillStyleBndColor = servicesTaskFillStyleBndColor;
var taskContentColor = servicesTaskContentColor;

//网关
var gatewayLineColor = "0,0,0";
var gatewayFillStyleBeginColor = "255,255,255";
var gatewayFillStyleBndColor = "255,255,255";
var gatewayContentColor = "0,0,0";

//结束事件
var endEventLineColor = "0,0,0";
var endEventFillStyleBeginColor = "255,245,245";
var endEventFillStyleBndColor = "255,245,245";
var endEventContentColor = "";

//子流程
var callActivityCallingProcessLineColor = "0,0,0";
var callActivityCallingProcessBeginColor = "255,255,255";
var callActivityCallingProcessBndColor = "255,255,255";
var callActivityCallingProcessContentColor = "";

/** 该js中存放扩展设计器功能的相关方法*/

var ExtColor = {
	//开始节点的颜色
	startEventColor : {
		lineStyle : {
			lineWidth: 1,
			lineStyle : "solid",
			lineColor : "0,0,0" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "255,255,255",
			gradientType : "linear",
			beginColor : "239,248,244",
			endColor : "239,248,244",
			angle : 0
		}
	},
	endEventColor : {
		lineStyle : {
			lineWidth: 1,
			lineStyle : "solid",
			lineColor : "0,0,0" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "255,245,245",
			gradientType : "linear",
			beginColor : "255,245,245",
			endColor : "255,245,245",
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
			beginColor : "255,255,255",
			endColor : "255,255,255",
			angle : 0
		}
	},
	throwingEventColor : {
		lineStyle : {
			lineWidth: 1,
			lineStyle : "solid",
			lineColor : "0,0,0" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "255,255,255",
			gradientType : "linear",
			beginColor : "255,255,255",
			endColor : "255,255,255",
			angle : 0
		}
	},
	catchEventColor : {
		lineStyle : {
			lineWidth: 1,
			lineStyle : "solid",
			lineColor : "0,0,0" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "255,255,255",
			gradientType : "linear",
			beginColor : "255,255,255",
			endColor : "255,255,255",
			angle : 0
		}
	},
	userTaskColor : {
		lineStyle : {
			lineWidth: 1,
			lineStyle : "solid",
			lineColor : "0,0,0" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "255,255,255",
			gradientType : "linear",
			beginColor : "255,255,255",
			endColor : "255,255,255",
			angle : 0
		},
        fontStyle : {
            color : "0,0,0"
        }
	},
	serviceTaskColor : {
		lineStyle : {
			lineWidth: 1,
			lineStyle : "solid",
			lineColor : "0,0,0" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "0,0,0",
			gradientType : "linear",
			beginColor : "255,255,255",
			endColor : "255,255,255",
			angle : 0
		}
	},
	taskColor : {
		lineStyle : {
			lineWidth: 1,
			lineStyle : "solid",
			lineColor : "0,0,0" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "255,255,255",
			gradientType : "linear",
			beginColor : "255,255,255",
			endColor : "255,255,255",
			angle : 0
		}
	},
	gatewayColor : {
		lineStyle : {
			lineWidth: 1,
			lineStyle : "solid",
			lineColor : "0,0,0"
		},
		fillStyle : {
			type : "gradient",
			color : "255,255,255",
			gradientType : "linear",
			beginColor : "255,255,255",
			endColor : "255,255,255",
			angle : 0
		}
	},
	callingprocessColor : {
		lineStyle : {
			lineWidth: 1,
			lineStyle : "solid",
			lineColor : "0,0,0"
		},
		fillStyle : {
			type : "gradient",
			color : "0,0,0",
			gradientType : "linear",
			beginColor : "255,255,255",
			endColor : "255,255,255",
			angle : 0
		}
	}
};
