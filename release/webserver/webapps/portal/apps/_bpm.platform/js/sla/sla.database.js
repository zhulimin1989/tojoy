var NAV_NOW = "LocalDatabase";
var metrics = [ "execute", "failing", "activeSize", "idleSize", "poolSize", "selectCount" ];
var tipTitle = {
	db_execute : [ "请求耗时", "毫秒" ],
	db_failing : [ "数据库级错误", "次" ],
	db_activeSize : [ "活动连接", "个" ],
	db_idleSize : [ "空闲连接", "个" ],
	db_poolSize : [ "总连接数", "个" ],
	db_selectCount : [ "查询返回条数", "个" ]
};
$(function() {
	initNav();
	reqDbInfo(false);
	initSwithEvts();
	$('#bt_refresh').click(function(){
		reqDbInfo(true);
	});
	initEvt();
});

var cols = [ "green", "#E9621E", "#1D9890" ];
var colsNodes = {};
function reqDbInfo(sync){
    var type = $("#info-list-header .bottom-color-2").attr("typeId");
	$("#tab_metrics").empty();
	var head = "<tr><td width='45px' align='left'>序号</td><td  width='100%' class=\"evt-col-info\" align='left'>线程</td> <td align='left' width='75px' nowrap>标记(秒)</td></tr>";
	$("#tab_metrics").append(head);
	if (sync) {
		$.simpleAlert("请求数据...", "info", "no");		
	}
	
	setTimeout(function(){
		$.each(cluster_nodes, function(i, v) {
			var o = {
				    url : "./jd",
				    method : "POST",
				    async : !sync,
				    timeout : 6000,
				    data : {
				    	BPMInstanceName : v,
				    	sid : $("#sid").val(),
				    	type : type,
						cmd : 'CONSOLE_SLA_JSON_MVCRESOURCE'
				    },
				    ok : function(r) {
				    	var myc = colsNodes[v];
				    	if (myc == null) {
							myc = cols.shift();
							colsNodes[v] = myc;
						}
				    	var str = r.data.replace(new RegExp("<tr><td><font>", "gm"),"<tr><td><font color='" + myc + "'>");
				    	$("#tab_metrics").append(str);
				    }
				};
				ajaxReq(o);
		});
		if (sync) {
			$.simpleAlert("close");		
		}
	},100);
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
    		reqDbInfo(true);
    	});
	var comm_fun = function(that,id){
		if ($(that).hasClass("bottom-color-2")) {
			return;
		}
		$("#table-"+id+"-header td:not(.noborder)").addClass("font-style").removeClass("bottom-color-2");
		$(that).addClass("bottom-color-2").removeClass("font-style");
		swithChart($(that).attr("id"), id);
	}
	for (var i = 0; i < metrics.length; i++) {
		$("#table-db_" + metrics[i] + "-header td").click(function() {
			var id = $(this).attr("id");
			comm_fun(this, id.substring(0, id.indexOf('_', 3)));
			for (var i = 0; i < metrics.length; i++) {
				if (id.indexOf(metrics[i]) == -1) {
					var nowId = id;
					var ind = "db_" + metrics[i] + nowId.substring(nowId.indexOf('_', 3));
					comm_fun(document.getElementById(ind), "db_" + metrics[i]);
				}
			}
		});
		swithChart("db_" + metrics[i] + "_swith_m", "db_" + metrics[i]);
	}
}

function swithChart(type, id){
	var yAxisObj = {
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
        };
	if (id.indexOf("execute") != -1) {
	}
	var getOption = function(rd){
		var times = type.indexOf('failing') != -1;
		var tUnit = new RegExp("_m$").test(type) ? "5分钟" : (new RegExp("_h$").test(type) ? "1小时" : "1天");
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
		        	var buf = "<div class='tooltip-style'><div class='tooltip-title'>" + tipTitle[id][0] + "</div>时间：" + (a[0][1]==null?"":a[0][1]) + "<br/>";
		        	for (var i = 0; i < a.length; i++) {
		        		var v = a[i][2];
						if (v == null || v == "") {
							v = 0;
						}

						var tt = v + tipTitle[id][1];
						if (times) {
							tt = ftTimesTip(v, tUnit);
						}
						buf += a[i][0] + "：" + tt + "<br/>";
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
		             yAxisObj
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
	charts2Connect[id] = myChart;
	setConnect(charts2Connect, [ "chart_db_failing", "chart_db_execute" ]);
	setConnect(charts2Connect, [ "chart_db_poolSize", "chart_db_activeSize", "chart_db_idleSize" , "chart_db_selectCount" ]);
	return myChart;
}