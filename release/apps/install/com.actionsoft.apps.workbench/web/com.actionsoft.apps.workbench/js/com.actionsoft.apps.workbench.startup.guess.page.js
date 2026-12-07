//引入js
if (window.navigator.userAgent.indexOf('DingTalk') > -1) {//钉钉jsapi
	document.write('<script type="text/javascript" src="https://g.alicdn.com/dingding/dingtalk-jsapi/2.7.13/dingtalk.open.js"></script>');//钉钉
}
$(document).ready(function() {
	var guessData = $("#start_page_guessData").text();
	if (typeof (guessData) != "undefined" && guessData != null && guessData != "") {
		guessData = jQuery.parseJSON(guessData);
	}
	
	renderGuessContent(guessData)
});


/**
 * 渲染猜一猜侧边栏内容
 */
function renderGuessContent(guessData) {
	var container = $("#guess_sidebar_content");
	container.empty();
	var  len =  guessData.length;
	if (len>10){
		len = 10;
		$("#no_content").hide();
	}
	if (len==0){
		$("#no_content").show();
		return false;
	}
	for(var p=0;p<len;p++){
		var model = guessData[p];
		var iconModel = model.icon;
		var iconFont = "&amp;#xe665;";
		var bgcolor = "#4A90E2";
		if (typeof (iconModel)!="undefined"){
			iconFont =iconModel.iconFont;
			bgcolor = iconModel.bgcolor;
		}
		var isFavorite = model.isFavorite;
		var box = $('<div class="awsui-layout-box awsui-public-box guessbox" id="'+model.processDefId+'" url="'+model.url+'" helpUrl="'+model.helpUrl+'"></div>');
		
		var box_main = $('<div class="awsui-public-box-main"></div>');
		var box_favorite_iconfont = $('<div class="favorite_iconfont process_radius" bgcolor="'+bgcolor+'" ifont="'+iconFont+'"></div>');
		var box_favorite_iconfont_i = $('<i class="awsui-iconfont iconfont_size_17">'+iconFont+'</i>');
		box_favorite_iconfont.css("background-color",bgcolor);
		var box_favorite_processname = $('<div class="favorite_processname"></div>');
		var name = $('<div class="favorite_name">'+model.processNameOfVersion+'</div>');
		var desc = $('<div class="favorite_desc">这里是流程描述流程描述这里是流程描述流程描述这里是流程描述流程描述这里是流程描述流程描述</div>');
		var box_help_tools = $('<div class="help_tools" title="'+流程说明+'" processDefId="'+model.processDefId+'" docUrl="'+model.helpUrl+'"></div>');
		var box_help_tools_i = $('<i class="awsui-iconfont iconfont_size_16">&#xe80b;</i>');
		box_favorite_iconfont.append(box_favorite_iconfont_i);
		box_main.append(box_favorite_iconfont).append(box_favorite_processname.append(name));//.append(desc));
		box.append(box_main).append(box_help_tools.append(box_help_tools_i));
		container.append(box);
		
		if (isFavorite=="1"){
			box.addClass("favorite");
			//初始化被收藏的流程box，显示星标
			processGroupUtil.initBox(box,{width:'92%',height:100,icon:"&#xe816;",color:"#FFB800",fontSize:18});
			box.find(".icon-position").attr("title","取消常用");
		}else{
			//初始化没有收藏的流程box
			processGroupUtil.initBox(box,{width:'92%',height:100,icon:"&#xe816;",color:"#E2E2E2",fontSize:18});
			box.find(".icon-position").attr("title","设置常用");
		}
	}
	
	
	
	//box事件
	$(".guessbox").each(function (index,ele) {
		var target = $(ele);
		//processGroupUtil.boxClick(target);
		processGroupUtil.isShowHelp(target);
		processGroupUtil.helpClickEvent(target);
	});
	
	
	//点击收藏
	container.find(".awsui-public-box-icon").each(function (index,ele) {
		$(ele).off('click').on('click',function (e) {
			var id = $(ele).parent().attr("id");
			var pjson = {};
			pjson.processDefId=id;
			if($(ele).parent().hasClass("favorite")){
				var options = {
					title : 提示,
					content:确定从常用流程中移除吗,
					onConfirm: function(){
						//发送ajax请求，返回的结果是未被收藏的流程，重新渲染侧边栏内容
						awsui.ajax.request({
							url : "./jd",
							method : "POST",
							data : {
								sid : sid,
								cmd : "com.actionsoft.apps.workbench_startup_favorite_save",
								data:JSON.stringify(pjson)
							},
							ok : function(r) {
								var favoriteData = r.data.favoriteData;
								//查询父页面所在窗口
								var rightContentFrames = window.parent.$(".awsui-layout-iframe[name=Start_Process_Page_0]");
								//刷新列表
								rightContentFrames[0].contentWindow.renderCommonProcessData(favoriteData);
								//初始化box
								rightContentFrames[0].contentWindow.initBox();
								//取消收藏
								rightContentFrames[0].contentWindow.cancelFavorite();
								rightContentFrames[0].contentWindow.openGroupTab();
								$(ele).find(".awsui-iconfont").css("color","#E2E2E2");
								$(ele).parent().removeClass("favorite");
							},
							err:function(r){
							}
						});
					},
					onCancel : function(){
					}
				};
				parent.$.confirm(options);
			}else{
				var count = window.parent.$(".awsui-layout-iframe[name=Start_Process_Page_0]")[0].contentWindow.$("#favoriteDataContainer").find(".startupbox").length;
				if (count>=12){
					parent.$.simpleAlert(最多设置12条常用流程);
					return false;
				}
				
				awsui.ajax.request({
					url : "./jd",
					method : "POST",
					data : {
						sid : sid,
						cmd : "com.actionsoft.apps.workbench_startup_favorite_save",
						data:JSON.stringify(pjson)
					},
					ok : function(r) {
						var favoriteData = r.data.favoriteData;
						//查询父页面所在窗口
						var rightContentFrames = window.parent.$(".awsui-layout-iframe[name=Start_Process_Page_0]");
						//刷新列表
						rightContentFrames[0].contentWindow.renderCommonProcessData(favoriteData);
						//初始化box
						rightContentFrames[0].contentWindow.initBox();
						//取消收藏
						rightContentFrames[0].contentWindow.cancelFavorite();
						rightContentFrames[0].contentWindow.openGroupTab();
						$(ele).find(".awsui-iconfont").css("color","#FFB800");
						$(ele).parent().addClass("favorite");
					},
					err:function(r){
					}
				});
			}
			//阻止冒泡
			e.preventDefault();
			e.stopPropagation();
		});
	});
}
