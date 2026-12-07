var filepath;
var buttonTypeValue;
var appId;
var osType;
var deviceType;
var htmlList;
var devName;
var devUrl;
$(document).ready(function() {
	if (osType == '2') {
		$("#OS").val('2');
		$("#OS").customSelect('2');
	} else {
		$("#OS").val('1');
		$("#OS").customSelect('1');
	}
	if (deviceType == '2') {
		$("#SE").val('2');
		$("#SE").customSelect('2');
	} else {
		$("#SE").val('1');
		$("#SE").customSelect('1');
	}
	if(htmlList==''){
        $("#innerTable").css("height","100%");
		$("#innerTable").html("<div class='awsui-message-page'><div class='content'><span class='icon' message-type='no_content'><img src='../commons/js/jquery/themes/default/ui/images/messagePage/no_content.png' ></span><span class='title'>无数据</span></div></div>");
	}
	//初始化tab
    var tabs = $("li[name=toolbartab]");
    tabs.unbind("click").bind("click", function(event,appId) {
    	if(!appId){
    		appId=$("#appId").val();
    	}
        var toolbarId = jQuery(this).attr("toolbarId");
        tabs.attr("class", "tab-normal").removeAttr("active");
        $(this).attr({
            "class" : "tab-active",
            "active" : "true"
        });
        $(".toolbar-items-container").hide();
        $("#" + toolbarId).show();
        //请求ajax
        $.ajax({
            type : "POST",
            url : './w?sid=' + encodeURIComponent($('#sid').val()) + '&cmd=CONSOLE_BYOD_MAM_APPLICATION_LIST_TAB_PAGE',
            data : "appId="+appId+"&tabId=" + toolbarId+"&deviceType=" + deviceType+"&m=recommend",
            success : function(msg) {
                $("#" + toolbarId).html(msg);
                if(toolbarId == 'toolbar-basicinfo'){
				    $(window).resize(function() {
				      	var fullHeight = $(window).height() - 80;
				        //ifram高度显示区域高度
				        var topHeight = $(".toolbar-tab-box").height();
				        //设置显示区域高度
				        var cha = fullHeight - topHeight-10;
				        $("#toolbar-area").css('height', cha);
				      });
				      $(window).trigger('resize');
                }else if(toolbarId == 'toolbar-access'){  //安装权限
                	$("#_securityDiv").empty();
              		$("#itunesttoolbar-access").empty();
              		initSecGrid2();
				      $(window).resize(function() {
				      	var totalHeight=$("#toolbar-area").height();
				      });
				      $(window).trigger('resize');
                }else if(toolbarId == 'toolbar-equptlist'){//设备清单
					$(window).resize(function() {
						$("#toolbar-equptlist").height($(window).height()-117);
						$("#mainDiv_").height($("#toolbar-equptlist").height());
	      				//$("#listDiv_").height($("#toolbar-equptlist").height()-85);
				      });
				      $(window).trigger('resize');
                  
                }else if (toolbarId == 'toolbar-statistics') {//安装统计
                		$(window).resize(function() {
					      	$("#toolbar-statistics").width($("#toolbar-area").width()-20).height($("#toolbar-area").height());
					      });
					      $(window).trigger('resize');
                }
            }
        });
       return false;
    });
    $(window).resize(function() {
          //计算高度和宽度
        $('#contentDiv').height($('#mainDiv').height());
        //$('#mainDiv').height($(window).height()-50);
        //$('#listDiv').width($('#mainDiv').width());//.height($('#mainDiv').height() - 72);
        $('#maintable').width($(window).width() - 25);
        var fullHeight = $(window).height() - 80;
        //ifram高度显示区域高度
        var topHeight = $(".toolbar-tab-box").height();
        //设置显示区域高度
        var cha = fullHeight - topHeight-10;
        $("#toolbar-area").css('height', cha);
    });
    $(window).trigger('resize');

    //绑定导航click
    $('#navDiv div').bind('click', function() {
        var paramObj = {};
        paramObj.navIndex = $(this).attr('navIndex');
        paramObj.mesPage=1;
        paramObj.deviceType = deviceType;
        var src = './w?sid=' + encodeURIComponent($('#sid').val()) + '&cmd=CONSOLE_BYOD_MAM_MOBILEPORTAL_PAGE' + '&param=' + encodeURIComponent(awsui.encode(paramObj));
        window.location.href = src;
    });
    //初始化导航选中状态
    $('#navDiv div').each(function(){
        if($(this).attr('navIndex')==navIndex){
            $(this).addClass('active').siblings().removeClass('active');
        }
    });
    //注册搜索监听
	Portal.init();
	setTimeout(function(){
		if($("div[class='nav active']").attr('navIndex')==2){
    		var appIdAndlogId=$("#appIdandLogId").val();
    		if(appIdAndlogId){
    			$("#errorinfo").remove();
    			$("#imcenter").remove();
    			Portal.setRead(appIdAndlogId);    			
    		}
	     }	
	},500);
	
	//添加隔行变色
	BYODUtil.changeTableColor("innerTable");
	BYODUtil.changeTableColor("innerTableInfo");
	$("body").css("height",$("#mainDiv").height());
	$('#OS').on("change",function(){
        Portal.searchJob();
    });
    $('#SE').on("change",function(){
         Portal.searchJob();
    });
});
   


var currentPage=1;
var Portal = {
	init:function(){
		jQuery( "#searchText" ).combobox({
			source: "./w?sid="+encodeURIComponent($('#sid').val())+"&cmd=CONSOLE_ADMIN_MAM_APPLIST_APPNAMES",
			listHeight:220,
			autoFocus:false,
			trigger:false,
			select: function( event, ui ){
				Portal.serarchInstalledApp(ui.value);
			}
		});
		//注册回车事件
		jQuery("#searchText").bind("keydown",function(event){
			if(event.keyCode==13){
				return false;
			}
			setTimeout(function(){
				Portal.serarchInstalledApp();
			},100);
		});
	},
	//搜索本地已安装的应用
	serarchInstalledApp:function(mykey){
		var key=jQuery("#searchText").val();
		if(mykey){
			key=mykey;
		}
		jQuery("#listDiv table tr").each(function(i){
			var tr=jQuery(this);
			var appName=jQuery(this).children(".list.name").text();
			appName=appName.toLocaleLowerCase();
			key=key.toLocaleLowerCase();
			if(appName.indexOf(key)>-1){
				tr.show();
			}else{
				tr.hide();
			}
		});
	},
AddNecessaryAppList:function(){
	var deviceType = $("#SE").val();
	var osType = $("#OS").val();
	FrmDialog.open({
        	title:"添加必备应用",
        	url:"./w?sid="+encodeURIComponent($('#sid').val())+"&cmd=CONSOLE_BYOD_MAM_NECESSARYAPP_ADD_PAGE&deviceType="+deviceType+"&osType="+osType,
        	width:700,
        	height:350,
        	id:"addnecessaryappdlgid",
        	buttons:[{
	 			text : '添加',
	 			cls:"blue",
	 			handler : function(){
	 				var selectedappIds = [];
					FrmDialog.$('.awsui-checkbox').each(function(){
						if($(this).prop('checked')){
							var selectedvalue = $(this).val();
							if(selectedvalue!='on')
							  selectedappIds.push(selectedvalue);
						}
					});
					//selectedappIds.splice(0,1);
					if(selectedappIds.toString()!=""){
	 				// 保存数据方法开始
						$.post('./jd?sid='+encodeURIComponent($('#sid').val())+'&cmd=console_byod_mam_necessary_add_app', 
								{"appIds": selectedappIds.toString(),"deviceType":deviceType,"osType":osType}, 
								function(responseObject) {
									if (responseObject['result'] == 'ok') {
       									$("#innerTable").html(responseObject['data']['htmlList']);
                                        window.location.reload();
										$.simpleAlert("添加成功", 'ok');
										FrmDialog.close();
									} else {
										$.simpleAlert(responseObject['msg'], responseObject['result']);
									}
								}, 'json');
								//保存数据方法结束
							}else{
								$.simpleAlert("没有可添加的必备应用", 'info');
							}
				}
	 		},{
	 			text : '关闭',
	 			handler : function(){
	 				FrmDialog.close();
	 			}
	 		}]
		});
		},
	searchJob:function (){
   		var os =$("#OS").val();
   		var se=$("#SE").val(); 
   		var params={};
		params.sid=encodeURIComponent($('#sid').val());
		params.cmd="CONSOLE_BYOD_MAM_NECESSARYAPP_LIST_SEARCH";
		params.os=os;
		params.se=se;
		BYODUtil.doAjax(params,function(data){
				$("#innerTable").html(data);
				var innercontent=$("#innerTable").html();
				 if(innercontent==""||innercontent.indexOf("awsui-message-page")>0){
                     $("#innerTable").css("height","100%");
                     $("#listDiv").find(".awsui-message-page").remove();
				 	$("#innerTable").html("<div class='awsui-message-page' style='width:100%;position: fixed;top: 65%;height: 50%;margin-top: -12%;'><div class='content'><span class='icon' message-type='no_content'><img src='../commons/js/jquery/themes/default/ui/images/messagePage/no_content.png' ></span><span class='title'>无数据</span></div></div>");
				 }else{
                     $("#innerTable").css("height","");
				 }
		});
	},
    removeApp:function(id,src,appName){
    	$("#appIdDiv").html(appName);
		$("#appImg").attr("src", src);
    	$("#textMes").html("确定从必备应用移走吗？");
		$("#confirmDialog").dialog({
			title:"提示",
			buttons:[
					{
						text:'确定',
						cls:"blue",
						handler:function(){ 
					    	var os =$("#OS").val();
					   		var se=$("#SE").val(); 
							var params={};
							params.sid=encodeURIComponent($('#sid').val());
							params.cmd="CONSOLE_BYOD_MAM_APPLICATION_LIST_DELETE";
							params.id=id;
							params.os=os;
							params.se=se;
							BYODUtil.doAjax(params,function(data){
									$("#innerTable").html(data);
                                	window.location.reload();
									$.simpleAlert("移除成功","ok",2000);
							});
							$("#confirmDialog").dialog("close");
						}
					},
					{
						text:'取消',
						handler:function(){
							$("#confirmDialog").dialog("close");
						}
					}
				],
				buttonAlign:"center"
		});
	},
	moveRecommendAppLocaction: function (id,mycmd) {
		var os =$("#OS").val();
   		var se=$("#SE").val(); 
		var params={};
		params.sid=encodeURIComponent($('#sid').val());
		params.cmd=mycmd;
		params.id=id;
		params.osType=os;
		params.deviceType=se;
		BYODUtil.doAjax(params,function(data){
				$("#innerTable").html(data);
		});
	},
	showDetail : function(appId,appName,isAnimate,tabId) {
        $('#mainDiv').hide();
        $('#detailDiv').show();
        $("#searchText2").val("");
        if(isAnimate){
        	$($('#detailDiv')[0]).effect('slide', {}, 500);
			$($('#mainDiv')[0]).hide();
        }
        $("#tit").text(appName);
        $("#appId").val(appId);
        // 默认加载概览tab
        if(tabId){
			$('li[toolbarId=toolbar-basicinfo]').trigger('click',[appId]);
        }
        $('#detailDiv').css("zIndex",9998);
    },
	 showList : function() {
        $('#detailDiv').hide();
        $('#mainDiv').show();
        $($('#mainDiv')[0]).effect('slide', {}, 500);
        $("#searchText").val("");
        Portal.searchJob();
    },	
    	//刷新grid
	refreshGrid:function(){
		Portal.loadGridData();
	},
	//装载grid的数据
	loadGridData:function(){
		var params={};
		params.sid=encodeURIComponent($('#sid').val());
		params.cmd="CONSOLE_BYOD_MAM_NECESSARYAPPLICATION_LIST_GRIDEDATA";
		BYODUtil.doAjax(params,function(r){
				var data=r.data;
				$("#innerTable").html(data.html);
				BYODUtil.changeTableColor("innerTable");
				//$("#tableDiv").css("height",$("#listDiv").height()-60);
		},"json","./jd");
	},
	  unload:function(appUniqueId){
	  	$("#textMes").html("确定卸载吗？");
		$("#confirmDialog").dialog({
			title:"提示",
			buttons:[
					{
						text:'确定',
						cls:"blue",
						handler:function(){ 
					    	var mes="";
							$.simpleAlert("正在执行操作,请稍后...", "loading", "no", {model:true});
							var params={};
							params.sid=encodeURIComponent($('#sid').val());
							params.cmd="CONSOLE_BYOD_MAM_APPLICATION_LIST_UNINSTALL";
							params.appUniqueId=appUniqueId;
							BYODUtil.doAjax(params,function(r){
								var data=r.data;
								var result=r.result;
								var status=data.status;
								 $.mask("close");
								 $.simpleAlert("close");
								if(status=="ok"){
									$.simpleAlert(mes+"卸载成功",result,time);
									//更新当前数据
									Portal.refreshDetial(appId);
								}
							},"json","./jd");
								$("#confirmDialog").dialog("close");
							}
						},
						{
							text:'取消',
							handler:function(){
								$("#confirmDialog").dialog("close");
							}
						}
					],
				buttonAlign:"center"
		});
		
   },
   	//刷新grid
	refreshDetial:function(appId){
		$('li[toolbarId=toolbar-equptlist]').trigger('click',[appId]);
	},
 
};
