$(function() {
	initNav();
	initSwithEvts();
	initCharts();
	reqThreadInfo(false);
	initEvt();
	initLoading();
});

function initLoading(){
	var simpleAlert = $("#loading");
	var top = ($(window).height() - simpleAlert.height()) / 2 + $(window).scrollTop();
	var left = ($(window).width() - simpleAlert.outerWidth()) / 2 + $(window).scrollLeft();
	simpleAlert.css("top", top + "px");
	simpleAlert.css("left", left + "px");
}

function showLoading() {
	var simpleAlert = $("#loading");
	simpleAlert.show();
}

function hideLoading() {
	var simpleAlert = $("#loading");
	simpleAlert.hide();
}

var cols = [ "green", "#E9621E", "#1D9890" ];
var colsNodes = {};
function reqThreadInfo(sync){
	var type = $("#info-list-header .bottom-color-2").attr("typeId");
	$("#info-list").empty();
	
	if (type.indexOf("thread") == -1) {
		$("#info-list").append("<tr class='table-header'><td width='45px' align='left'>序号</td><td class='evt-col-info' style='width:210px!important;'>命令</td><td width='22%' class='orderTitle' onclick='orderByCPU();return false;'>CPU占用率(%)</td><td width='22%' class='orderTitle' onclick='orderByMem();return false;'>内存占用率(%)</td><td width='22%'>CPU总量(秒)</td><td width='22%'>进程ID</td></tr>");	
	}else if(type.indexOf("thread-topN") != -1){
		$("#info-list").append("<tr><td width='45px' align='left'>序号</td> <td  class=\"evt-col-info\" align='left' width='100%'>信息</td> <td align='left' width='75px'>标记" + (all ? "" : "(秒)") +"</td></tr>");
	}else{
		var all = type.indexOf("threadAll") != -1;
		$("#info-list").append("<tr><td width='45px' align='left'>序号</td> <td  class=\"evt-col-info\" align='left' width='100%'>线程</td> <td align='left' width='75px'>标记" + (all ? "" : "(秒)") +"</td><td align='left'  width='75px'>状态</td></tr>");		
	}
	
	showLoading();
	$.each(cluster_nodes, function(i, v) {
		var o = {
			    url : "./jd",
			    method : "POST",
			    timeout : 6000,
			    data : {
			    	type : type,
			    	BPMInstanceName : v,
			    	sid : $("#sid").val(),
					cmd : 'CONSOLE_SLA_JSON_MVCRESOURCE'
			    },
			    ok : function(r) {
			    	if (i == 0) {
						hideLoading();
					}
			    	var myc = colsNodes[v];
			    	if (myc == null) {
						myc = cols.shift();
						colsNodes[v] = myc;
					}
			    	var str = r.data.list.replace(new RegExp("<tr><td><font>", "gm"),"<tr><td><font color='" + myc + "'>");
			    	$("#info-list").append(str);
			    }
			};
			ajaxReq(o);
	});
}

function initSwithEvts(){
	initAlarmEvt();
	$("#info-list-header td[typeId],#info-list-header button").click(function(evt){
		if($(this).hasClass("bottom-color-2")){
			return;
		}
		if($(this).attr("type")!='button'){
			$("#info-list-header td[typeId]").addClass("font-style").removeClass("bottom-color-2");
			$(this).addClass("bottom-color-2").removeClass("font-style");
		}
		reqThreadInfo(true);
	});
	
	var table_cpu_fun = function(that){
		if($(that).hasClass("bottom-color-2")){
			return;
		}
		$("#table-cpu-header td").addClass("font-style").removeClass("bottom-color-2");
		$(that).addClass("bottom-color-2").removeClass("font-style");
		swithChartCPU($(that).attr("id"));
	}
	var table_mem_fun = function(that){
		if($(that).hasClass("bottom-color-2")){
			return;
		}
		$("#table-mem-header td").addClass("font-style").removeClass("bottom-color-2");
		$(that).addClass("bottom-color-2").removeClass("font-style");
		swithChartMEM($(that).attr("id"));
	}
	var table_request_fun = function(that){
		if($(that).hasClass("bottom-color-2")){
			return;
		}
		$("#table-request-header td").addClass("font-style").removeClass("bottom-color-2");
		$(that).addClass("bottom-color-2").removeClass("font-style");
		swithChartRequest($(that).attr("id"));
	}
	$("#table-cpu-header td").click(function(){
		table_cpu_fun(this);
		var id = $(this).attr("id");
		table_mem_fun(document.getElementById("mem_"+id.substring(4)));
		table_request_fun(document.getElementById("request_"+id.substring(4)));
	});
	$("#table-mem-header td").click(function(){
		table_mem_fun(this);
		var id = $(this).attr("id");
		table_cpu_fun(document.getElementById("cpu_"+id.substring(4)));
		table_request_fun(document.getElementById("request_"+id.substring(4)));
	});
	$("#table-request-header td").click(function(){
		table_request_fun(this);
		var id = $(this).attr("id");
		table_cpu_fun(document.getElementById("cpu_"+id.substring(8)));
		table_mem_fun(document.getElementById("mem_"+id.substring(8)));
	});
}

function initCharts(){
	swithChartCPU("cpu_swith_m");
	swithChartMEM("mem_swith_m");
	swithChartRequest("request_swith_m");
}
function swithChartRequest(type) {
	var getOption = function(rd){
		var lgdata = [ "最大值", "平均值", "最小值" ];
		var option = {
			color : [ "#ffe721", "#d574ff", "#2fefff"],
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
					var buf = "<div class='tooltip-style'><div class='tooltip-title'>并发请求数</div>时间：" + (a[0][1]==null ? "" : a[0][1]) + "<br/>";
					for (var i = 0; i < a.length; i++) {
						var v = a[i][2];
						if (v != null || v != "") {
							v += "个";
						}
						buf += a[i][0] + "：" + v + "<br/>";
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
				data: lgdata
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
					name : "最大值",
					type : 'line',
					data : rd["seria"][0]
				}, {
					name : "平均值",
					type : 'line',
					data : rd["seria"][1]
				}, {
					name : "最小值",
					type : 'line',
					data : rd["seria"][2]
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
			initChart("chart_request", getOption(r.data));
		}
	},o);
	ajaxReq(reqo);
}
function swithChartMEM(type){
	var getOption = function(rd){
		var option = {
			color : [ "#ffe721", "#d574ff", "#2fefff"],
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
		        	var buf = "<div class='tooltip-style'><div class='tooltip-title'>内存使用</div>时间：" + (a[0][1]==null ? "" : a[0][1]) + "<br/>";
		        	for (var i = 0; i < a.length; i++) {
		        		var v = a[i][2];
						if (v != null && v != "") {
							v += "G";
						}
						buf += a[i][0] + "：" + v + "<br/>";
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
		        data: [ '总物理内存', '剩余可用物理内存' , 'JVM总内存']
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
			            name : '总物理内存',
			            type : 'line',
			            data : rd["seria"][0]
			        }, {
			            name : '剩余可用物理内存',
			            type : 'line',
			            data : rd["seria"][1]
			        },
		        {
		            name : 'JVM总内存',
		            type : 'line',
		            data : rd["seria"][2]
		        }
//		        , {
//		            name : 'JVM剩余可用内存',
//		            type : 'line',
//		            data : rd["seria"][3]
//		        }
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
			initChart("chart_mem", getOption(r.data));
		}
	},o);
	ajaxReq(reqo);
}

function swithChartCPU(type, interval){
	var getOption = function(rd){
		var option = {
		    grid:{
		    	x : 60,
		    	y : 20,
		    	x2 : 0,
		    	y2 : 20,
		    	borderWidth : 0
		    },
		    tooltip : {
		        trigger : 'axis',
		        formatter : function(a) {
		        	var time = a[0][1];
		        	var v=a[0][2];
		        	if (v != null && v != "") {
						v += "%";
					}
		        	return "<div class='tooltip-style'><div class='tooltip-title'>CPU使用</div>时间：" + (time == null ? "" : time) + "<br/>使用率：" + v + "</div>";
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
					max : 100,
					min : 0,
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
		    series : [{
				name : "CPU使用率",
				type : "line",
				smooth : true,
				symbol : 'none',
				itemStyle : {
					"normal" : {
						"areaStyle" : {
							"color" : "#389dff",
							"type" : "default"
						},
						"lineStyle" : {
							"color" : "#389dff"
						}
					}
				},
				data : rd["seria"]
			}]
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
			initChart("chart_cpu", option);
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
	setConnect(charts2Connect, [ "chart_cpu", "chart_mem", "chart_request" ]);
	return myChart;
}

function doSetInterval(f, timeInterval){
	return setInterval(f, timeInterval);
}

function orderByCPU(){
	var o = {
		    url : "./jd",
		    method : "POST",
		    data : {
		    	type : "process-info",
		    	sid : $("#sid").val(),
				cmd : 'CONSOLE_SLA_JSON_MVCRESOURCE'
		    },
		    ok : function(r) {
		    	$("#info-list").html(r.data);
		    }
		};
		ajaxReq(o);
}

function orderByMem(){
	var o = {
		    url : "./jd",
		    method : "POST",
		    data : {
		    	type : "process-info-mem",
		    	sid : $("#sid").val(),
				cmd : 'CONSOLE_SLA_JSON_MVCRESOURCE'
		    },
		    ok : function(r) {
		    	$("#info-list").html(r.data);
		    }
		};
		ajaxReq(o);
}