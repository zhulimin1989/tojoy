var vt;
$(function() {
	$("#chart_trend").height($(document).height() - 124);
	initNav();
	$("#metricsDlg").click(openMetricDlg);
	switchChart();
	vt = $("input:checked").val();
	$(".awsui-radio").on("ifClicked", function() {
		var tt = $(this).val();
		if (tt != vt) {
			vt = tt;
			switchChart();
		}
	});
	
	$("#fresel td").click(function(){
		if ($(this).hasClass("evt-current")) {
			return;
		}

		$("#fresel .evt-current").removeClass("evt-current");
		$(this).addClass("evt-current");
		switchChart();
	});
	$("#sunit").change(doSelectUnit);
});

function doSelectUnit(){
	var v = $("#sunit").val();
	if (v == 1) {
		$("#sp1").show();	
		$("#sp2").hide();	
		$("#rd1").check("option", "checked", true);
	}else{
		$("#sp1").hide();	
		$("#sp2").show();	
		$("#rd4").check("option", "checked", true);
	}
}

function getFreVal() {
	return $("#fresel .evt-current").attr("data");
}

function switchChart(){
	var getOption = function(rd){
		var option = {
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
		        	var buf = [];
		        	buf.push(a[0][1]);
		        	for (var i = 0, l = a.length; i < l; i++) {
		        		var v = a[i][2];
		        		if (v == null || v == "") {
						}else{
					  		var unit = metricJson[a[i][0]];
			        		if (unit == 'g') {
								v += 'G';
							} else if (unit == '%') {
								v = v + '%';
							} else if (unit == 'size') {
								v = v + '个';
							} else if (unit == 'times') {
								var sv = getFreVal();
								v = ftTimesTip(v, sv == 1 ? "5分钟" : (sv == 2 ? "1小时" : "1天"));
							} else if (unit == 'ms') {
								v = v + '毫秒';
							}
						}
		        		buf.push(a[i][0] + " : " + v);
		        	}
		        	return buf.join("<br/>");
		        }
		    },
		    dataZoom : {
		        show : true,
		        realtime: true,
		        start : 50,
		        end : 100
		    },
			//		    legend : {
			//		        x: 'center', 
			//		       textStyle : {
			//					color : "white"
			//				},
			//		    	data : rd["legend"]
			//		    },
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
		    series : rd["series"]
		};
		return option;
	}
	
	var o ={
			url : "./jd",
			data : {
				sid : $("#sid").val(),
				cmd : 'CONSOLE_SLA_JSON_MVCRESOURCE',
				type : "trend",
				params : awsui.encode({
					fre : getFreVal(),
					vtype : vt,
					metrics : metricOnlySelect
				})
			}
	}
	
	var reqo = $.extend({
		success : function(r) {
			var option = getOption(r.data);
			var ooo = option.series;
			if (ooo != null && ooo.length > 0) {
				ooo[0].itemStyle = {
					normal : {
						label : {
							show : true
						}
					}
				};
			}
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
			// loadAlarm(ser);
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
			var ht = "<span class=\"title-subme\">告警日志</span><font size=\"1\"> » " + ser.name + "</font><br><span class=\"font-style title-sub\"></span>";
			$("#leftct").html(ht);
			$(".evt-tb-info").html(r.data);
		}
	},o);
	ajaxReq(reqo);
}

var metricSelect = "", metricOnlySelect = "";
function openMetricDlg(){
	FrmDialog.open({
		title : "选择指标",
		width : 430,
		height : 490,
		url : "./w",
		data : {
			sid : $("#sid").val(),
			check : metricSelect,
			cmd : 'CONSOLE_SLA_METRIC_LIST',
			use : "ALL" + "_" + $("#sunit").val()
		},
		buttons : [{
			text : '确定',
			cls : "blue",
			handler : function() {
				var nodes = FrmDialog.win().treeObject.getCheckedNodes();
				metricSelect = getCheckedMetricTree(nodes);
				var nowselect = getCheckedMetric(nodes);
				FrmDialog.close();
				if (nowselect != metricOnlySelect) {
					metricOnlySelect = nowselect;
					switchChart();
				}
			}
		}, {
			text : '关闭',
			handler : function() {
				FrmDialog.close();
			}
		}]
	});
}

function getCheckedMetric(nodes){
	var result = [];
	//获取节点名称/可以拿数据源中已有的任何数据
	for(var i = 0;i < nodes.length; i++){
		if (nodes[i].resourceName != true) {
			result.push(nodes[i].mid);
		}
	}
	//去掉重复项
	var data = [];
	var obj = {};
	for(var i = 0; i < result.length; i++){
		obj[result[i]] = result[i];
	}
	for(key in obj){
		if(obj.hasOwnProperty(key)){
			data.push(key);
		}
	}
	return data.join(",");
}

function getCheckedMetricTree(nodes){
	var result = [];
	//获取节点名称/可以拿数据源中已有的任何数据
	for(var i = 0;i < nodes.length; i++){
		result.push(nodes[i].mid);
	}
	//去掉重复项
	var data = [];
	var obj = {};
	for(var i = 0; i < result.length; i++){
		obj[result[i]] = result[i];
	}
	for(key in obj){
		if(obj.hasOwnProperty(key)){
			data.push(key);
		}
	}
	return data.join(",");
}