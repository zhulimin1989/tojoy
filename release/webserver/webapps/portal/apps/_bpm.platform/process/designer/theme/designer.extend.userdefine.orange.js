
//default color
//开始节点
var startEventLineColor = "255,148,34";
var startEventFillStyleBeginColor = "255,255,255";
var startEventFillStyleBndColor = "255,244,223";
var startEventContentColor = "255,244,223";

//边界事件
// var boundaryEventLineColor = "47,79,0";
// var boundaryEventFillStyleBeginColor = "170,255,43";
// var boundaryEventFillStyleBndColor = "146,242,0";
// var boundaryEventContentColor = "230,255,191";
var boundaryEventLineColor = "255,190,120";
var boundaryEventFillStyleBeginColor = "255,148,34";
var boundaryEventFillStyleBndColor = "255,148,34";
var boundaryEventContentColor = "255,206,154";

//捕获中间事件
var intermediateCatchEventLineColor = "255,190,120";
var intermediateCatchEventFillStyleBeginColor = "255,148,34";
var intermediateCatchEventFillStyleBndColor = "255,148,34";
var intermediateCatchEventContentColor =  "255,206,154";
//抛出中间事件
var intermediateThrowingEventLineColor = "255,190,120";
var intermediateThrowingEventFillStyleBeginColor = "255,148,34";
var intermediateThrowingEventFillStyleBndColor = "255,148,34";
var intermediateThrowingEventContentColor = "255,206,154";

//人工任务
var userTaskLineColor = "255,148,34";
var userTaskFillStyleBeginColor = "255,148,34";
var userTaskFillStyleBndColor = "255,148,34";
var userTaskContentColor = "";

//服务任务
var servicesTaskLineColor = "255,148,34";
var servicesTaskFillStyleBeginColor = "255,148,34";
var servicesTaskFillStyleBndColor = "255,148,34";
var servicesTaskContentColor = "255,255,255";

//任务类型
var taskLineColor = servicesTaskLineColor;
var taskFillStyleBeginColor = servicesTaskFillStyleBeginColor;
var taskFillStyleBndColor = servicesTaskFillStyleBndColor;
var taskContentColor = servicesTaskContentColor;

//网关
var gatewayLineColor = "255,190,120";
var gatewayFillStyleBeginColor = "255,255,255";
var gatewayFillStyleBndColor = "255,255,255";
var gatewayContentColor = "255,190,120";

//结束事件
var endEventLineColor = "255,218,179";
var endEventFillStyleBeginColor = "255,237,218";
var endEventFillStyleBndColor = "255,237,218";
var endEventContentColor = "255,148,34";

//子流程
var callActivityCallingProcessLineColor = "255,148,34";
var callActivityCallingProcessBeginColor = "255,148,34";
var callActivityCallingProcessBndColor = "255,148,34";
var callActivityCallingProcessContentColor = "0,0,0";

/** 该js中存放扩展设计器功能的相关方法*/

var ExtColor = {
	//开始节点的颜色
	startEventColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "255,148,34" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "255,244,223",
			gradientType : "linear",
			beginColor : "255,255,255",
			endColor : "255,244,223",
			angle : 0
		}
	},
	endEventColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "255,218,179" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "255,148,34",
			gradientType : "linear",
			beginColor : "255,237,218",
			endColor : "255,237,218",
			angle : 0
		}
	},
	boundaryEventColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "255,190,120" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "255,206,154",
			gradientType : "linear",
			beginColor : "255,148,34",
			endColor : "255,148,34",
			angle : 0
		}
	},
	throwingEventColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "255,190,120" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "255,206,154",
			gradientType : "linear",
			beginColor : "255,148,34",
			endColor : "255,148,34",
			angle : 0
		}
	},
	catchEventColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "255,190,120" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "255,206,154",
			gradientType : "linear",
			beginColor : "255,148,34",
			endColor : "255,148,34",
			angle : 0
		}
	},
	userTaskColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "255,148,34" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "255,148,34",
			gradientType : "linear",
			beginColor : "255,148,34",
			endColor : "255,148,34",
			angle : 0
		},
        fontStyle : {
            color : "255,255,255"
        }
	},
	serviceTaskColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "255,148,34" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "255,148,34",
			gradientType : "linear",
			beginColor : "255,148,34",
			endColor : "255,148,34",
			angle : 0
		}
	},
	taskColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "255,148,34" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "255,148,34",
			gradientType : "linear",
			beginColor : "255,148,34",
			endColor : "255,148,34",
			angle : 0
		}
	},
	gatewayColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "255,190,120"
		},
		fillStyle : {
			type : "gradient",
			color : "255,190,120",
			gradientType : "linear",
			beginColor : "255,255,255",
			endColor : "255,255,255",
			angle : 0
		}
	},
	callingprocessColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "255,148,34"
		},
		fillStyle : {
			type : "gradient",
			color : "0,0,0",
			gradientType : "linear",
			beginColor : "255,148,34",
			endColor : "255,148,34",
			angle : 0
		}
	}
};
