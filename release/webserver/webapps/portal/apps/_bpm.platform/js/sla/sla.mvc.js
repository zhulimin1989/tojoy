var cmds = [ "loginTime", "webCmd","dataCmd","aslpExecute","upfileCmd","downfileCmd" ];

// MVC吞吐量
var table_throughput_fun = function(that){
	if($(that).hasClass("bottom-color-2")){
		return;
	}
	$("#table-throughput-header td:not(.noborder)").addClass("font-style").removeClass("bottom-color-2");
	$(that).addClass("bottom-color-2").removeClass("font-style");
	initThroughput($(that).attr("id"));
}

// table-online-header
var table_online_fun = function(that){
	if($(that).hasClass("bottom-color-2")){
		return;
	}
	$("#table-online-header td").addClass("font-style").removeClass("bottom-color-2");
	$(that).addClass("bottom-color-2").removeClass("font-style");
	swithChartOnline($(that).attr("id"));
}

// mvc
var table_mvc_fun = function(that){
	if($(that).hasClass("bottom-color-2")){
		return;
	}
	$("#table-mvc-header td").addClass("font-style").removeClass("bottom-color-2");
	$(that).addClass("bottom-color-2").removeClass("font-style");
	swithChartMVC($(that).attr("id"));
}

var comm_fun = function(that){
	if ($(that).hasClass("bottom-color-2")) {
		return;
	}
	
	var type = $(that).attr("id");
	var id = type.substring(0, type.indexOf('_'));
	$("#table-"+id+"-header td:not(.noborder)").addClass("font-style").removeClass("bottom-color-2");
	$(that).addClass("bottom-color-2").removeClass("font-style");
	swithChartCmd(type, id);
}

$(function() {
	initNav();
	initSwithEvts();
	initCharts("_swith_m");
	initEvt();
});

function initSwithEvts(){
	// 告警事件
	initAlarmEvt();
	
	// MVC吞吐量
	$("#table-throughput-header td:not(.noborder)").click(function(){
		switchMe(this);
	});
	
	$("#table-online-header td").click(function(){
		switchMe(this);
	});
	
	$("#table-mvc-header td").click(function(){
		switchMe(this);
	});
	
	for (var i = 0; i < cmds.length; i++) {
		$("#table-" + cmds[i] + "-header td").click(function() {
			switchMe(this);
		});
	}
}

function switchMe(that){
	var nowId= $(that).attr("id");
	var wstr = nowId.substring(nowId.indexOf('_'));
	table_throughput_fun($("#throughput"+wstr)[0]);
	table_online_fun($("#online"+wstr)[0]);
	table_mvc_fun($("#mvc"+wstr)[0]);
	for (var i = 0; i < cmds.length; i++) {
		comm_fun($("#" + cmds[i] + wstr)[0]);
	}
}

function initCharts(type){
	initThroughput("throughput" + type);
	swithChartMVC("mvc" + type);
	swithChartOnline("online" + type);
	for (var i = 0; i < cmds.length; i++) {
		swithChartCmd(cmds[i] + type, cmds[i]);
	}
}

function initThroughput(type){
	var tUnit = new RegExp("_m$").test(type) ? "5分钟" : (new RegExp("_h$").test(type) ? "1小时" : "1天");
	var getOption = function(rd){
		var option = {
    		color : [ '#21DAB0' ],
		    tooltip : {
		        trigger : 'item',
		        formatter : function(a, b, c) {
				        return "<div class='tooltip-style'><div class='tooltip-title'>吞吐量</div>时间：" + a[1] + "<br/>次数：" + ftTimesTip(a[2], tUnit) + "</div>";
		        },
		        backgroundColor : "rgba(255,255,255,0.8)"
		    },
		    grid:{
		    	x : 60,
		    	y : 30,
		    	x2 : 0,
		    	y2 : 20,
		    	borderWidth : 0
		    },
            xAxis : [
                {
                    type : 'category',
                    splitLine:{show : false} ,
                    axisLine:{
		            	show : true,
		                lineStyle:{
					        color : '#BDBEBF',
			            	width: 2,
			                type: 'solid'
			           }	
		            },
		            axisLabel : {
		            	show : false,
		            	textStyle:{color:"white"}
		            },
		            data : rd["xAxis"]
                }
            ],
            yAxis : [
                {
                    type : 'value',
                    axisLine:{
		            	show : true,
		                lineStyle:{
					        color : '#BDBEBF',
			            	width: 2,
			                type: 'solid'
			           }	
		            },
		            axisLabel : {
		            	textStyle:{color:"white"}
		            },
		            splitLine:{show : false} 
                }
            ],
            series : [ {
	            name : 'MVC请求次数',
	            barCategoryGap : "36%",
				type : 'bar',
				data : rd["seria"][0]
	        }]
        };
	
		return option;
	};
	
	var o ={
			url : "./jd",
			data : {
				sid : $("#sid").val(),
				cmd : 'CONSOLE_SLA_JSON_MVCRESOURCE',
				type : type
			},
			dataType : "json"
	}
	var reqo = $.extend({
		success : function(r) {
			var rd = r.data;
			initChart("chart_throughput", getOption(rd));
		}
	},o);
	ajaxReq(reqo);
}

function swithChartOnline(type){
	var getOption = function(rd){
		var option = {
			color : [ "#ffe721", "#d574ff", "#2fefff", "#86f76e" ],
		    grid:{
		    	x : 60,
		    	y : 20,
		    	x2 : 0,
		    	y2 : 40,
		    	borderWidth : 0
		    },
		    tooltip : {
		        trigger : 'axis',
		        formatter : function(a, b, c) {
		        	var buf = "<div class='tooltip-style'><div class='tooltip-title'>数量</div>时间：" + (a[0][1]==null?"":a[0][1]) + "<br/>";
		        	for (var i = 0; i < a.length; i++) {
						buf += a[i][0] + "：" + a[i][2] + "<br/>";
					}
					return buf + "</div>";
		        },
		        backgroundColor : "rgba(255,255,255,0.8)"
		    },
		    legend: {
		        x: 'center', 
		        y: 'bottom', 
		       textStyle : {
					color : "white"
				},
				data: rd["legend"]
		    },
		    xAxis : [
		        {
		            type : 'category',
		            boundaryGap : false,
		            splitLine:{show : false} ,
		            axisLine:{
		            	show : true,
		                lineStyle:{
					        color : '#BDBEBF',
			            	width: 2,
			                type: 'solid'
			           }	
		            },
		            axisLabel : {
		            	show : false,
		            	textStyle:{color:"white"}
		            },
		            data : rd["xAxis"]
		        }
		    ],
		    yAxis : [
		        {
		            type : 'value',
		            splitLine : {
		               	show : true,
		               	length :30,
						lineStyle : {
							color : '#727d8e',
							width : 1,
							type : 'solid'
						}
					},
		            axisLine:{
		            	show : true,
		                lineStyle:{
					        color : '#BDBEBF',
			            	width: 2,
			                type: 'solid'
			           }	
		            },
		            axisLabel : {
		            	textStyle:{color:"white"}
		            }
		        }
		    ],
		    series : [
	              {
			            name : rd["legend"][0],
			            type : 'line',
			            data : rd["seria"][0]
			        }, {
			            name : rd["legend"][1],
			            type : 'line',
			            data : rd["seria"][1]
			        }
		    ]
		};
		return option;
	}          
	
	var o  ={
			url : "./jd",
			data : {
				sid : $("#sid").val(),
				cmd : 'CONSOLE_SLA_JSON_MVCRESOURCE',
				type : type 
			}
	}
	var reqo = $.extend({
		success : function(r) {
			initChart("chart_online", getOption(r.data));
		}
	},o);
	ajaxReq(reqo);
}

function swithChartCmd(type, id){
	var getOption = function(rd){
		var option = {
		    grid:{
		    	x : 60,
		    	y : 20,
		    	x2 : 0,
		    	y2 : 40,
		    	borderWidth : 0
		    },
		    legend: {
		        x: 'center', 
		        y: 'bottom', 
		       textStyle : {
					color : "white"
				},
		        data : ["最大值", "平均值", "最小值"]
		    },
		    tooltip : {
		        trigger : 'axis',
		        formatter : function(a, b, c) {
		        	var buf = "<div class='tooltip-style'><div class='tooltip-title'>请求耗时</div>时间：" + (a[0][1]==null?"":a[0][1]) + "<br/>";
		        	for (var i = 0; i < a.length; i++) {
		        		var v = a[i][2];
						if (v != null && v != "") {
							v += "毫秒";
						}
						buf += a[i][0] + "：" + v + "<br/>";
					}
					return buf + "</div>";
		        },
		        backgroundColor : "rgba(255,255,255,0.8)"
		    },
		    xAxis : [
		        {
		            type : 'category',
		            boundaryGap : false,
		            splitLine:{show : false} ,
		            axisLine:{
		            	show : true,
		                lineStyle:{
					        color : '#BDBEBF',
			            	width: 2,
			                type: 'solid'
			           }	
		            },
		            axisLabel : {
		            	show : false,
		            	textStyle:{color:"white"}
		            },
		            data : rd["xAxis"]
		        }
		    ],
		    yAxis : [
		        {
		            type : 'value',
		            splitLine : {
		               	show : true,
		               	length :30,
						lineStyle : {
							color : '#727d8e',
							width : 1,
							type : 'solid'
						}
					},
		            axisLine:{
		            	show : true,
		                lineStyle:{
					        color : '#BDBEBF',
			            	width: 2,
			                type: 'solid'
			           }	
		            },
				    axisLabel : {
		            	textStyle:{color:"white"}
		            },
		        }
		    ],
		    series : [
		              {
				            name : "最大值",
				            type : 'line',
				            data : rd["seria"][0]
				        }, {
				        	name : "平均值",
				            type : 'line',
				            data : rd["seria"][1]
				        },
			        {
				        name : "最小值",
			            type : 'line',
			            data : rd["seria"][2]
			        }
			    ]
		};
		return option;
	}
	
	var o ={
			url : "./jd",
			data : {
				sid : $("#sid").val(),
				cmd : 'CONSOLE_SLA_JSON_MVCRESOURCE',
				type : type
			}
	}
	
	var reqo = $.extend({
		success : function(r) {
			var option = getOption(r.data);
			initChart("chart_" + id, option);
		}
	},o);
	ajaxReq(reqo);
} 

function swithChartMVC(type, interval){
	var getOption = function(rd){
		var option = {
		    grid:{
		    	x : 60,
		    	y : 20,
		    	x2 : 0,
		    	y2 : 40,
		    	borderWidth : 0
		    },
		    legend: {
		        x: 'center', 
		        y: 'bottom', 
		       textStyle : {
					color : "white"
				},
		        data: rd["legend"]
		    },
		    tooltip : {
		        trigger : 'axis',
		        formatter : function(a, b, c) {
		        	var buf = "<div class='tooltip-style'><div class='tooltip-title'>请求耗时</div>时间：" + (a[0][1]==null?"":a[0][1]) + "<br/>";
		        	for (var i = 0; i < a.length; i++) {
		        		var v = a[i][2];
						if (v != null && v != "") {
							v += "毫秒";
						}
						buf += a[i][0] + "：" + v + "<br/>";
					}
					return buf + "</div>";
		        },
		        backgroundColor : "rgba(255,255,255,0.8)"
		    },
		    xAxis : [
		        {
		            type : 'category',
		            boundaryGap : false,
		            splitLine:{show : false} ,
		            axisLine:{
		            	show : true,
		                lineStyle:{
					        color : '#BDBEBF',
			            	width: 2,
			                type: 'solid'
			           }	
		            },
		            axisLabel : {
		            	show : false,
		            	textStyle:{color:"white"}
		            },
		            data : rd["xAxis"]
		        }
		    ],
		    yAxis : [
		        {
		            type : 'value',
		            splitLine : {
		               	show : true,
		               	length :30,
						lineStyle : {
							color : '#727d8e',
							width : 1,
							type : 'solid'
						}
					},
		            axisLine:{
		            	show : true,
		                lineStyle:{
					        color : '#BDBEBF',
			            	width: 2,
			                type: 'solid'
			           }	
		            },
				    axisLabel : {
		            	textStyle:{color:"white"}
		            },
		        }
		    ],
		    series : [
		              {
				            name : rd["legend"][0],
				            type : 'line',
				            data : rd["seria"][0]
				        }, {
				        	name : rd["legend"][1],
				            type : 'line',
				            data : rd["seria"][1]
				        },
			        {
			        	name : rd["legend"][2],
			            type : 'line',
			            data : rd["seria"][2]
			        }, {
			        	name : rd["legend"][3],
			            type : 'line',
			            data : rd["seria"][3]
			        }, {
			        	name : rd["legend"][4],
			            type : 'line',
			            data : rd["seria"][4]
			        }, {
			        	name : rd["legend"][5],
			            type : 'line',
			            data : rd["seria"][5]
			        }
			    ]
		};
		return option;
	}
	
	var o ={
			url : "./jd",
			data : {
				sid : $("#sid").val(),
				cmd : 'CONSOLE_SLA_JSON_MVCRESOURCE',
				type : type
			}
	}
	
	var reqo = $.extend({
		success : function(r) {
			var option = getOption(r.data);
			initChart("chart_mvc", option);
		}
	},o);
	ajaxReq(reqo);
} 

function getLast(o){
	return o.pop();
} 

function initChart(id,option){
	var myChart = echarts.init(document.getElementById(id));
	option.tooltip.showDelay = 0;
	myChart.setOption(option);
	charts2Connect[id] = myChart;
	setConnect(charts2Connect, [ "chart_upfileCmd", "chart_downfileCmd" ], id);
	setConnect(charts2Connect, [ "chart_webCmd", "chart_loginTime", "chart_aslpExecute", "chart_dataCmd", "chart_mvc" ], id);
	return myChart;
}

function doSetInterval(f, timeInterval){
	return setInterval(f, timeInterval);
}
