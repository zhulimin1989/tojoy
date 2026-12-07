/**
 * 2013-12-23
 * CC主框架JS，主框架为一个TAB Panel组件
 */
var serviceid = 'servicelist';
var ccTabs;
$(function(){
	$(window).layout({
        head:{
            show:false
        },
        bottom:{
            show:false
        },
        left:{
            target:"#left",
            title:"连接中心",
            showCloseIcon:false
        },
        right:{
            target:"#right"
        },
        separater:{
            target :"#simple-layout-separater"
        }
    });
	ccTabs = awsui.tabs.init($("#awsui-tabs"),{contentPanel:$("#awsui-tabs-content")});
	initServiceTab();
	initCanvas();
	selType('jdbc','Database','d1');
	ApplicationManagement.init();
	initCompEvent();
});

function initCompEvent(){
	$(".div-type").hover(function(){
		$(this).parent().addClass("awsui-boxs");
	},function(){
		$(this).parent().removeClass("awsui-boxs");
	});
}

/**
 * 欢迎页Tab
 */
function initServiceTab(){
    var setting = {
            item: {
                title: "列表",
                index: serviceid
            },
            contextMenu: true,
            contextMenuTarget: "contextMenu1",
            close: false
     };
    
    var tabUrl = "./w?sid=" + sid + "&cmd=CONSOLE_I_CC_SERVICE_LIST";
    $("<iframe index='" + serviceid + "' id='" + serviceid + "' frameborder='0' height='100%' width='100%' class='awsui-layout-iframe' src='" + tabUrl + "'></iframe>").appendTo($("#awsui-tabs-content"));
    ccTabs.addTab(setting);
    
	var ovid = "cc_tab_overview";
    var ov = {
        item:{
            title:"服务接口文档",
            index:ovid
        },
        contextMenu:true,
        contextMenuTarget:"contextMenu1",
        close:false
    };
    ccTabs.addTab(ov, function(){
    	var overviewUrl = "./w?sid=" + sid + "&cmd=CONSOLE_I_CC_OVERVIEW";
    	$("<iframe index='" + ovid + "' id='" + ovid + "' frameborder='0' height='100%' width='100%' class='awsui-layout-iframe' src='" + overviewUrl + "'></iframe>").appendTo($("#awsui-tabs-content"));
	    ccTabs.addTab(setting);
    });
    ccTabs.focusTab(serviceid);
}

/**
 * CC初始化应用名称列表 和分类列表
 */
function initAppAndCategory(){
	var treeNode=ccTree.getSelectedNode();
	var currentAppid="";
	if(treeNode){
		currentAppid  =  treeNode.id;
		if(currentAppid.indexOf("--")>-1){
				currentAppid=currentAppid.split("--")[0];
		}
	}
}
/**
 * 获得所有的分类信息
 */
function initCategroy(appList,appid,appName){
	var ccid = "";
	if (appid == "") {
		appid = appList[0].value;
		appName = appList[0].label;
	}
	$("#appid_select").combobox("option","value",appid);
	$("#appid_select").val(appName);
	var treeNode = ccTree.getSelectedNode();
	if (treeNode) {
		var id = treeNode.id;
		if (id.indexOf("--") > -1) {
			appid = id.split("--")[0];
			ccid = id.split("--")[1];
		}
	}
	var categroyList = getCategoryListByAppId(appid);
	var categroyhtml = "<select id='categroyList' style='width:225px;' class='awsui-select' onchange='initItem()' >";
	for(var i=0;i<categroyList.length;i++){
		var node=categroyList[i];
		var cid=node.id;
		var cname=node.name;
		var pid=node.pid;
		if(pid==undefined){
			if(cid==ccid){
				categroyhtml += "<option value ='"+cid+"' selected='selected'>"+cname+"</option>";
			}else{
				categroyhtml += "<option value ='"+cid+"'>"+cname+"</option>";
			}
		}
	}
	
	categroyhtml += "</select>";
	$("#appCategroyContent").html(categroyhtml);
	initItem();
}

/**
 * 获得该分类下所有子分类信息
 */
function initItem(){
	var appid = "_bpm.platform";
	var ccid = "tech";
	var itemId = "";
	if ($("#appid_select").val()) {
		appid = $("#appid_select").val();
	}
	if ($("#categroyList").val()) {
		ccid = $("#categroyList").val();
	}
	var itmeList = getItemByCategory(appid, ccid);
	var itemHtml = "<select id='itmeList' style='width:225px;' class='awsui-select'>";
	for (var i = 0; i < itmeList.length; i++) {
		var node = itmeList[i];
		var id = node.id;
		var itemName = node.name;
		var pid = node.pid;
		if (pid && ccid.indexOf(pid) > -1) {
			if (itemId == id) {
				itemHtml += "<option value ='" + id + "' selected='selected'>" + itemName + "</option>";
			} else {
				itemHtml += "<option value ='" + id + "'>" + itemName + "</option>";
			}
		}
	}
	itemHtml += "</select>";
	$("#itemContent").html(itemHtml);
	$("#itmeList").customSelect();
}

/**
 * 获得某个app下的分类信息
 */
function getCategoryListByAppId(appid){
	var data = null;
	awsui.ajax.request({
		url : './jd',
		type : 'post',
		async: false,
		data : {
			sid : sid,
			cmd : 'CONSOLE_I_CC_GET_APP_CATEGORYLIST',
			appid : appid
		},
		error : function(XMLHttpRequest, textStatus, errorThrown) {
			$.simpleAlert('网络有问题请求失败','info',2000,{model:true});
			return false;
		},
		success : function(datas, options) {
			data=datas;
		}
	});
	return data;
}

String.prototype.replaceAll = function(reallyDo, replaceWith, ignoreCase) {
    if (!RegExp.prototype.isPrototypeOf(reallyDo)) {
        return this.replace(new RegExp(reallyDo, (ignoreCase ? "gi": "g")), replaceWith);
    } else {
        return this.replace(reallyDo, replaceWith);
    }
}
function getSid() {
	return document.getElementsByName('sid')[0].value;
}

function initCanvas(){
	for (var i = 1; i <= comps.length; i++) {
		var canvas = document.getElementById("myCanvas"+i);
		if(canvas){
			if (canvas.getContext) {
			    var ctx = canvas.getContext('2d');
			    ctx.beginPath(); // 开始路径绘制
			    ctx.moveTo(15, 0); // 设置路径起点，坐标为(20,20)
			    ctx.lineTo(45, 0); // 绘制一条到(45, 0)的直线
			    ctx.lineTo(60, 26); 
			    ctx.lineTo(45,52); 
			    ctx.lineTo(15,52); 
			    ctx.lineTo(0, 26); 
			    ctx.lineTo(15, 0); 
			    ctx.lineWidth = 1.0; // 设置线宽
			    ctx.strokeStyle = "green"; // 设置线的颜色
			    ctx.stroke(); // 进行线的着色，这时整条线才变得可见
			    ctx.closePath();
			}
		}
	}
}

//添加click事件
function selType(param,itemName,d) {
	$(".divimg").removeClass("divimg");
	$(".awsui-boxs-select").removeClass("awsui-boxs-select");
	$("#divimg_" + param).addClass("divimg");
	$("#type").val(param);
	$("#itemName").val(itemName);
	$("#" + d).addClass("awsui-boxs-select");
}

function formatState(state) { // select2的前缀实现方法
    if (!state.id) {
        return state.text;
    }
    var $state = $(
        '<span>' + state.imgs +state.text+ '</span>'
    );
    return $state;
};
var ApplicationManagement = {
		init:function(){
			//初始化搜索框 开始
			awsui.ajax.request({
			    type : "POST",
			    url :  "./w?sid="+frmMain.sid.value+"&cmd=CONSOLE_I_CC_GET_APPNAMES&appName="+'',
			    data : '',
			    dataType:"json",
			    success : function(r) {
				    var options = {
				            placeholder: '请选择一个应用',
				            allowClear: true,
				            data: r,
				            width: 706,
				            templateResult: formatState,
				        };
					$( "#appName").select2(options);
					$('#appName').on('select2:select', function(evt) {
						  $("#appId").val(evt.params.data.id);
					});
					if (targetAppId) {
						$("#appName").val(targetAppId).trigger("change");
						$("#appId").val(targetAppId);
						targetAppId = "";
					}
			    }
			});
		},
		searcherLlistener:function(id,val,callback){
			jQuery( "#"+id).combobox({
				listHeight : 220,
				width : 705,
				source: "./w?sid="+sid+"&cmd=CONSOLE_I_CC_GET_APPNAMES"+"&appName="+val ,
				valueField : 'id',
				select: function( event, ui ){
					$("#appId").val(ui.data.id);
				},
			});
			//注册回车事件
			jQuery("#"+id).bind("keyup",function(event){
				//ApplicationManagement.serarchInstalledApp();
			});
		},
		serarchInstalledApp:function(mykey){
			var key=jQuery("#appName").val();
			if(mykey){
				key=mykey;
			}
			awsui.ajax.request({
			    type : "POST",
			    url :  "./w?sid="+sid+"&cmd=CONSOLE_I_CC_GET_APPNAMES"+"&appName="+key ,
			    data : '',
			    dataType:"json",
			    success : function(r) {
//			    	$( "#appName" ).combobox({
//			    		multiple : false,
//			    		arrow:true,
//			    	    valueField : 'id',
//						source: r,
//			    	    listHeight:220,
//						listWidth:300,
//			    	    trigger:false,
//			    	    select: function( event, ui ){
//							$("#appId").val(ui.data.id);
//						}
//			    	});
			    }
			});
		},
}
