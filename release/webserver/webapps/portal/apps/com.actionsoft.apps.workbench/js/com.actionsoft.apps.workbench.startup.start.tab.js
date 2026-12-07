/**
 * 发起流程TAB页js
 */
//引入js
if (window.navigator.userAgent.indexOf('DingTalk') > -1) {//钉钉jsapi
	document.write('<script type="text/javascript" src="https://g.alicdn.com/dingding/dingtalk-jsapi/2.7.13/dingtalk.open.js"></script>');//钉钉
}
$(document).ready(function() {
	var favoriteData = $("#start_page_favoriteData").text();
	if (typeof (favoriteData)!="undefined" && favoriteData!=null && favoriteData!="") {
		favoriteData = jQuery.parseJSON(favoriteData);
	}
	var start_page_data = $("#start_page_data").text();
	if (typeof (start_page_data)!="undefined" && start_page_data!=null && start_page_data!="") {
		start_page_data = jQuery.parseJSON(start_page_data);
	}
	renderCommonProcessData(favoriteData);
	renderGroupData(start_page_data);
	
	initBox();
	
	cancelFavorite();
	
	openGroupTab();
	
	$(".guess").off('click').on('click',function (e) {
		openGuessSidebar();
	});
	
	if (isManager){
		$(".managerSetting").show();
	}else{
		$(".managerSetting").hide();
	}
	
	$(".managerSetting").off('click').on('click',function (e) {
		var url = "./w?sid="+sid+"&cmd=com.actionsoft.apps.workbench_startup_manage_tab";
		if(isYijingCloud){
			//适配易鲸云页面，修改打开方式为侧边栏
			$.AWSOpen(url, '_blank');
		}else{
			window.open(url);
		}
		
	});
	//刷新缓存
	/*$(".refreshCache").off('click').on('click',function (e) {
		awsui.ajax.request({
			url : "./jd",
			method : "POST",
			data : {
				sid : sid,
				cmd : "com.actionsoft.apps.workbench_startup_refresh_cache"
			},
			ok : function(r) {
			
			},
			err:function(r){
				alert("server exception!");
			}
		});
	});*/
	//box宽度
	$(window).resize(function () {
		$(".startupbox").width(processGroupUtil.initBoxWidth());
	});
	$(window).trigger('resize');
});

//取消收藏
function cancelFavorite() {
	$("#favoriteDataContainer").find(".awsui-public-box-icon").each(function (index,ele) {
		$(ele).off('click').on('click',function (e) {
			var options = {
				title : 提示,
				content:确定从常用流程中移除吗,
				onConfirm: function(){
					var id = $(ele).parent().attr("id");
					//var name = $(ele).parent().find(".favorite_name").text();
					var pjson = {};
					pjson.processDefId=id;
					//pjson.processName=name;
					//pjson.url= $(ele).parent().attr("url");
					//pjson.helpUrl= $(ele).parent().attr("helpUrl");
					//TODO icon等
					//发送ajax请求，返回的结果是未被收藏的流程，重新渲染侧边栏内容
					awsui.ajax.request({
						url : "./jd",
						method : "POST",
						data : {
							sid : sid,
							cmd : "com.actionsoft.apps.workbench_startup_favorite_cancel",
							data:JSON.stringify(pjson)
						},
						ok : function(r) {
							var favoriteData = r.data.favoriteData;
							renderCommonProcessData(favoriteData);
							initBox();
							processGroupUtil.initBoxEvent();
							cancelFavorite();
							openGroupTab();
						},
						err:function(r){
							alert("server exception!");
						}
					});
				},
				onCancel : function(){
				}
			};
			$.confirm(options);
			
			
			//阻止冒泡
			e.preventDefault();
			e.stopPropagation();
		});
	});
}
/**
 * 打开猜一猜侧边栏
 */
function openGuessSidebar(){
	parent.$('.awsui-sidebar').remove();//Bug #51653
	var num=0;
	parent.$.openSidebar({
		url : './w?sid=' + sid + '&cmd=com.actionsoft.apps.workbench_startup_get_guessdata&num='+num,
		title : "",
		closeText : "收起",
		width : "40%",
		isMode : true,
		topZone: 'show',
		color : "#ffffff",
		duration : "slow",
		iframeId: 'guess_sidebar_frameId',
		buttons: [
			{
				id: "guess",
				text: "<div style='width:90px;height:40px;line-height: 40px;cursor:pointer;border:none;'>"+猜一猜+"<i class='awsui-iconfont' style='font-size: 13px;padding-left: 5px;'>&#xe839;</i></div>",
				display: true,
				click: function () {
					num++;
					if (num>=3){
						num=0;
					}
					window.parent.$("#guess_sidebar_frameId").attr("src",'./w?sid=' + sid + '&cmd=com.actionsoft.apps.workbench_startup_get_guessdata&num='+num);
				}
			}
		],
		complete : function() {
			$(".awsui-sidebar-button").css("float","left");
		}
	});
}


function getGuessData(num) {
	//发送ajax请求，返回的结果是未被收藏的流程，重新渲染侧边栏内容
	awsui.ajax.request({
		url : "./jd",
		method : "POST",
		data : {
			sid : sid,
			cmd : "com.actionsoft.apps.workbench_startup_get_guessdata",
			num:num
		},
		ok : function(r) {
			var favoriteData = r.data.favoriteData;
			renderCommonProcessData(favoriteData);
			initBox();
			processGroupUtil.initBoxEvent();
			cancelFavorite();
			openGroupTab();
		},
		err:function(r){
			alert("server exception!");
		}
	});
}
/**
 * 渲染常有流程板块
 */
function renderCommonProcessData(favoriteData) {
	var container = $("#favoriteDataContainer");
	container.empty();
	var len = favoriteData.length;
	if (len>0){
		container.show();
		$("#nofavorite_content").hide();
		for(var p=0;p<len;p++){
			var model = favoriteData[p];
			var iconModel = model.icon;
			var iconFont = "&#xe665;";
			var bgcolor = "#4A90E2";
			if (typeof (iconModel)!="undefined"){
				iconFont = iconModel.iconFont;
				bgcolor = iconModel.bgcolor;
			}
			var box = $('<div class="awsui-layout-box awsui-public-box startupbox favorite" id="'+model.processDefId+'" url="'+model.url+'" ></div>');
			var box_main = $('<div class="awsui-public-box-main"></div>');
			var box_favorite_iconfont = $('<div class="favorite_iconfont process_radius"></div>');
			var box_favorite_iconfont_i = $('<i class="awsui-iconfont iconfont_size_17">'+iconFont+'</i>');
			box_favorite_iconfont.css("background-color",bgcolor);
			var box_favorite_processname = $('<div class="favorite_processname"></div>');
			var name = $('<div class="favorite_name">'+model.processNameOfVersion+'</div>');
			//var desc = $('<div class="favorite_desc">这里是流程描述流程描述这里是流程描述流程描述这里是流程描述流程描述这里是流程描述流程描述</div>');
			var box_help_tools = $('<div class="help_tools" title="'+流程说明+'" processDefId="'+model.processDefId+'"  docUrl="'+model.helpUrl+'"></div>');
			var box_help_tools_i = $('<i class="awsui-iconfont">&#xe80b;</i>');
			box_favorite_iconfont.append(box_favorite_iconfont_i);
			box_main.append(box_favorite_iconfont).append(box_favorite_processname.append(name));//.append(desc));
			box.append(box_main).append(box_help_tools.append(box_help_tools_i));
			container.append(box);
		}
	} else {
		container.hide();
		$("#nofavorite_content").show();
	}
}


/**
 * 渲染流程分组板块
 */
function renderGroupData(start_page_data) {
	var container = $("#groupDataContainer");
	container.empty();
	for(var p=0;p<start_page_data.length;p++){
		var model = start_page_data[p];
		var iconModel = model.icon;
		var iconFont = "&#xe614;";
		var bgcolor = "#3CA772";
		if (typeof (iconModel)!="undefined"){
			iconFont =iconModel.iconFont;
			bgcolor = iconModel.bgcolor;
		}
		var box = $('<div class="awsui-layout-box awsui-public-box groupbox" id="'+model.groupId+'"></div>');
		var box_main = $('<div class="awsui-public-box-main"></div>');
		var box_group_iconfont = $('<div class="awsui-public-box-title pgroup_iconfont "></div>');
		var box_group_iconfont_i = $('<i class="awsui-iconfont iconfont_size_big">'+iconFont+'</i>');
		box_group_iconfont.css("background-color",bgcolor);
		var name = model.groupName;
		var processData=model.datas;
		var processCount = 0;
		if (typeof (processData)!="undefined") {
			processCount = processData.length;
		}
		
		var box_group_name = $('<div class="awsui-public-box-content pgroup_info">'+name+'</div>');
		
		var box_group_processnum = $('<div class="pgroup_processnum">('+processCount+')</div>');
		
		
		box_group_iconfont.append(box_group_iconfont_i);
		box_main.append(box_group_iconfont).append(box_group_name).append(box_group_processnum);
		box.append(box_main);
		//分类名称为空并且分类下没有流程的，在发起流程tab页面不显示
		if (name!=""&&processCount>0){
			container.append(box);
		}
	}
}


/**
 * 初始化box
 */
function initBox() {
	//初始化常用流程box，显示星标
	processGroupUtil.initBox($(".startupbox"),{
		width:processGroupUtil.initBoxWidth(),
		height:100,
		icon:"&#xe816;",
		color:"#FFB800",
		fontSize:18
	});
	$(".startupbox").find(".icon-position").attr("title","取消常用");
	//初始化分组box，方形
	processGroupUtil.initBox($(".groupbox"),{
		width:110,
		height:150
	});
	processGroupUtil.initBoxEvent();
}


/**
 * 点击分组打开新tab显示该分组下的流程
 */
function openGroupTab() {
	$(".groupbox").each(function (index,ele) {
		var target = $(ele);
		var groupId = target.attr("id");
		var groupName = target.find('.pgroup_info').text();
		target.off('click').on('click',function (e) {
			appendGroupTab(groupId,groupName);
			e.preventDefault();
			e.stopPropagation();
		})
	});
}

/**
 * 追加分组TAB
 * @param index
 * @param groupName
 */
function appendGroupTab(index,groupName) {
	var url = "./w?sid="+sid+"&cmd=com.actionsoft.apps.workbench_startup_open_group_page&groupId="+index;
	window.parent.appendTab([{index : index,title : groupName,isClose:true}]);
	if (window.parent.$(".awsui-layout-iframe[name="+index+"]").length==0)
	window.parent.$("#start_tabs_content").append($("<iframe id='"+index+"' name='"+index+"' index='"+index+"' class='awsui-layout-iframe' frameborder=0 src='"+url+"'></iframe>"));
	var obj = window.parent.tabs_start.getTabItem(index).trigger("click");
	parent.$.simpleAlert(正在加载,"loading");
	window.parent.tabs_start.focusTab(obj);
	setTimeout('parent.$.simpleAlert("close")',1000);
	//window.parent.$(".startup_search").hide();
}