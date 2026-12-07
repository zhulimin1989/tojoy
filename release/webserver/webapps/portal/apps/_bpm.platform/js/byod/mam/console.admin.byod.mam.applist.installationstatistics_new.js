var appinstallNum;
var count ;
var versionList;
var currversioncountlist;
var dateList;
var installNumList;
var updateNumList;
var useCountList;
$(document).ready(function(){
	//加载应用覆盖率
	loadAppCoverageChart();
	//加载版本覆盖率
	loadVersionCoverageChart();
	//加载应用安装趋势
	getTimeInterval();
	var sdate = $("#navigationIntervalStart[tit=datepickerRange]").text();
	var edate = $("#navigationIntervalEnd[tit=datepickerRange]").text();
	loadAppInstallationTrendChart(sdate,edate);
	//加载应用使用趋势
	getTimeIntervalUse();
	var sdate_use = $("#navigationIntervalStart[tit=datepickerRange_use]").text();
	var edate_use = $("#navigationIntervalEnd[tit=datepickerRange_use]").text();
	loadAppUseTrendChart(sdate_use,edate_use);
});

function loadAppCoverageChart(){
	var used=parseFloat(appinstallNum);
	var sum=parseFloat(count)-parseFloat(appinstallNum);
	if(used<=0&&sum<=0){
		$("#appcoverage").html("<div class=\"apps-no-record\">暂无数据</div>");
	}else{
		var options = {
				tooltip : {
					trigger: 'item',
			        formatter: "{a} <br/>{b} : {c} ({d}%)"
			    },
			    legend: {
			        orient : 'horizontal',
				    x : 'center',
					y :'bottom',
			        data:['已安装','未安装']
			    },
			    calculable : false,
			    series : [
			        {
			            name:'安装统计',
			            type:'pie',
			            radius : '70%',
			            center: ['50%', '50%'],
			            data:[
			               {
                            value: used,
                            name: '已安装',
                            itemStyle: {
                                normal:{
                                    label:{
                                        show:(function (){
                                            var flag = true;
                                            if(used<=0){
                                                flag = false;
                                            }
                                            return flag;
                                        })(),
                                    },
                                     labelLine:{
                                         show:(function (){
                                            var flag = true;
                                            if(used<=0){
                                                flag = false;
                                            }
                                            return flag;
                                        })(),
                                        length:8
                                     }
                                }
                            }
                        },
                         {
                             value: sum,
                             name: '未安装',
                             itemStyle: {
                                normal: {
                                    label:{
                                        show:(function (){
                                            var flag = true;
                                            if(sum<=0){
                                                flag = false;
                                            }
                                            return flag;
                                        })(),
                                    },
                                    labelLine: {
                                        show:(function (){
                                            var flag = true;
                                            if(sum<=0){
                                                flag = false;
                                            }
                                            return flag;
                                        })(),
                                        length:8
                                    }
                                }
                            }
                        }
			            ],
			             itemStyle: {
		                    normal:{
	                     		labelLine:{
		                            length:8
	                     		} 
	                		}
	                	}
					}
	        ],
		};
		var appChart = echarts.init(document.getElementById('appcoverage')); 
		appChart.setOption(options); 
	}
}
function loadVersionCoverageChart(){
	if(currversioncountlist.length<=0){
		$("#appversion").html("<div class=\"apps-no-record\">暂无数据</div>");
	}else{
	var options = {
	       tooltip : {
			        trigger: 'item',
			        formatter: "{a} <br/>{b} : {c} ({d}%)"
			    },
			    legend: {
			       orient : 'horizontal',
				    x : 'center',
					y :'bottom',
			        data:versionList
			    },
			    calculable : false,
			    series : [
			        {
			            name:'应用版本',
			            type:'pie',
			            radius : '70%',
			            center: ['50%', '50%'],
			            data:currversioncountlist,
			            itemStyle: {
		                    normal:{
                         		labelLine:{
		                            length:8
                         		} 
	                		}
	                	}
					}
	        ],
	};
	var versionChart = echarts.init(document.getElementById('appversion')); 
	versionChart.setOption(options);    
	}
}
function loadAppInstallationTrendChart(start,end){
	console.log("install---"+start+","+end);
	var option = {
			tooltip : {
			    trigger: 'axis'
			},
			legend: {
				orient : 'horizontal',
			    x : 'center',
				y :'bottom',
				data:['安装次数','升级次数']
			},
			calculable : false,
			xAxis : [
			    {
			        type : 'category',
					boundaryGap : false,
					data : (function(){  
						// var start = $("#navigationIntervalStart").text();
						// var end = $("#navigationIntervalEnd").text();
						 $.ajax({
						     url:'./jd?sid=' + sid + '&cmd=CONSOLE_BYOD_MAM_APP_USETREND_GETDATE&start='+start+'&end='+end+'&t='+Math.random(),
						     async: false,  
						     success:function(responseObject){
						    	 dateList =responseObject["data"]["dateList"];
						    	 if(typeof(dateList)=="undefined"){
						    	 	dateList=[];
						    	 }
						      }
					     });  
					 return dateList;  
					})()
			    }
			],
			yAxis : [
			    {
			    	name:'次',
			        type : 'value'
			    }
			],
			series : [
			    {
			        name:'安装次数',
					type:'line',
					smooth:true,
					itemStyle: {normal: {areaStyle: {type: 'default'}}},
					//data:[10, 12, 21, 54, 260, 830, 710]
			   		data:(function(){  
						var start = $("#navigationIntervalStart").text();
						var end = $("#navigationIntervalEnd").text();
						//console.log("安装次数------start----"+start+",------end------"+end);
						 $.ajax({  
						     url:'./jd?sid=' + sid + '&cmd=CONSOLE_BYOD_MAM_APP_USETREND_GETINSTALLCOUNT&appId='+appId+'&start='+start+'&end='+end+'&t='+Math.random(),
						     async: false,  
						     success:function(responseObject){  
						    	 installNumList =responseObject["data"]["installNumList"];
						    	 if(typeof(installNumList)=="undefined"){
						    	 	installNumList=[];
						    	 }
						    	// console.log("------installNumList------"+installNumList);
						      }  
					     });  
					 return installNumList;  
				})()
			},
			{
			    name:'升级次数',
				type:'line',
				smooth:true,
				itemStyle: {normal: {areaStyle: {type: 'default'}}},
			    data:(function(){  
					var start = $("#navigationIntervalStart").text();
					var end = $("#navigationIntervalEnd").text();
					//console.log("升级次数------start----"+start+",------end------"+end);
					 $.ajax({  
					     url:'./jd?sid=' + sid + '&cmd=CONSOLE_BYOD_MAM_APP_USETREND_GETINSTALLCOUNT&appId='+appId+'&start='+start+'&end='+end+'&t='+Math.random(),
					     async: false,  
					     success:function(responseObject){  
					    	 updateNumList =responseObject["data"]["updateNumList"];
					    	 if(typeof(updateNumList)=="undefined"){
					    	 	updateNumList=[];
					    	 }
					    	// console.log("-------updateNumList------"+updateNumList);
					      }  
				     });  
				 return updateNumList;  
				})()
			 }
		 ]
	};
	var installChart = echarts.init(document.getElementById('appinstall')); 
	installChart.setOption(option);
}
function loadAppUseTrendChart(start,end){
	console.log("use---"+start+","+end);
	var option = {
		legend: {
			orient : 'horizontal',
			x : 'center',
			y :'bottom',
			data:['使用次数']
		},
	    calculable : false,
	    tooltip : {
	        trigger: 'axis',
	    },
	    xAxis : [
	        {
	            type : 'category',
		        data:(function(){  
							// var start = $("#navigationIntervalStart").text();
							// var end = $("#navigationIntervalEnd").text();
							 $.ajax(  
							 {  
							     url:'./jd?sid=' + sid + '&cmd=CONSOLE_BYOD_MAM_APP_USETREND_GETDATE&start='+start+'&end='+end+'&t='+Math.random(),
							     async: false,  
							     success:function(responseObject){  
							    	 dateList =responseObject["data"]["dateList"];
							    	 if(typeof(dateList)=="undefined"){
							    	 	dateList=[];
							    	 }
							      }
						     });  
						 return dateList;  
						})()
			}  
		],  
	    yAxis : [
	        {
	        	name : '次',
	            type : 'value',
	        }
	    ],
	    series : [
	        {
	            name:'使用次数',
	            type:'line',
	            smooth:true,
	            itemStyle: {normal: {areaStyle: {type: 'default'}}},
	            //data:[1320, 1132, 601, 234, 120, 90, 20]
	            data:(function(){  
							var start = $("#navigationIntervalStart").text();
							var end = $("#navigationIntervalEnd").text();
							//console.log("使用次数------start----"+start+",------end------"+end);
							 $.ajax({  
							     url:'./jd?sid=' + sid + '&cmd=CONSOLE_BYOD_MAM_APP_USETREND_GETUSECOUNT&appId='+appId+'&start='+start+'&end='+end+'&t='+Math.random(),
							     async: false,  
							     success:function(responseObject){  
							    	 useCountList =responseObject["data"]["useCountList"];
							    	if(typeof(useCountList)=="undefined"){
							    	 	useCountList=[];
							    	 }
							      }  
						     });  
						 return useCountList;  
				})()
	        }
	    ]
	};
	var useChart = echarts.init(document.getElementById('appuse')); 
	useChart.setOption(option);    
}
function getTimeInterval(){
    var options ={
			callbackfun:callbackfun_install,
			showLeft:510,
        };
    $("#datepickerRange").datepickerRange(options);
}
 function callbackfun_install(start,end){
	 loadAppInstallationTrendChart(start,end);
	//alert("A选择的日期范围为："+start+" "+end);
 }
 
 function getTimeIntervalUse(){
 	var options ={
			callbackfun:callbackfun_use,
			showLeft:510,
        };
    $("#datepickerRange_use").datepickerRange(options);
 }
 function callbackfun_use(start,end){
	 loadAppUseTrendChart(start,end);
	//alert("B选择的日期范围为："+start+" "+end);
 }
 
