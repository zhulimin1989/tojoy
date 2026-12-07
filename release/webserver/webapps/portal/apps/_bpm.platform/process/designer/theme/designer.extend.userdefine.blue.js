
//default color
//开始节点
var startEventLineColor = "126,182,255";
var startEventFillStyleBeginColor = "245,250,255";
var startEventFillStyleBndColor = "232,242,255";
var startEventContentColor = "232,242,255";

//边界事件
// var boundaryEventLineColor = "47,79,0";
// var boundaryEventFillStyleBeginColor = "170,255,43";
// var boundaryEventFillStyleBndColor = "146,242,0";
// var boundaryEventContentColor = "230,255,191";
var boundaryEventLineColor = "126,182,255";
var boundaryEventFillStyleBeginColor = "42,97,236";
var boundaryEventFillStyleBndColor = "42,97,236";
var boundaryEventContentColor = "148,178,255";

//捕获中间事件
var intermediateCatchEventLineColor = "126,182,255";
var intermediateCatchEventFillStyleBeginColor = "42,97,236";
var intermediateCatchEventFillStyleBndColor = "42,97,236";
var intermediateCatchEventContentColor =  "148,178,255";

//抛出中间事件
var intermediateThrowingEventLineColor = "126,182,255";
var intermediateThrowingEventFillStyleBeginColor = "42,97,236";
var intermediateThrowingEventFillStyleBndColor = "42,97,236";
var intermediateThrowingEventContentColor = "148,178,255";

//人工任务
var userTaskLineColor = "48,110,255";
var userTaskFillStyleBeginColor = "48,110,255";
var userTaskFillStyleBndColor = "48,110,255";
var userTaskContentColor = "";

//服务任务
var servicesTaskLineColor = "48,110,255";
var servicesTaskFillStyleBeginColor = "48,110,255";
var servicesTaskFillStyleBndColor = "48,110,255";
var servicesTaskContentColor = "255,255,255";

//任务类型
var taskLineColor = servicesTaskLineColor;
var taskFillStyleBeginColor = servicesTaskFillStyleBeginColor;
var taskFillStyleBndColor = servicesTaskFillStyleBndColor;
var taskContentColor = servicesTaskContentColor;

//网关
var gatewayLineColor = "126,182,255";
var gatewayFillStyleBeginColor = "255,255,255";
var gatewayFillStyleBndColor = "255,255,255";
var gatewayContentColor = "126,182,255";

//结束事件
var endEventLineColor = "186,216,255";
var endEventFillStyleBeginColor = "218,234,255";
var endEventFillStyleBndColor = "218,234,255";
var endEventContentColor = "40,127,244";

//子流程
var callActivityCallingProcessLineColor = "42,97,236";
var callActivityCallingProcessBeginColor = "42,97,236";
var callActivityCallingProcessBndColor = "42,97,236";
var callActivityCallingProcessContentColor = "148,178,255";

/** 该js中存放扩展设计器功能的相关方法*/

var ExtColor = {
	//开始节点的颜色
	startEventColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "137,188,255" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "232,242,255",
			gradientType : "linear",
			beginColor : "245,250,255",
			endColor : "232,242,255",
			angle : 0
		}
	},
	endEventColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "186,216,255" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "40,127,244",
			gradientType : "linear",
			beginColor : "218,234,255",
			endColor : "218,234,255",
			angle : 0
		}
	},
	boundaryEventColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "126,182,255" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "148,178,255",
			gradientType : "linear",
			beginColor : "42,97,236",
			endColor : "42,97,236",
			angle : 0
		}
	},
	throwingEventColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "126,182,255" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "148,178,255",
			gradientType : "linear",
			beginColor : "42,97,236",
			endColor : "42,97,236",
			angle : 0
		}
	},
	catchEventColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "126,182,255" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "148,178,255",
			gradientType : "linear",
			beginColor : "42,97,236",
			endColor : "42,97,236",
			angle : 0
		}
	},
	userTaskColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "48,110,255" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "48,110,255",
			gradientType : "linear",
			beginColor : "48,110,255",
			endColor : "48,110,255",
			angle : 0
		},
        fontStyle : {
            color : "255,255,255"
        }
	},
	serviceTaskColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "48,110,255" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "255,255,255",
			gradientType : "linear",
			beginColor : "48,110,255",
			endColor : "48,110,255",
			angle : 0
		}
	},
	taskColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "48,110,255" //255,255,255
		},
		fillStyle : {
			type : "gradient",
			color : "255,255,255",
			gradientType : "linear",
			beginColor : "48,110,255",
			endColor : "48,110,255",
			angle : 0
		}
	},
	gatewayColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "126,182,255"
		},
		fillStyle : {
			type : "gradient",
			color : "126,182,255",
			gradientType : "linear",
			beginColor : "255,255,255",
			endColor : "255,255,255",
			angle : 0
		}
	},
	callingprocessColor : {
		lineStyle : {
			lineStyle : "solid",
			lineColor : "42,97,236"
		},
		fillStyle : {
			type : "gradient",
			color : "148,178,255",
			gradientType : "linear",
			beginColor : "42,97,236",
			endColor : "42,97,236",
			angle : 0
		}
	}
};