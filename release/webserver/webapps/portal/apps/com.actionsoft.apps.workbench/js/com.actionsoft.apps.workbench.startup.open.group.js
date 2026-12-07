/**
 * 分组TAB页js
 */
//引入js
if (window.navigator.userAgent.indexOf('DingTalk') > -1) {//钉钉jsapi
	document.write('<script type="text/javascript" src="https://g.alicdn.com/dingding/dingtalk-jsapi/2.7.13/dingtalk.open.js"></script>');//钉钉
}
$(document).ready(function() {
	var tab_page_data = $("#tab_page_data").text();
	if (typeof (tab_page_data)!="undefined" && tab_page_data!=null && tab_page_data!="") {
		tab_page_data = jQuery.parseJSON(tab_page_data);
	}
	renderProcessData(tab_page_data);
	processGroupUtil.initBoxEvent();
	//box宽度
	$(window).resize(function () {
		$(".startupbox").width(processGroupUtil.initBoxWidth());
	});
	$(window).trigger('resize');
});

/**
 * 渲染该分组下的所有流程
 */
function renderProcessData(tab_page_data) {
	var container = $("#processDataContainer");
	container.empty();
	for(var p=0;p<tab_page_data.length;p++){
		var model = tab_page_data[p];
		var iconModel = model.icon;
		var iconFont = "&amp;#xe665;";
		var bgcolor = "#4A90E2";
		if (typeof (iconModel)!="undefined"){
			iconFont =iconModel.iconFont;
			bgcolor = iconModel.bgcolor;
		}
		
		var isFavorite = model.isFavorite;
		var box = $('<div class="awsui-layout-box awsui-public-box startupbox " id="'+model.processDefId+'" url="'+model.url+'"></div>');
		var box_main = $('<div class="awsui-public-box-main"></div>');
		
		var box_favorite_iconfont = $('<div class="favorite_iconfont process_radius" bgcolor="'+bgcolor+'" ifont="'+iconFont+'"></div>');
		var box_favorite_iconfont_i = $('<i class="awsui-iconfont iconfont_size_17">'+iconFont+'</i>');
		var box_favorite_processname = $('<div class="favorite_processname"></div>');
		var name = $('<div class="favorite_name">'+model.processNameOfVersion+'</div>');
		//var desc = $('<div class="favorite_desc">这里是流程描述流程描述这里是流程描述流程描述这里是流程描述流程描述这里是流程描述流程描述</div>');
		var box_help_tools = $('<div class="help_tools" title="'+流程说明+'" processDefId="'+model.processDefId+'"  docUrl="'+model.helpUrl+'"></div>');
		var box_help_tools_i = $('<i class="awsui-iconfont">&#xe80b;</i>');
		box_favorite_iconfont.css("background-color", bgcolor);
		box_favorite_iconfont.append(box_favorite_iconfont_i);
		box_main.append(box_favorite_iconfont).append(box_favorite_processname.append(name));//.append(desc));
		box.append(box_main).append(box_help_tools.append(box_help_tools_i));
		container.append(box);
		//box的宽度
		if (isFavorite=="1"){
			box.addClass("favorite");
			//初始化被收藏的流程box，显示星标
			processGroupUtil.initBox(box,{width:processGroupUtil.initBoxWidth(),height:100,icon:"&#xe816;",color:"#FFB800",fontSize:18});
			box.find(".icon-position").attr("title","取消常用");
		}else{
			//初始化没有收藏的流程box
			processGroupUtil.initBox(box,{width:processGroupUtil.initBoxWidth(),height:100,icon:"&#xe816;",color:"#E2E2E2",fontSize:18});
			box.find(".icon-position").attr("title","设置常用");
		}
	}

	//box事件
	processGroupUtil.initBoxEvent();
	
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
				$.confirm(options);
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

