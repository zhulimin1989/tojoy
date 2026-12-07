
//default color
//开始节点
var startEventLineColor = "0,197,130";
var startEventFillStyleBeginColor = "255,255,255";
var startEventFillStyleBndColor = "223,255,238";
var startEventContentColor = "145,255,145";

//边界事件
// var boundaryEventLineColor = "47,79,0";
// var boundaryEventFillStyleBeginColor = "170,255,43";
// var boundaryEventFillStyleBndColor = "146,242,0";
// var boundaryEventContentColor = "230,255,191";
var boundaryEventLineColor = "64,219,186";
var boundaryEventFillStyleBeginColor = "0,197,153";
var boundaryEventFillStyleBndColor = "0,197,153";
var boundaryEventContentColor = "165,237,221";

//捕获中间事件
var intermediateCatchEventLineColor = "64,219,186";
var intermediateCatchEventFillStyleBeginColor = "0,197,153";
var intermediateCatchEventFillStyleBndColor = "0,197,153";
var intermediateCatchEventContentColor =  "165,237,221";
//抛出中间事件
var intermediateThrowingEventLineColor = "64,219,186";
var intermediateThrowingEventFillStyleBeginColor = "0,197,153";
var intermediateThrowingEventFillStyleBndColor = "0,197,153";
var intermediateThrowingEventContentColor = "165,237,221";

//人工任务
var userTaskLineColor = "3,197,153";
var userTaskFillStyleBeginColor = "0,197,153";
var userTaskFillStyleBndColor = "0,197,153";
var userTaskContentColor = "0,197,153";

//服务任务
var servicesTaskLineColor = "3,197,153";
var servicesTaskFillStyleBeginColor = "0,197,153";
var servicesTaskFillStyleBndColor = "0,197,153";
var servicesTaskContentColor = "255,255,255";

//任务类型
var taskLineColor = servicesTaskLineColor;
var taskFillStyleBeginColor = servicesTaskFillStyleBeginColor;
var taskFillStyleBndColor = servicesTaskFillStyleBndColor;
var taskContentColor = servicesTaskContentColor;

//网关
var gatewayLineColor = "64,219,186";
var gatewayFillStyleBeginColor = "255,255,255";
var gatewayFillStyleBndColor = "255,255,255";
var gatewayContentColor = "64,219,186";

//结束事件
var endEventLineColor = "179,234,225";
var endEventFillStyleBeginColor = "214,243,237";
var endEventFillStyleBndColor = "214,243,237";
var endEventContentColor = "0,197,153";

//子流程
var callActivityCallingProcessLineColor = "3,197,153";
var callActivityCallingProcessBeginColor = "0,197,153";
var callActivityCallingProcessBndColor = "0,197,153";
var callActivityCallingProcessContentColor = "165,237,221";

/** 该js中存放扩展设计器功能的相关方法*/

var ExtColor = {
	//开始节点的颜色
	startEventColor : {
		lineStyle : {
            lineWidth: 2,
			lineStyle : "solid",
			lineColor : "0,197,130" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "145,255,145",
			gradientType : "linear",
			beginColor : "255,255,255",
			endColor : "223,255,238",
			angle : 0
		}
	},
	endEventColor : {
		lineStyle : {
            lineWidth: 1,
			lineStyle : "solid",
			lineColor : "179,234,225" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "0,197,153",
			gradientType : "linear",
			beginColor : "214,243,237",
			endColor : "214,243,237",
			angle : 0
		}
	},
	boundaryEventColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "64,219,186" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "165,237,221",
			gradientType : "linear",
			beginColor : "0,197,153",
			endColor : "0,197,153",
			angle : 0
		}
	},
	throwingEventColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "64,219,186" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "165,237,221",
			gradientType : "linear",
			beginColor : "0,197,153",
			endColor : "0,197,153",
			angle : 0
		}
	},
	catchEventColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "64,219,186" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "165,237,221",
			gradientType : "linear",
			beginColor : "0,197,153",
			endColor : "0,197,153",
			angle : 0
		}
	},
	userTaskColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "3,197,153" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "0,197,153",
			gradientType : "linear",
			beginColor : "0,197,153",
			endColor : "0,197,153",
			angle : 0
		},
        fontStyle : {
            color : "255,255,255"
        }
	},
	serviceTaskColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "3,197,153" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "255,255,255",
			gradientType : "linear",
			beginColor : "0,197,153",
			endColor : "0,197,153",
			angle : 0
		}
	},
	taskColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "3,197,153" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "255,255,255",
			gradientType : "linear",
			beginColor : "0,197,153",
			endColor : "0,197,153",
			angle : 0
		}
	},
	gatewayColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "64,219,186"
		},
		fillStyle : {
			type : "gradient",
			color : "64,219,186",
			gradientType : "linear",
			beginColor : "255,255,255",
			endColor : "255,255,255",
			angle : 0
		}
	},
	callingprocessColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "3,197,153"
		},
		fillStyle : {
			type : "gradient",
			color : "165,237,221",
			gradientType : "linear",
			beginColor : "0,197,153",
			endColor : "0,197,153",
			angle : 0
		}
	}
};