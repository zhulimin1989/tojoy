 var flagdevicedialog = false;
$(document).ready(function(){
	var widthchart= $('#typediv').width();
	var heightchart = $("#typediv").height();
	$(window).resize(function() {
     $('#main_owner').width(widthchart).height(heightchart);
      $('#main_type').width(widthchart).height(heightchart);
     // var wH = $(window).height();
     // var outermostlayer_firstH = $('.outermostlayer_first').height();
     //   var outermostlayer_dividingH = $('.outermostlayer_dividing').height();
     // $(".outermostlayer_second").height(wH-outermostlayer_firstH-outermostlayer_dividingH);
    });
   $(window).trigger('resize');
 	var tmp = 0;
 	if(allUserCount!=0){
 		tmp = (haveDeviceUserCount / parseInt(allUserCount)).toFixed(2);
 		var overplus = tmp*100+"%";
	 	if(tmp==0){
	 		$("#generalviewRatio").css("display", "none");
	 	}else{
	 		if(0.1<tmp<0.15){
	 			overplus = "15%";
	 		}
	 		$("#generalviewRatio").css("width", overplus);
	 	}
	 	var havepercent = Percentage(haveDeviceUserCount,allUserCount);
		$("#havedevicepercent").text(havepercent);
		if(havepercent=='100%'){
			$("#generalviewRatio").css("width", "96%");
			$("#nodevicepercent").css("display", "none");
		}else{
			$("#nodevicepercent").css("margin-left",overplus);
			$("#nodevicepercent").text(Percentage(noDeviceUserCount,allUserCount));
		}
 	}else{
 		$("#slider").text("100%");
 	}
	loadType();
	loadOwner();
	
	//添加隔行变色
	BYODUtil.changeTableColor("innerTable");
	BYODUtil.changeTableColor("innerTableInfo");
	$("body").css("height",$(window).height());
});
//计算百分比
function Percentage(num, total) { 
    return (Math.round(num / total * 100) + "%");
}
function loadOwner(){
	if(companyCount==0&&userCount==0&&forbiddenCount_company==0&&outofLineCount_company==0&&normalCount_company==0&&forbiddenCount_personal==0&&outofLineCount_personal==0&&normalCount_personal==0){
		$("#main_owner").html("<div class=\"apps-no-record\">暂无数据</div>");
		$("#main_owner").css("float","right");
		$(".apps-no-record").css("margin-top","50px");
	}else{
		var option = {
		    tooltip : {
		        trigger: 'item',
		        formatter: "{a} <br/>{b} : {c} ({d}%)"
		    },
		    legend: {
		        orient : 'horizontal',
			    x : 'center',
				y :'bottom',
		        data:['公司','个人','禁用','违规','正常']
		    },
		    calculable : false,
		    series : [
		        {
		            name:'资产状态',
		            type:'pie',
		            selectedMode: 'single',
		            radius : [0, '20%'],
		            // for funnel
		            x: '20%',
		            width: '40%',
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
		                },
		                emphasis : {
							label : {
								show : true,
								position : 'center',
								textStyle : {
									fontSize : '11',
									fontWeight : 'normal',
									color:"black"
								},
								formatter : "\n\n\n {b}:{c}个"
							}
						}
		            },
		            data:[
		               /* {value:companyCount, name:'公司'},
		                {value:userCount, name:'个人'}*/
		               {
		                	value: companyCount, 
		                	name: '公司', 
		                	itemStyle: {
			                    normal:{
			                    	label:{
			                    		show:(function (){
						                    var flag = true;
			                                if(companyCount<=0){
			                                	flag = false;
			                                }
			                                return flag;
			                            })(),
			                            position : 'inner'
			                    	},
                             		labelLine:{
                             			show:false
                             		} 
		                		}
		                	}
		                },
		                {
		                	value: userCount, 
		                	name: '个人', 
		                	itemStyle: {
			                    normal:{
			                    	label:{
			                    		show:(function (){
						                    var flag = true;
			                                if(userCount<=0){
			                                	flag = false;
			                                }
			                                return flag;
			                            })(),
			                            position : 'inner'
			                    	},
                             		labelLine:{
                             			show:false
                             		} 
		                		}
		                	}
		                }
		            ]
		        },
		        {
		            name:'资产状态',
		            type:'pie',
		            radius : ['30%', '50%'],
		            // for funnel
		            x: '10%',
		            width: '35%',
		            funnelAlign: 'left',
		            max: 1048,
		            data:[
		               /* {value:forbiddenCount_company, name:'禁用'},
		                {value:outofLineCount_company, name:'违规'},
		                {value:normalCount_company, name:'正常'},
		                {value:forbiddenCount_personal, name:'禁用'},
		                {value:outofLineCount_personal, name:'违规'},
		                {value:normalCount_personal, name:'正常'}*/
		                {
		                	value: forbiddenCount_company, 
		                	name: '禁用', 
		                	itemStyle: {
			                    normal:{
			                    	label:{
			                    		name:"company",
			                    		show:(function (){
						                    var flag = true;
			                                if(forbiddenCount_company<=0){
			                                	flag = false;
			                                }
			                                return flag;
			                            })(),
			                    	},
                             		labelLine:{
                             			show:(function (){
						                    var flag = true;
			                                if(forbiddenCount_company<=0){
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
		                 	value: outofLineCount_company, 
		                 	name: '违规', 
		                 	itemStyle: {
			                    normal: {
			                    	label:{
			                    		name:"company",
			                    		show:(function (){
						                    var flag = true;
			                                if(outofLineCount_company<=0){
			                                	flag = false;
			                                }
			                                return flag;
			                            })(),
			                    	},
			                        labelLine: {
			                        	show:(function (){
						                    var flag = true;
			                                if(outofLineCount_company<=0){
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
		                 	value: normalCount_company, 
		                 	name: '正常', 
		                 	itemStyle: {
			                    normal: {
			                    	label:{
			                    		name:"company",
			                    		show:(function (){
						                    var flag = true;
			                                if(normalCount_company<=0){
			                                	flag = false;
			                                }
			                                return flag;
			                            })(),
			                    	},
			                        labelLine: {
			                        	show:(function (){
						                    var flag = true;
			                                if(normalCount_company<=0){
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
		                 	value: forbiddenCount_personal, 
		                 	name: '禁用', 
		                 	itemStyle: {
			                    normal: {
			                    	label:{
			                    		name:"personal",
			                    		show:(function (){
						                    var flag = true;
			                                if(forbiddenCount_personal<=0){
			                                	flag = false;
			                                }
			                                return flag;
			                            })(),
			                    	},
			                        labelLine: {
			                        	show:(function (){
						                    var flag = true;
			                                if(forbiddenCount_personal<=0){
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
		                 	value: outofLineCount_personal, 
		                 	name: '违规', 
		                 	itemStyle: {
			                    normal: {
			                    	label:{
			                    		name:"personal",
			                    		show:(function (){
						                    var flag = true;
			                                if(outofLineCount_personal<=0){
			                                	flag = false;
			                                }
			                                return flag;
			                            })(),
			                    	},
			                        labelLine: {
			                        	show:(function (){
						                    var flag = true;
			                                if(outofLineCount_personal<=0){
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
		                 	value: normalCount_personal, 
		                 	name: '正常', 
		                 	itemStyle: {
			                    normal: {
			                    	label:{
			                    		name:"personal",
			                    		show:(function (){
						                    var flag = true;
			                                if(normalCount_personal<=0){
			                                	flag = false;
			                                }
			                                return flag;
			                            })(),
			                    	},
			                        labelLine: {
			                        	show:(function (){
						                    var flag = true;
			                                if(normalCount_personal<=0){
			                                	flag = false;
			                                }else{
			                                	flag= true;
			                                }
			                                return flag;
			                            })(),
			                            length:8
		                            }
			                    }
			                }
		                }
		            ]
		        }
		    ]
		};
		var myChart = echarts.init(document.getElementById('main_owner')); 
	    myChart.setOption(option); 
	    myChart.on('click', function (param) {
	    	var assTypeName = param.data.itemStyle.normal.label.name;//company/personal
                var selectedname = param.data.name;//资产类型，如：禁用
                var osType; 
				var deviceType;                
                var deviceStatus ;//设备状态
                var securityStatus;//安全类型
                var assetType;//资产类型
                if(selectedname=="公司"){
                	osType=-1;
                	deviceType=-1;
                	deviceStatus=-1;
                	securityStatus=-1;
                	assetType = 2;
				}else if(selectedname=="个人"){
					osType=-1;
                	deviceType=-1;
                	deviceStatus=-1;
                	securityStatus=-1;
                	assetType = 1;
				}else if(selectedname=="禁用"&&assTypeName=="company"){
					osType=-1;
                	deviceType=-1;
					deviceStatus=0;
                	securityStatus=-1;
                	assetType = 2;
				}else if(selectedname=="违规"&&assTypeName=="company"){
					osType=-1;
                	deviceType=-1;
					deviceStatus=1;
                	securityStatus=0;
                	assetType = 2;
				}else if(selectedname=="正常"&&assTypeName=="company"){
					osType=-1;
                	deviceType=-1;
					deviceStatus=1;
                	securityStatus=1;
                	assetType = 2;
				}else if(selectedname=="禁用"&&assTypeName=="personal"){
					osType=-1;
                	deviceType=-1;
					deviceStatus=0;
                	securityStatus=-1;
                	assetType = 1;
				}else if(selectedname=="违规"&&assTypeName=="personal"){
					osType=-1;
                	deviceType=-1;
					deviceStatus=1;
                	securityStatus=0;
                	assetType = 1;
				}else if(selectedname=="正常"&&assTypeName=="personal"){
					osType=-1;
                	deviceType=-1;
					deviceStatus=1;
                	securityStatus=1;
                	assetType = 1;
				}
				 flagdevicedialog = changeFlag(flagdevicedialog);
				showDeviceDialog(flagdevicedialog,deviceType,osType,deviceStatus,securityStatus,assetType);
            });
	}
}
function loadType(){
	if(countAndroid==0&&countiOS==0&&countPhoneAndroid==0&&countPadAndroid==0&&iPhoneCount==0&&iPadCount==0){
		$("#main_type").html("<div class=\"apps-no-record\">暂无数据</div>");
		$("#main_type").css("float","left");
		$(".apps-no-record").css("margin-top","50px");
	}else{
	var option = {
			    tooltip : {
			        trigger: 'item',
			        formatter: "{a} <br/>{b} : {c} ({d}%)"
			    },
			    legend: {
			        orient : 'horizontal',
				    x : 'center',
				    y :'bottom',
			        data:['Android','iOS','Android手机','Android平板','iPhone','iPad']
			    },
			    calculable : false,
			    series : [
			        {
			            name:'设备类型',
			            type:'pie',
			            selectedMode: 'single',
			            radius : [0, '20%'],
			           // x: '90%',
			           // width: '40%',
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
			                /*{value:countAndroid, name:'Android'},
			                {value:countiOS, name:'iOS'}*/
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
				                            position : 'inner'
				                    	},
	                             		labelLine:{
	                             			show:false
	                             		} 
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
				                            position : 'inner'
				                    	},
	                             		labelLine:{
	                             			show:false
	                             		} 
			                		}
			                	}
			                }
			            ]
			        },
			        {
			            name:'设备类型',
			            type:'pie',
			            radius : ['30%', '50%'],
			            // for funnel
			            x: '80%',
			            width: '85%',
			            funnelAlign: 'left',
			            max: 1048,
			            data:[
			               /* {value:countPhoneAndroid, name:'Android手机'},
			                {value:countPadAndroid, name:'Android平板'},
			                {value:iPhoneCount, name:'iPhone'},
			                {value:iPadCount, name:'iPad'}*/
			               {
			                	value: countPhoneAndroid, 
			                	name: 'Android手机', 
			                	itemStyle: {
				                    normal: {
				                        label:{
				                    		show:(function (){
							                    var flag = true;
				                                if(countPhoneAndroid<=0){
				                                	flag = false;
				                                }
				                                return flag;
				                            })(),
				                    	},
				                        labelLine: {
				                        	show:(function (){
							                    var flag = true;
				                                if(countPhoneAndroid<=0){
				                                	flag = false;
				                                }else{
				                                	flag= true;
				                                }
				                                return flag;
				                            })(),
				                            length:2
			                            }
				                    }
			                	}
			                },
			                {
			                	value: countPadAndroid, 
			                	name: 'Android平板', 
			                	itemStyle: {
				                    normal: {
				                        label:{
				                    		show:(function (){
							                    var flag = true;
				                                if(countPadAndroid<=0){
				                                	flag = false;
				                                }
				                                return flag;
				                            })(),
				                    	},
				                        labelLine: {
				                        	show:(function (){
							                    var flag = true;
				                                if(countPadAndroid<=0){
				                                	flag = false;
				                                }else{
				                                	flag= true;
				                                }
				                                return flag;
				                            })(),
				                            length:2
			                            }
				                    }
			                	}
			                },
			                {
			                	value: iPhoneCount, 
			                	name: 'iPhone', 
			                	itemStyle: {
				                    normal: {
				                        label:{
				                    		show:(function (){
							                    var flag = true;
				                                if(iPhoneCount<=0){
				                                	flag = false;
				                                }
				                                return flag;
				                            })(),
				                    	},
				                        labelLine: {
				                        	show:(function (){
							                    var flag = true;
				                                if(iPhoneCount<=0){
				                                	flag = false;
				                                }else{
				                                	flag= true;
				                                }
				                                return flag;
				                            })(),
				                            length:2
			                            }
				                    }
			                	}
			                },
			                {
			                	value: iPadCount, 
			                	name: 'iPad', 
			                	itemStyle: {
				                    normal: {
				                        label:{
				                    		show:(function (){
							                    var flag = true;
				                                if(iPadCount<=0){
				                                	flag = false;
				                                }
				                                return flag;
				                            })(),
				                    	},
				                        labelLine: {
				                        	show:(function (){
							                    var flag = true;
				                                if(iPadCount<=0){
				                                	flag = false;
				                                }else{
				                                	flag= true;
				                                }
				                                return flag;
				                            })(),
				                            length:2
			                            }
				                    }
			                	}
			                },
			            ]
			        }
			    ],
			    click : showDeviceDialog
			};
			var myChart = echarts.init(document.getElementById('main_type')); 
		    myChart.setOption(option); 
		  
			myChart.on('click', function (param) {
                var selectedname = param.data.name;//设备类型，如：Android手机
                var deviceType ;
                var osType;
                var deviceStatus;
                var securityStatus;
                var assetType ;
                if(selectedname=="Android手机"){
                	osType = 2;
                	deviceType = 1;
                	deviceStatus=-1;
                	securityStatus=-1;
                	assetType = -1;
				}else if(selectedname=="Android平板"){
                	osType = 2;
					deviceType = 2;
					deviceStatus=-1;
                	securityStatus=-1;
                	assetType = -1;
				}else if(selectedname=="iPhone"){
					osType = 1;
					deviceType = 1;
					deviceStatus=-1;
                	securityStatus=-1;
                	assetType = -1;
				}else if(selectedname=="iPad"){
					osType = 1;
					deviceType = 2;
					deviceStatus=-1;
                	securityStatus=-1;
                	assetType = -1;
				}else if(selectedname=="iOS"){
					osType = 1;
					deviceType = -1;
					deviceStatus=-1;
                	securityStatus=-1;
                	assetType = -1;
				}else if(selectedname=="Android"){
					osType = 2;
					deviceType = -1;
					deviceStatus=-1;
                	securityStatus=-1;
                	assetType = -1;
				}
				 flagdevicedialog = changeFlag(flagdevicedialog);
				showDeviceDialog(flagdevicedialog,deviceType,osType,deviceStatus,securityStatus,assetType);
            });
       }
}
function changeFlag(flagdevicedialog){
	if(flagdevicedialog){
		flagdevicedialog=false;
	}else{
		flagdevicedialog=true;
	}
	return flagdevicedialog;
}
function showDeviceDialog(flagdevicedialog,deviceType,osType,deviceStatus,securityStatus,assetType){
	if(!flagdevicedialog){
		$("#piedlg").dialog("close");
	}else{
		$("#piedlg").dialog({title:"设备统计"});
		var option_device={
		    tooltip:{
		        trigger:'axis',
		        axisPointer:{type : 'none'} 
		    },
		    calculable : true,
		    xAxis:[
		        {
		            type:'value',
		            boundaryGap:[0, 0.01],
		            axisLine:false,
		            splitLine:false,
		            axisLabel:{show:false}
		        }
		    ],
		    yAxis:[
		        {
		            type:'category',
		           data:(function(){  
							 $.ajax({
							     url:'./jd?sid=' + sid + '&cmd=CONSOLE_BYOD_MAM_MOBILEDATA&deviceType='+deviceType+'&osType='+osType+'&deviceStatus='+deviceStatus+'&securityStatus='+securityStatus+'&assetType='+assetType+'&t='+Math.random(),
							     async: false,  
							     success:function(responseObject){
							        deviceNameList =responseObject["data"]["deviceNameList"];
							      }
						     });
						 return deviceNameList.reverse();  
						})(),
		            axisLine:false,
		            splitLine:false,
		            axisLabel:{show:true,textStyle:{color: '#000000'}}
		        }
		    ],
		   grid : {'x':150,'x2':10,'y':3,'y2':10,borderColor:'#ffffff'},
		   dataZoom:{width:"20px",height:"10px"},
		    series:[
		        {
		            name:'设备数量',
		            type:'bar',
		            barWidth:30,
		            barMinHeight:30,
		            barGap:'30%',
		            barCategoryGap:'30%',
		            itemStyle: {normal: {color:'rgb(155,202,99)', label:{show:true,position:'insideRight',textStyle:{color:'#000000'}}}},
		            data:(function(){  
							 $.ajax({
							     url:'./jd?sid=' + sid + '&cmd=CONSOLE_BYOD_MAM_MOBILEDATA&deviceType='+deviceType+'&osType='+osType+'&deviceStatus='+deviceStatus+'&securityStatus='+securityStatus+'&assetType='+assetType+'&t='+Math.random(),
							     async: false,  
							     success:function(responseObject){
							        deviceNumList =responseObject["data"]["deviceNumList"];
							      }
						     });
						 return deviceNumList.reverse();  
						})(),
		        }
		    ]
		};
		var num = deviceNameList.length;
		 $(window).resize(function() {
	        $('#main_devicechart').width($('#piedlgcontent').width()-50).height(30*(num+1));
	    });
	    $(window).trigger('resize');
		var deviceChart = echarts.init(document.getElementById('main_devicechart')); 
		deviceChart.setOption(option_device);
	}
}
var Dashboard = {
	skip : function(i, appId, appName, type) {
		if (i == 1) {
			if (type == undefined) {
				type = "tz";
			}
			var obj = {};
			obj.name = type;
			obj.appId = appId;
			obj.appName = escape(appName);
			var js = awsui.encode(obj);
			parent.$("div[tit=obj_0dbec2b0de7444d38a5df06fd11d82a8]").attr("param", js);
			var obj=$(parent.$("div[tit='obj_fead799c3a08838560a233464bfd0482'] .content-left-item-children div").get(i));
			parent.content.redirect(obj.attr("tit"),obj.attr("ptit"),obj,true);
		} else {
			var obj=$(parent.$("div[tit='obj_fead799c3a08838560a233464bfd0482'] .content-left-item-children div").get(i));
			parent.content.redirect(obj.attr("tit"),obj.attr("ptit"),obj);
		}
	},
	//跳转到应用安装界面
	skipDevice:function(appId,appName,isAnimate,appStore,isShowDetail,mesCount,tabId){
		Dashboard.skip(1);
	},
	showList:function(){
		Dashboard.skip(2);
	},
	//刷新grid
	refreshGrid:function(){
		Dashboard.loadGridData();
	},
	loadGridData:function(){
		var params={};
		params.sid=sid;
		params.cmd="CONSOLE_BYOD_MDM_WARNING_LIST_GRIDEDATA";
		BYODUtil.doAjax(params,function(r){
				var data=r.data;
				$("#innerTable").html(data.html);
				BYODUtil.changeTableColor("innerTable");
				$("#tableDiv").css("height",$("#listDiv").height()-60);
		},"json","./jd");
	},
	appOperate:function(deviceId,opeType,warningId){
		var mes="";
		if(opeType==0){
			mes="禁用";
		}else if(opeType==1){
			mes="启用";
		}else if(opeType==2){
			mes="锁屏";
		}else if(opeType==3){
			mes="数据擦除";
		}else if(opeType==4){
			mes="注销";
		}
		$.simpleAlert("正在执行操作,请稍后...", "loading", "no", {model:true});
		var params={};
		params.sid=sid;
		params.cmd="CONSOLE_BYOD_MDM_EQUIPMENT_OPERATE";
		params.deviceId=deviceId;
		params.opeType=opeType;
		params.warningId=warningId;
		BYODUtil.doAjax(params,function(r){
			var data=r.data;
			var result=r.result;
			var status=data.status;
			 $.mask("close");
			 $.simpleAlert("close");
			if(status=="ok"){
				$.simpleAlert(mes+"成功",result,time);
				Dashboard.refreshGrid();
			}else{
				if(data.error){
					$.simpleAlert(data.error, result, time);
				}
			}
		},"json","./jd");
	},
	//数据擦除
	dataErasure:function(deviceId,appName,warningId){
		$("#textMes").html(appName+"确定擦除吗？");
		$("#confirmDialog").dialog({
			title:"提示",
			buttons:[
					{text:'确定',cls:"blue",handler:function(){ 
						Dashboard.appOperate(deviceId,3,warningId);
						$("#confirmDialog").dialog("close");
					}},
					{text:'取消',handler:function(){
						$("#confirmDialog").dialog("close");
					}}
				],
				buttonAlign:"center"
		});
	},
	//锁屏
	lockScreen:function(deviceId,appName,warningId){
		$("#textMes").html(appName+"确定锁屏吗？");
		$("#confirmDialog").dialog({
			title:"提示",
			buttons:[
					{text:'确定',cls:"blue",handler:function(){ 
						Dashboard.appOperate(deviceId,2,warningId);
						$("#confirmDialog").dialog("close");
					}},
					{text:'取消',handler:function(){
						$("#confirmDialog").dialog("close");
					}}
				],
				buttonAlign:"center"
		});
	},
	//禁用
		forbidden:function(deviceId,appName,warningId){
		$("#textMes").html(appName+"确定禁用吗？");
		$("#confirmDialog").dialog({
			title:"提示",
			buttons:[
					{text:'确定',cls:"blue",handler:function(){ 
						Dashboard.appOperate(deviceId,0,warningId);
						$("#confirmDialog").dialog("close");
					}},
					{text:'取消',handler:function(){
						$("#confirmDialog").dialog("close");
					}}
				],
				buttonAlign:"center"
		});
	},
	//启用
	start:function(deviceId,appName,warningId){
		$("#textMes").html(appName+"确定启用吗？");
		$("#confirmDialog").dialog({
			title:"提示",
			buttons:[
					{text:'确定',cls:"blue",handler:function(){ 
						Dashboard.appOperate(deviceId,1,warningId);
						$("#confirmDialog").dialog("close");
					}},
					{text:'取消',handler:function(){
						$("#confirmDialog").dialog("close");
					}}
				],
				buttonAlign:"center"
		});
	},
	//注销
	deleteDevice:function(deviceId,appName,warningId){
		$("#textMes").html(appName+"确定注销吗？");
		$("#confirmDialog").dialog({
			title:"提示",
			buttons:[
					{text:'确定',cls:"blue",handler:function(){ 
						Dashboard.appOperate(deviceId,4,warningId);
						$("#confirmDialog").dialog("close");
					}},
					{text:'取消',handler:function(){
						$("#confirmDialog").dialog("close");
					}}
				],
				buttonAlign:"center"
		});
	}
};

