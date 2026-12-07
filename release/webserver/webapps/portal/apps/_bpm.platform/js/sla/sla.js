$(function() {
	initNav();
	initSwithEvts();
	initCharts();
	initEvt();
});

function initSwithEvts(){
	initAlarmEvt();
	var cpu_min_fun = function(){
		if($(this).hasClass("evt-tb1-sel")){
			return;
		}
		$("#cpu_swith_min").addClass("evt-tb1-sel").removeClass("font-style");
		$("#cpu_swith_sec").addClass("font-style").removeClass("evt-tb1-sel");
		swithChartCPU("cpu_one_min", 60);
	} 
	var cpu_sec_fun = function(){
		if($(this).hasClass("evt-tb1-sel")){
			return;
		}
		$("#cpu_swith_min").addClass("font-style").removeClass("evt-tb1-sel");
		$("#cpu_swith_sec").addClass("evt-tb1-sel").removeClass("font-style");
		swithChartCPU("cpu_five_sec", 5);
	}
	var mem_min_fun = function(){
		if($(this).hasClass("evt-tb1-sel")){
			return;
		}
		$("#mem_swith_min").addClass("evt-tb1-sel").removeClass("font-style");
		$("#mem_swith_sec").addClass("font-style").removeClass("evt-tb1-sel");
		swithChartMEM("jvm_one_min", 60);
	}
	var mem_sec_fun = function(){
		if($(this).hasClass("evt-tb1-sel")){
			return;
		}
		$("#mem_swith_min").addClass("font-style").removeClass("evt-tb1-sel");
		$("#mem_swith_sec").addClass("evt-tb1-sel").removeClass("font-style");
		swithChartMEM("jvm_five_sec", 5);
	}
	$("#cpu_swith_min,#mem_swith_min").click(function(){
		cpu_min_fun();
		mem_min_fun();
	});
	$("#cpu_swith_sec,#mem_swith_sec").click(function(){
		cpu_sec_fun();
		mem_sec_fun();
	});
}

function initCharts(){
	initOnlineUsers();
	initReqtime();
	initThroughputMin();
	initThroughputSec();
	swithChartCPU("cpu_one_min", 60);
	swithChartMEM("jvm_one_min", 60);
}

function initThroughputMin(){
	var getOption = function(rd){
		var option = {
    		color : [ '#21DAB0' ],
		    tooltip : {
		        trigger : 'item',
		        formatter : function(a, b, c) {
				        return "<div class='tooltip-style'><div class='tooltip-title'>吞吐量</div>" + (typeof a[1] == "string" ? "前：12分钟" : "前：" + a[1] + "分钟") +"<br/>次数：" + ftTimesTip(a[2], "1分钟") + "</div>";
		        },
		        backgroundColor : "rgba(255,255,255,0.8)"
		    },
   		 	title : {
		        text: '每分钟',
		        x : "center",
		        y : 0,
		     	textStyle : {
		     		color:'white',
		     		fontSize : 13,
		     		fontWeight: 'normal'
				}
		    },
		    grid:{
		    	x : 40,
		    	y : 30,
		    	x2 : 20,
		    	y2 : 40,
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
		            	textStyle:{color:"white"}
		            },
		            data : (function (){
		            	var xtit = [];
		                for (var i = 12; i > 0; i--) {
					        	xtit.push(i == 12 ? "前" + i + "分钟" : (i == 0 ? "当前" : i));
		            	}
		                return xtit;
		            })()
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
				data : rd
	        }]
        };
	
		return option;
	};
	
	var o ={
			url : "./jd",
			data : {
				sid : $("#sid").val(),
				cmd : 'CONSOLE_SLA_JSON_MVCRESOURCE',
				type : 'mvc_one_min'
			},
			dataType : "json"
	}
	var reqo = $.extend({
		success : function(r) {
			var rd = r.data;
			var instance = initChart("chart_throughput_min", getOption(rd));
			setInterval(function (){
				var tmpo = $.extend({
					success : function(r) {
						var n = getLast(r.data);
					    instance.addData([[ 0, n , false, false ]]);
					}
				},o);
				ajaxReq(tmpo);
			}, 1000*60);
		}
	},o);
	ajaxReq(reqo);
}

function initThroughputSec(){
	var getOption = function(rd){
	    var option = {
	    		color : [ '#65D5BE' ],
	    	    tooltip : {
			        trigger : 'item',
			        position : function(p) {
						return [ p[0] > 350 ? (p[0] - 190) : p[0], p[1] ];
			        },
			        formatter : function(a, b, c) {
					        return "<div class='tooltip-style'><div class='tooltip-title'>吞吐量</div>" + ((typeof a[1] == "string" ? "前：60秒" : "前：" + a[1] + "秒")) + "<br/>次数：" + ftTimesTip(a[2], "5秒钟") + "</div>";
			        },
			        backgroundColor : "rgba(255,255,255,0.8)"
			    },
	   		 	title : {
			        text: '每5秒',
			        x : "center",
			        y : 0,
			     	textStyle : {
			     		color:'white',
			     		fontSize : 13,
			     		fontWeight: 'normal'
					}
			    },
			    grid:{
			    	x : 60,
			    	y : 30,
			    	x2 : 20,
			    	y2 : 40,
			    	borderWidth : 0
			    },
	            xAxis : [
	                {
	                    type : 'category',
			            axisTick:{show:false},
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
			            data : (function (){
			            	var xtit = [];
			              	for(var i = 12;i>0;i--){
				              			xtit.push(i == 12 ? "前" + i * 5 + "秒" : (i == 0 ? "当前" : i * 5));
			            	}
			                return xtit;
			            })(),
	                    splitLine:{show : false}
	                }
	            ],
	            yAxis : [
	                {
	                    type : 'value',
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
			            	textStyle:{color:"white"}
			            }
	                }
	            ],
	    	    series : [ {
			        name : 'MVC请求次数',
			        barCategoryGap : "36%",
					type : 'bar',
					data : rd
		        }]
	        };
	    return option;
	}
	
	var o  ={
			url : "./jd",
			data : {
				sid : $("#sid").val(),
				cmd : 'CONSOLE_SLA_JSON_MVCRESOURCE',
				type : 'mvc_five_sec'
			},
			dataType : "json"
	}
	
	var reqo = $.extend({
		success : function(r) {
			var instance = initChart("chart_throughput_sec", getOption(r.data));
			setInterval(function (){
				var tmpo = $.extend({
					success : function(r) {
						var n = getLast(r.data);
						instance.addData([[ 0, n , false, false ]]);
					}
				},o);
				ajaxReq(tmpo);
			}, 5000);
		}
	},o);
	ajaxReq(reqo);
}

function ftTime(v){
	var ss = v.split(":");
	return ss.join("分") + "秒";
}

function swithChartMEM(type, interval){
	clearInterval(window._MEMInterval);
	var getOption = function(rd){
		var option = {
			color : [ "#ffe721", "#d574ff", "#2fefff", "#86f76e" ],
		    grid:{
		    	x : 60,
		    	y : 20,
		    	x2 : 20,
		    	y2 : 60,
		    	borderWidth : 0
		    },
		    tooltip : {
		        trigger : 'axis',
		        formatter : function(a, b, c) {
		        	var buf = "<div class='tooltip-style'><div class='tooltip-title'>内存使用</div>时间：" + ftTime(a[0][1]) + "<br/>";
		        	for (var i = 0; i < a.length; i++) {
		               	var v = a[i][2];
			    		if (v == null || v == "" || v == '-') {
							v = '';
						}else{
							v = v + "G";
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
			var instance = initChart("chart_mem", getOption(r.data));
			_MEMInterval = setInterval(function (){
				var tmpo= $.extend({
					success : function(r) {
						var rd = r.data;
						var serie = rd['seria'];
						var x = getLast(rd["xAxis"]);
						var addData=[];
						for(var i = 0; i<serie.length;i++){
							var n = getLast(serie[i]);
							var data = [ i, n, false, false];
							if (i == serie.length - 1) {
								data.push(x);
							}
							addData.push(data);
						}
						instance.addData(addData);
					}
				},o);
				ajaxReq(tmpo);
			}, interval * 1000);
		}
	},o);
	ajaxReq(reqo);
}

function swithChartCPU(type, interval){
	clearInterval(window._CPUInterval);
	var getOption = function(rd){
		var option = {
		    grid:{
		    	x : 60,
		    	y : 20,
		    	x2 : 20,
		    	y2 : 60,
		    	borderWidth : 0
		    },
		    tooltip : {
		        trigger : 'axis',
		        formatter : function(a) {
		        		var v = a[0][2];
		        		if (v == null || v == "" || v == '-') {
							v = '';
						}else{
							v = v + "%";
						}
				        return "<div class='tooltip-style'><div class='tooltip-title'>CPU使用</div>时间：" + ftTime(a[0][1]) + "<br/>使用率：" + v + "</div>";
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
			var instance = initChart("chart_cpu", option);
			_CPUInterval = setInterval(function (){
				var tmpo = $.extend({
					success : function(r) {
						var rd = r.data;
						var n = getLast(rd.seria);
						instance.addData([[ 0, n , false, false, getLast(rd.xAxis)]]);
					}
				},o);
				ajaxReq(tmpo);
			}, interval * 1000);
		}
	},o);
	ajaxReq(reqo);
} 

function initReqtime(){
	var getOption = function(rd){
		var option = {
			    grid:{
			    	x : 60,
			    	y : 20,
			    	x2 : 20,
			    	y2 : 40,
			    	borderWidth : 0
			    },
			    tooltip : {
			        trigger : 'axis',
			        formatter : function(a, b, c) {
					        return "<div class='tooltip-style'><div class='tooltip-title'>处理时间</div>时间：" + ftTime(a[0][1]) + "<br/>耗时：" + a[0][2] + "毫秒</div>";
			        },
			        backgroundColor : "rgba(255,255,255,0.8)"
			    },
			    xAxis : [
			        {
			            type : 'category',
			            boundaryGap : false,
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
			            splitLine:{show : false} ,
			            data : rd["xAxis"]
			        }
			    ],
			    yAxis : [
			        {
			            type : 'value',
			            splitLine:{show : false} ,
			            axisLabel : {
			            	textStyle:{color:"white"}
			            },
			            axisLine:{
					        show : true,
			                lineStyle:{
				            	color:'#BDBEBF',
				            	width: 2,
				                type: 'solid'
				           }	
			            }
			        }
			    ],
			    series : [
		        {
		            name:'平均处理时间',
		            type:'line',
		            symbol : 'none',
		            smooth:true,
		            itemStyle: {
		            	normal: {
		            		areaStyle: {color : "#21DAB0", type: 'default'},
		            	     lineStyle:{
							        color : '#21DAB0'
					           }
		            	}
		            },
		            data : rd["seria"]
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
				type : 'mvc_exec_five_sec',
				requestType : 0
			},
			dataType : "json"
	}
	
	var reqo = $.extend({
		success : function(r) {
			var instance = initChart("chart_reqtime", getOption(r.data));
			setInterval(function (){
				var tmpo = $.extend({
					success : function(r) {
						var rd = r.data;
						var n = getLast(rd["seria"]);
						instance.addData([[ 0, n , false, false, getLast(rd["xAxis"])]]);
					}
				},o);
				ajaxReq(tmpo);
			}, 5000);
		}
	},o);
	ajaxReq(reqo);
}

function getLast(o){
	return o.pop();
} 

function initOnlineUsers(){
	var getOption = function(rd){
		var option = {
			    color : ['#2ec3ff','#5eeeff','#9b65ff'],
				backgroundColor:'rgba(0,0,0,0)',
				series : [{
					name : '运行状况',
					type : 'pie',
					radius : ['60%', '80%'],
					center : ['45%', '50%'],
					roseType:"radius",
					itemStyle : {
						normal : {
							label : {
								show : false
							},
							labelLine : {
								show : false
							}
						}
					},
					data : [{
						value : rd.mobileDecimal,
		                itemStyle : {
		        			normal : {
		        				label : {
		        					show : true,
		        					position : 'center',
		        					formatter : function(a,b,c){
		        						return  rd.totalOnline + "\n位活跃用户";
		        					},
		        					textStyle : {
		        						fontSize : '14',
		        						fontWeight : 'bold',
		        						color : "white",
		        					}
		        				},
		        				labelLine : {
		        					show : false
		        				}
		        			},
		        			emphasis : {
		        				color : 'rgba(0,0,0,0)'
		        			}
		        		},
						name : 'm'
					}, {
						value : rd.tabletDecimal ,
						name : 't'
					}, {
						value : rd.pcDecimal ,
						name : 'pc'
					}]
				} ]
			};	
		
		return option;
	}
	
	var getRate = function(rd) {
	 	var sb = "<table>";
  		sb += "<tr><td><span class=\"online-type online-type-m\"></span></td><td>" + (rd.mobilePercent == "" ? "0%" : rd.mobilePercent)+"</td></tr>";
  		sb+="<tr><td></td><td class=\"font-style\">手机用户"+rd.mobileNum+"位</td></tr>";
  		sb+="<tr><td><span class=\"online-type online-type-t\"></span></td><td>"+(rd.tabletPercent == "" ? "0%" : rd.tabletPercent)+"</td></tr>";
  		sb+="<tr><td></td><td class=\"font-style\">平板用户"+rd.tabletNum+"位</td></tr>";
  		sb+="<tr><td><span class=\"online-type online-type-pc\"></span></td><td>"+(rd.pcPercent == "" ? "0%" : rd.pcPercent)+"</td></tr>";
  		sb+="<tr><td></td><td class=\"font-style\">台式机和笔记本"+rd.pcNum+"位</td></tr>";
  		sb+="</table>";
  		return sb;
	}
	
	awsui.ajax.request({
		url:'./jd',
		method:'POST',
		data:{
			sid:$("#sid").val(),
			cmd:'CONSOLE_DASHBOARD_ACTIVEUSERS'
		},
		success:function(r){
			var rd = r.data;
			_UserChart = initChart("chart_onlineuser", getOption(rd));
			$("#user_rate").html(getRate(rd));
			
			var f = function (){
				awsui.ajax.request({
					url:'./jd',
					method:'POST',
					data:{
						sid:$("#sid").val(),
						cmd:'CONSOLE_DASHBOARD_ACTIVEUSERS'
					},
					success:function(r){
						_UserChart.setOption(getOption(r.data));
						$("#user_rate").html(getRate(r.data));
					}
				});
			};
			
			doSetInterval(f, 5000);
		}
	});
}

function initChart(id,option){
	var myChart = echarts.init(document.getElementById(id));
	myChart.setOption(option);
	return myChart;
}

function doSetInterval(f, timeInterval){
	return setInterval(f, timeInterval);
}