/**
 * 发起流程TAB页js
 */
//引入js
if (window.navigator.userAgent.indexOf('DingTalk') > -1) {//钉钉jsapi
	document.write('<script type="text/javascript" src="https://g.alicdn.com/dingding/dingtalk-jsapi/2.7.13/dingtalk.open.js"></script>');//钉钉
}
$(document).ready(function() {
	var searchResult = $("#start_page_searchResult").text();
	if (typeof (searchResult)!="undefined" && searchResult!=null && searchResult!="") {
		searchResult = jQuery.parseJSON(searchResult);
	}
	var groupArr = searchResult.groupData;
	var processArr = searchResult.processData;
	
	if (groupArr.length==0&&processArr.length==0){
		$("#nofavorite_content").show();
		$(".commonPanel,.allPanel").hide();
	}else{
		renderCommonProcessData(processArr);
		renderGroupData(groupArr);
		
		
		openGroupTab();
		var searchKey = $("#startup_searchkey").val();
		highlight(searchkey);
	}
	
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
					var name = $(ele).parent().find(".favorite_name").text();
					var pjson = {};
					pjson.processDefId=id;
					pjson.processName=name;
					pjson.url= $(ele).parent().attr("url");
					pjson.helpUrl= $(ele).parent().attr("helpUrl");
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
							console.log(r);
							var favoriteData = r.data.favoriteData;
							renderCommonProcessData(favoriteData);
							cancelFavorite();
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
 * 渲染常有流程板块
 */
function renderCommonProcessData(processArr) {
	var container = $("#searchProcessDataContainer");
	container.empty();
	var len = processArr.length;
	if (len>0){
		$(".commonPanel").show();
		$("#nofavorite_content").hide();
		for(var p=0;p<len;p++){
			var model = processArr[p];
			var isFavorite = model.isFavorite;
			var iconFont = model.icon.iconFont;
			if (typeof(iconFont)=="undefined"){
				iconFont = "&#xe665;";
			}
			var box = $('<div class="awsui-layout-box awsui-public-box startupbox" id="'+model.processDefId+'" url="'+model.url+'"></div>');
			var box_main = $('<div class="awsui-public-box-main"></div>');
			var box_favorite_iconfont = $('<div class="favorite_iconfont process_radius"></div>');
			var box_favorite_iconfont_i = $('<i class="awsui-iconfont iconfont_size_17">'+iconFont+'</i>');
			box_favorite_iconfont.css("background-color",(typeof (model.icon.bgcolor)=="undefined")?"#4A90E2":model.icon.bgcolor);
			var box_favorite_processname = $('<div class="favorite_processname"></div>');
			var name = $('<div class="favorite_name highlightdiv">'+model.processNameOfVersion+'</div>');
			//var desc = $('<div class="favorite_desc">这里是流程描述流程描述这里是流程描述流程描述这里是流程描述流程描述这里是流程描述流程描述</div>');
			var box_help_tools = $('<div class="help_tools" title="'+流程说明+'" processDefId="'+model.processDefId+'"  docUrl="'+model.helpUrl+'"></div>');
			var box_help_tools_i = $('<i class="awsui-iconfont">&#xe80b;</i>');
			box_favorite_iconfont.append(box_favorite_iconfont_i);
			box_main.append(box_favorite_iconfont).append(box_favorite_processname.append(name));//.append(desc));
			box.append(box_main).append(box_help_tools.append(box_help_tools_i));
			container.append(box);
			
			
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
	} else {
		$(".commonPanel").hide();
	}
}



/**
 * 渲染流程分组板块
 */
function renderGroupData(groupArr) {
	var container = $("#searchGroupDataContainer");
	container.empty();
	var groupArrLen = groupArr.length;
	if (groupArrLen>0){
		$(".allPanel").show();
		$("#nofavorite_content").hide();
		for(var p=0;p<groupArrLen;p++){
			var model = groupArr[p];
			var iconFont =  model.icon.iconFont;
			if (typeof(iconFont)=="undefined"){
				iconFont = "&#xe614;";
			}
			var box = $('<div class="awsui-layout-box awsui-public-box groupbox" id="'+model.groupId+'"></div>');
			var box_main = $('<div class="awsui-public-box-main"></div>');
			var box_group_iconfont = $('<div class="awsui-public-box-title pgroup_iconfont "></div>');
			var box_group_iconfont_i = $('<i class="awsui-iconfont iconfont_size_big">'+iconFont+'</i>');
			box_group_iconfont.css("background-color",(typeof (model.icon.bgcolor)=="undefined")?"#3CA772":model.icon.bgcolor);
			var name = model.groupName;
			var processData=model.datas;
			
			var box_group_name = $('<div class="awsui-public-box-content pgroup_info highlightdiv">'+name+'</div>');
			var box_group_processnum = $('<div class="pgroup_processnum"></div>');
			if (typeof (processData)!="undefined") {
				box_group_processnum = $('<div class="pgroup_processnum">('+processData.length+')</div>');
			}
			
			box_group_iconfont.append(box_group_iconfont_i);
			box_main.append(box_group_iconfont).append(box_group_name).append(box_group_processnum);
			box.append(box_main);
			if (name!=""){
				container.append(box);
			}
			
			//初始化分组box，方形
			processGroupUtil.initBox($(".groupbox"),{
				width:110,
				height:150
			});
			
			processGroupUtil.initBoxEvent();
		}
	} else{
		$(".allPanel").hide();
	}
	
}


/**
 * 初始化box
 */
function initBox() {
	//初始化常用流程box，显示星标
	processGroupUtil.initBox($(".startupbox"),{
		width:'26%',
		height:100,
		icon:"&#xe816;",
		color:"#FFB800",
		fontSize:18
	});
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
	window.parent.appendTab([{index : index,title : groupName,isClose:true,
		onCloseTab:function(){
			window.parent.$(".startup_search").val("");
			window.parent.$(".startup_search").show();
		}
	}]);
	window.parent.$("#start_tabs_content").append($("<iframe id='"+index+"' name='"+index+"' index='"+index+"' class='awsui-layout-iframe' frameborder=0 src='"+url+"'></iframe>"));
	var obj = window.parent.tabs_start.getTabLast().trigger("click");
	window.parent.tabs_start.focusTab(obj);
	
}


function highlight(searchWords){
	clearSelection();//先清空一下上次高亮显示的内容；
	var regExp = new RegExp(searchWords, 'g');//创建正则表达式，g表示全局的，如果不用g，则查找到第一个就不会继续向下查找了；
	$('.highlightdiv').each(function()//遍历文章；
	{
		var html = $(this).html();
		var newHtml = html.replace(regExp, '<div class="highlight" >'+searchWords+'</div>');//将找到的关键字替换，加上highlight属性；
		$(this).html(newHtml);//更新文章；
	});
}

function clearSelection(){
	$('.highlightdiv').each(function()//遍历
	{
		$(this).find('.highlight').each(function()//找到所有highlight属性的元素；
		{
			$(this).replaceWith($(this).html());//将他们的属性去掉；
		});
	});
}