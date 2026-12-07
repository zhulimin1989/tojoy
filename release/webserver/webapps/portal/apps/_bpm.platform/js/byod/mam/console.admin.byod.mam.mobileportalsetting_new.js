var filepath;
var buttonTypeValue;
$(document).ready(function(){
	//设备访问权限开关状态start
	//事件
	 var options11 = {
	 	    ontext : "是",
		    offtext : "否",
		    swwidth : 60,
		    swheight : 20
	 };
    var changeCheckbox = $(".switch-change").switchButton(options11);
    changeCheckbox.changeStatus(enabled);
	//操作开关
	$(".switch-change").on("change",function(){
		    var checkVal= $(this).prop("checked");
	         if(checkVal){
				$("#acdiv").css("display","");
			}else{
				$("#acdiv").css("display","none");
			}
			//保存移动门户访问权限
			saveMobilePortalEnabled(checkVal);
	});
	//根据后台enabled的值判断开关显示状态
	if(enabled){
		$("#acdiv").css("display","");
	}else{
		$("#acdiv").css("display","none");
	}
	//设备访问权限开关状态end
	// 设置默认背景图片
	$('#iphone-bg-img').attr('src', backGround);
	$('#ipad-bg-img').attr('src', padBackGround);

	
	loadOsTypeChart();
	//默认加载手机的统计图--已修改为全部（-1）
	loadChart(-1, 4, 'maindownloading_h5', 'mainliveness_h5')
	loadChart(-1, 2, 'maindownloading_android', 'mainliveness_android')
	loadChart(-1, 3, 'maindownloading_ios', 'mainliveness_ios')
});
function saveMobilePortalEnabled(isEnable){
	awsui.ajax.request({
	    url : "./jd?sid=" + sid + "&cmd=CONSOLE_BYOD_MAM_MOBILEPROTAL_SAVE",
	    method : "POST",
	    data : {isEnable:isEnable},
	    ok : function(r) {
	        console.log(r);
	    },
	    err:function(r){
	        console.log(r);
	    }
	});
}
function loadOsTypeChart(){
	var option = {
			    tooltip : {
			        trigger: 'item',
			        formatter: "{a} <br/>{b} : {c} ({d}%)"
			    },
			    legend: {
			        orient : 'horizontal',
				    x : 'center',
				    y : 'bottom',
			        data:['Android','iOS','H5']
			    },
			    calculable : false,
			    series : [
			        {
			            name:'应用数量',
			            type:'pie',
			            selectedMode: 'single',
			            radius: ['50%', '70%'],
			            avoidLabelOverlap: false,
			            funnelAlign: 'right',
			            max: 1548,
			            itemStyle : {
			                normal : {
			                    label : {
			                        position : 'inner'
			                    },
			                    labelLine : {
			                        show : false
			                    }
			                }
			            },
			            data:[
			               {
			                	value: countAndroid, 
			                	name: 'Android', 
			                	itemStyle: {
				                    normal:{
				                    	label:{
				                    		show:(function (){
							                    var flag = true;
				                                if(countAndroid<=0){
				                                	flag = false;
				                                }
				                                return flag;
				                            })(),
				                    	},
			                		}
			                	}
			                },
			                {
			                	value: countiOS, 
			                	name: 'iOS', 
			                	itemStyle: {
				                    normal:{
				                    	label:{
				                    		show:(function (){
							                    var flag = true;
				                                if(countiOS<=0){
				                                	flag = false;
				                                }
				                                return flag;
				                            })(),
				                    	},
			                		}
			                	}
			                },
			                {
			                	value: countH5, 
			                	name: 'H5', 
			                	itemStyle: {
				                    normal:{
				                    	label:{
				                    		show:(function (){
							                    var flag = true;
				                                if(countH5<=0){
				                                	flag = false;
				                                }
				                                return flag;
				                            })(),
				                    	},
			                		}
			                	}
			                }
			            ]
			        }
			    ]
			};
	var myChart = echarts.init(document.getElementById('main_ostype')); 
	myChart.setOption(option);
}
function loadChart(deviceType, appType, maindownloading, mainliveness){
	var widthchart = $('#content').width()/2-20;
	$(window).resize(function() {
        $('#'+maindownloading).width(widthchart);
        $('#'+mainliveness).width(widthchart);
    });
    $(window).trigger('resize');
	//安装量
	var appNameList=[];
	var deviceCountList = [];
	var appAvgList=[];
	var option = {
	    tooltip : {trigger: 'axis',formatter: "{b} : {c}"},
	    calculable : false,
	    grid : {'x':120,'x2':2,'y':20,'y2':10,width:'75%',height:'80%',borderColor:'#fff'},
	    xAxis : [{type : 'value',boundaryGap : [0, 0.01]}],
	    yAxis : [{
	            type : 'category',
	            //APP数组
	            data:(function(){
					 $.ajax({
					     url:'./jd?sid=' + sid + '&cmd=CONSOLE_BYOD_MAM_APPDATA&deviceType='+deviceType+'&appType='+appType+'&t='+Math.random(),
					     async: false,  
					     success:function(responseObject){
					        appNameList =responseObject["data"]["appNameList"];
					        if(typeof(deviceCountList)!="undefined"){
						        if(appNameList.length>6){
						          $("#"+maindownloading).css("height",(appNameList.length)*45+"px");
						        }
					        }else{
					        	appNameList=[];
					        }
					      }
				     });
				 return appNameList.reverse();  
				})()
	        }],
	    series : [
	       {
	       		type:'bar',
	       		barGap:'80%',
	       		barCategoryGap:'80%',
	            barWidth:30,
	            barMaxWidth :30,
	            itemStyle: {
	            	normal: {
	            		barBorderColor:'red',
                    	barBorderWidth: 5,
                    	color:'rgb(155,202,99)', 
                    	label:{
                    		show:true,position:'right',textStyle:{color:'#000000'}
                		}
                	}
                },
	            data:(function(){
					 $.ajax({
					     url:'./jd?sid=' + sid + '&cmd=CONSOLE_BYOD_MAM_APPDATA&deviceType='+deviceType+'&appType='+appType+'&t='+Math.random(),
					     async: false,  
					     success:function(responseObject){
					        deviceCountList = responseObject["data"]["deviceCountList"];
					     	if(typeof(deviceCountList)=="undefined"){
						       	deviceCountList = [];
						     }
					      }
				     });
				 return deviceCountList.reverse();  
				})()
			}
	    ]
	};
	if(appNameList.length<1){
    	$("#"+maindownloading).html("<div class=\"apps-no-record\">暂无数据</div>");
    }else{
		var downloadingChart = echarts.init(document.getElementById(maindownloading)); 
		downloadingChart.setOption(option);
    }
	//android活跃度
	var livenessOption= {
	    tooltip : {trigger: 'axis',formatter: "{b} : {c}"},
	    calculable : false,
	    grid : {'x':120,'x2':2,'y':20,'y2':10,width:'70%',height:'80%',borderColor:'#fff'},
	    xAxis : [{type : 'value',boundaryGap : [0, 0.01]}],
	    yAxis : [
	    	{
    			type : 'category',
	             data:(function(){
					 $.ajax({
					     url:'./jd?sid=' + sid + '&cmd=CONSOLE_BYOD_MAM_APPLIVENESSDATA&deviceType='+deviceType+'&appType='+appType+'&t='+Math.random(),
					     async: false,  
					     success:function(responseObject){
					        appNameList =responseObject["data"]["appNameList"];
					        if(typeof(appNameList)!="undefined"){
						        if(appNameList.length>6){
						          $("#"+mainliveness).css("height",(appNameList.length)*45+"px");
						        }
					        }else{
					        	appNameList=[];
					        }
					      }
				     });
				 return appNameList.reverse();  
				})()
	        }],
	    series : [
	        {
	       		type:'bar',
	            barWidth:30,
	             barMaxWidth :30,
	            itemStyle: {normal: {color:'rgb(155,202,99)', label:{show:true,position:'right',textStyle:{color:'#000000'}}}},
	            data:(function(){  
					 $.ajax({
					     url:'./jd?sid=' + sid + '&cmd=CONSOLE_BYOD_MAM_APPLIVENESSDATA&deviceType='+deviceType+'&appType='+appType+'&t='+Math.random(),
					     async: false,  
					     success:function(responseObject){
				        	appAvgList = responseObject["data"]["appAvgList"];
					     	if(typeof(appAvgList)=="undefined"){
					       		appAvgList=[];
					       }
					      }
				     });
				 return appAvgList.reverse();  
				})()
			}
	    ]
	};
	if(appNameList.length<1){
    	$("#"+mainliveness).html("<div class=\"apps-no-record\">暂无数据</div>");
    }else{
		var livenessChart = echarts.init(document.getElementById(mainliveness)); 
		livenessChart.setOption(livenessOption);
    }
}


// 设置权限
function openAc(resourceId, resourceType) {
	FrmDialog.open({
				title : "限定访问范围",
				width : 650,
				height : 380,
				url : "./w",
				id:"mobileacdlgid",
				data : {
					sid : sid,
					cmd : "CLIENT_COMMON_AC_ACTION_OPEN",
					resourceId : resourceId,
					resourceType : resourceType
				},
				buttons : [{
							text : '添加',
							cls : "blue",
							handler : function() {
								FrmDialog.win().saveAC();
							}
						}, {
							text : '关闭',
							handler : function() {
								FrmDialog.close();
							}
						}]
			});
}
function forbidScroll() {
	var initScrollValue=$(window).scrollTop();
	$(window).bind("scroll",function(event){
		$("html,body").scrollTop(initScrollValue);
		var scrollValue=$(window).scrollTop();
		scrollValue > 100 ? $('div[class=return-to-top]').fadeIn():$('div[class=return-to-top]').fadeOut();	
	 });
}

function restoreScroll(){
	 $(window).unbind("scroll");
	 //绑定 显示/隐藏 返回顶部层
	 $(window).bind("scroll",function(event){
		var scrollValue=$(window).scrollTop();
		scrollValue > 100 ? $('div[class=return-to-top]').fadeIn():$('div[class=return-to-top]').fadeOut();
	 });
}