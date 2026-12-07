$(document).ready(function() {
    $(window).resize(function() {
        $('#mainDiv').height($(window).height() - 49);
        $('#contentDiv_').width($('#mainDiv').width()-8).height($('#mainDiv').height()-80);
        $('#navDiv,#listContentDiv').height($('#contentDiv_').height());
        $('#listContentDiv').width($('#contentDiv_').width() - $('#navDiv').width() - 26);
        if(navIndex == '1'){
            $('#listDiv').height($('#listContentDiv').height()-5);
             $('#listContentDiv').width($('#contentDiv_').width() - $('#navDiv').width() - 22);
        }else if(navIndex == '2'){
            $('#listDiv').height($('#listContentDiv').height());
             $('#listContentDiv').width($('#contentDiv_').width() - $('#navDiv').width() - 27);
        }
    });
    $(window).trigger('resize');

    //绑定导航click
    $('#navDiv div').bind('click', function() {
        var paramObj = {};
        paramObj.navIndex = $(this).attr('navIndex');
        paramObj.mesPage=1;
        var src = './w?sid=' + encodeURIComponent($('#sid').val()) + '&cmd=CONSOLE_BYOD_MDM_GENERAL_VIEW' + '&param=' + encodeURIComponent(awsui.encode(paramObj));
        window.location.href = src;
        
    });
    //初始化导航选中状态
    $('#navDiv div').each(function(){
        if($(this).attr('navIndex')==navIndex){
            $(this).addClass('active').siblings().removeClass('active');
        }
    });
    //注册搜索监听
	Dashboard.init();
	setTimeout(function(){
		if($("div[class='nav active']").attr('navIndex')==2){
    		var appIdAndlogId=$("#appIdandLogId").val();
    		if(appIdAndlogId){
    			$("#errorinfo").remove();
    			$("#imcenter").remove();
    			Dashboard.setRead(appIdAndlogId);    			
    		}
	     }	
	},500);
	
	//添加隔行变色
	BYODUtil.changeTableColor("innerTable");
	BYODUtil.changeTableColor("innerTableInfo");
	$("body").css("height",$("#mainDiv").height());
});

var currentPage=1;
var Dashboard = {
	init:function(){
		jQuery( "#searchText" ).combobox({
			source: "./w?sid="+sid+"&cmd=CONSOLE_ADMIN_AMC_DASHBOARD_APPNAMES",
			listHeight:220,
			autoFocus:false,
			trigger:false,
			select: function( event, ui ){
				Dashboard.serarchInstalledApp(ui.value);
			}
		});
		//注册回车事件
		jQuery("#searchText").bind("keydown",function(event){
			if(event.keyCode==13){
				return false;
			}
			setTimeout(function(){
				Dashboard.serarchInstalledApp();
			},100);
				//return false;
			//}
		});
	},
	// showDetail : function(appId,appName,isAnimate,appStore,isShowDetail,mesCount,tabId) {
		// alert("jksdjfk");
        // $('#mainDiv').hide();
        // $('#detailDiv').show();
        // $("#searchText2").val("");
        // if(isAnimate){
        	// $($('#detailDiv')[0]).effect('slide', {}, 500);
			// $($('#mainDiv')[0]).hide();
        // }
        // $("#tit").text(appName);
        // $("#appId").val(appId);
        // // 默认加载概览tab
        // if(tabId){
			// $("#"+tabId).trigger('click',[appId]);      	
        // }else{
        	// $('li[toolbarId=toolbar-basicinfo]').trigger('click',[appId]);
        // }
//         
        // $('#detailDiv').css("zIndex",9998);
        // setTimeout(function(){
        	// $("#searchText_menu").css("display","none");
        // },10);
// 
    // },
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
	//查看和管理应用授权许可
	viewAndManageApplicationLicense:function(){
		Dashboard.skip(7);
	},
	showList:function(){
		Dashboard.skip(2);
	},
	  show : function() {
        $('#detailDiv').hide();
        $('#mainDiv').show();
        $($('#mainDiv')[0]).effect('slide', {}, 500);
        $("#searchText").val("");
        Dashboard.refreshGrid();
        //return;
    },	
    		//app操作方法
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
			mes="删除";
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
				//Dashboard.updateWarningHandled();
				Dashboard.refreshGrid();
			}else{
				if(data.error){
					$.simpleAlert(data.error, result, time);
				}
			}
		},"json","./jd");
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
	//刷新grid
	refreshGrid:function(){
		Dashboard.loadGridData();
	},
	//数据擦除
	dataErasure:function(deviceId,appName,warningId){
		$("#textMes").html(appName+"确定擦除吗？");
		$("#confirmDialog").dialog({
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
	//删除
	deleteDevice:function(deviceId,appName,warningId){
		$("#textMes").html(appName+"确定删除吗？");
		$("#confirmDialog").dialog({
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
