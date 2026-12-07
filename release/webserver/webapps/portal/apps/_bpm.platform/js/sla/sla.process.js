var chartTypes = [ "ProcessEngine.createProcess", "ProcessEngine.startProcess", "ProcessEngine.createTask", "ProcessEngine.listener", "ProcessEngine.listenerFailing", "ProcessEngine.humanPerformer"];
$(function() {
	initNav();
	initSwitchEvts();
	initCharts();
	initEvt();
});

function initSwitchEvts(){
	initAlarmEvt();
	
	var clickAction = function(that){
		if ($(that).hasClass("chart-current")) {
			return;
		}
		
		var type = $(that).attr("slaMetric") + "_swith_"	+ $(that).attr("slaDimension");
		var id =  $(that).attr("slaMetric");
		$("#table-"+jqEscapDot(id)+"-header td:not(.noborder)").addClass("font-style").removeClass("chart-current");
		$(that).addClass("chart-current").removeClass("font-style");
		switchChart(type, id);
	}
	for (var i = 0; i < chartTypes.length; i++) {
		$("#table-" + jqEscapDot(chartTypes[i]) + "-header td").click(function() {
				$("td[slaDimension='" + $(this).attr("slaDimension") + "']").each(function(index,e){
					clickAction(e);
				});
		});
	}
}

function initCharts(){
	for (var i = 0; i < chartTypes.length; i++) {
		switchChart(chartTypes[i] + "_swith_m", chartTypes[i]);
	}
}

function switchChart(type, id){
	var getOption = function(rd){
		var tUnit = new RegExp("_m$").test(type) ? "5分钟" : (new RegExp("_h$").test(type) ? "1小时" : "1天");
		var times = type.indexOf("listenerFailing") != -1;
		var lgdata = times ? [ "合计值" ] : [ "最大值", "平均值", "最小值" ];
		var sr = times ? [ {
			name : "合计值",
			type : 'line',
			data : rd["seria"][0]
		} ] : [ {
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
		} ];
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
		        data : lgdata
		    },
		    tooltip : {
		        trigger : 'axis',
		        formatter : function(a, b, c) {
		        	var dbf = type.indexOf("listenerFailing") != -1;
		        	var buf = "<div class='tooltip-style'><div class='tooltip-title'>" + (dbf ? "发生次数" : "耗时") + "</div>时间：" + (a[0][1]==null?"":a[0][1]) + "<br/>";
		        	for (var i = 0; i < a.length; i++) {
		        		var v = a[i][2];
						if (v != null && v != "" && v !== 0) {
							if (times) {
								v = ftTimesTip(v, tUnit);
							} else {
								v += "毫秒";
							}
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
		    series : sr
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

function initChart(id,option){
	var myChart = echarts.init(document.getElementById(id));
	option.tooltip.showDelay = 0;
	myChart.setOption(option);
	//charts2Connect[id] = myChart;
	//setConnect(charts2Connect, [ "chart_container_error", "chart_container_warn" ]);
	return myChart;
}