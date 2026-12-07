var vt, SliderV = 1, lastVtimeMapper = {};
$(function() {
	$("#chart_trend").height($(document).height() - 152);
	initNav();
	vt = $("input:checked").val();
	$(".awsui-radio").on("ifClicked", function() {
		var tt = $(this).val();
		if (tt != vt) {
			vt = tt;
			switchChart();
		}
	});
	$("#fresel td:not(.noborder)").click(function(){
		if ($(this).hasClass("evt-current")) {
			return;
		}

		$("#fresel .evt-current").removeClass("evt-current");
		$(this).addClass("evt-current");
		SliderV = getFreVal();
		initFreList();
	});
	initFreList();
	$("#sla_fre_list").change(function(){
		lastVtimeMapper[SliderV] = $(this).val();
		switchChart();
	});
});

function getFreVal() {
	return $("#fresel .evt-current").attr("data");
}

function initFreList(){
	var o ={
			url : "./jd",
			data : {
				sid : $("#sid").val(),
				cmd : 'CONSOLE_SLA_JSON_MVCRESOURCE',
				type : "FreList",
				params : getFreVal()
			}
	}
	
	var reqo = $.extend({
		success : function(r) {
			$("#sla_fre_list").html(r.data.ops);
			var hisVtime = lastVtimeMapper[SliderV];
			if (hisVtime != null) {
				$("#sla_fre_list").val(hisVtime);
				switchChart();
			}else{
				switchChart();
			}
		}
	},o);
	
	ajaxReq(reqo);
}

function switchChart(){
	var getOption = function(rd){
		var option = {
			    grid:{
			    	borderWidth : 0
			    },
			    tooltip : {
			        trigger : 'axis',
			        formatter: function (params,ticket,callback) {
			        	var v = params[0][2];
			        	if (v != "" && v != null) {
							v += "毫秒";
						}
			        	return params[0][1] + "<br/>" + params[0][0] + " : " + v;
			        }
			    },
			    legend : rd["legend"],
			    xAxis : [
			        {
			            type : 'value',
			        	splitLine:{show : false} ,
			            axisLine:{
			            	show : true,
			                lineStyle:{
						        color : '#BDBEBF',
				                type: 'solid'
				           }	
			            },
			            axisLabel : {
			            	textStyle:{color:"white"}
			            }
			        }
			    ],
			    yAxis : [
			        {
			        	type : 'category',
			        	splitLine:{show : false} ,
			            axisLine:{
			            	show : true,
			                lineStyle:{
						        color : '#BDBEBF',
				                type: 'solid'
				           }	
			            },
					    axisLabel : {
					    	show : false,
			            	textStyle:{color:"white"}
			            },
			            data : rd["yAxis"]
			        }
			    ],
			    series : rd["series"]
			};
		return option;
	}
	
	var vtime = $("#sla_fre_list").val();
	var sliderVar = getFreVal();
	var o ={
			url : "./jd",
			data : {
				sid : $("#sid").val(),
				cmd : 'CONSOLE_SLA_JSON_MVCRESOURCE',
				type : "Diagnosis",
				params : awsui.encode({
					fre : sliderVar,
					vtype : vt,
					vtime : vtime
				})
			}
	}
	
	var reqo = $.extend({
		success : function(r) {
			var option = getOption(r.data);
			initChart("chart_trend", option);
		}
	},o);
	ajaxReq(reqo);
} 

function initChart(id,option){
	var myChart = echarts.init(document.getElementById(id));
	myChart.setOption(option);
	myChart.on("click", function(param){
		var ser = option.series[param.seriesIndex];
		var metricId = ser.metricId;
		if (metricId != null) {
			loadAlarm(ser);
		}
	});
	return myChart;
}

function loadAlarm(ser){
	var o ={
			url : "./jd",
			data : {
				sid : $("#sid").val(),
				cmd : 'CONSOLE_SLA_JSON_MVCRESOURCE',
				type : "alarm_evt_" + ser.metricId + ":err"
			}
	}
	
	var reqo = $.extend({
		success : function(r) {
			$("#met_ct").html(" -> " + ser.name);
			$(".evt-tb-info").html(r.data);
		}
	},o);
	ajaxReq(reqo);
}