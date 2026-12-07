var taskHistoryList;
var canClick = false ;//火狐浏览器，快捷入口排序之后自动打开问题

var max = 10;
var mainColor="3d9961";
var subColor="EBF6F0";
var taskHistoryList = $("#historydiv").text();
var taskTodoList = $("#tododiv").text();
var taskTrackList = $("#trackdiv").text();
var unreadNoticeList = $("#unreadNoticediv").text();
var noticeList = $("#noticediv").text();

if (typeof (taskTodoList)!="undefined" && taskTodoList!=null && taskTodoList!="") {
	taskTodoList = jQuery.parseJSON(taskTodoList);
}
if (typeof (taskHistoryList)!="undefined" && taskHistoryList!=null && taskHistoryList!="") {
	taskHistoryList = jQuery.parseJSON(taskHistoryList);
}
if (typeof (taskTrackList)!="undefined" && taskTrackList!=null && taskTrackList!="") {
	taskTrackList = jQuery.parseJSON(taskTrackList);
}
if (typeof (unreadNoticeList)!="undefined" && unreadNoticeList!=null && unreadNoticeList!="") {
	unreadNoticeList = jQuery.parseJSON(unreadNoticeList);
}
if (typeof (noticeList)!="undefined" && noticeList!=null && noticeList!="") {
	noticeList = jQuery.parseJSON(noticeList);
}

$(document).ready(function() {
	var nowTheme=0;
	 var frameId = window.frameElement && window.frameElement.id || '';  
   //通过页面找iframe  
	if(window.parent.$("#"+frameId).length!=0){
	  var pcolor=  window.parent.$("#"+frameId).attr("mcolor");
	   nowTheme = returnMportal3Theme(pcolor);
	}
	if(nowTheme != ""){
		if(readTheme(nowTheme,"maincolor")!=undefined){
			mainColor=readTheme(nowTheme,"maincolor");
		}
		if(readTheme(nowTheme,"subcolor")!=undefined){
			subColor=readTheme(nowTheme,"subcolor");
		}
	}	
	renderMyTodoTable(frameId);
	
	renderMyHistoryTable();
	
	readerTableGroup(1, "姓名：");
	
	$("#dbcontentdiv").find("span").addClass("current");
	$("#dbcontentdiv").find("span").css({"color":"#"+mainColor,"border-bottom-color":"#"+mainColor});
	$(".awsui-table-group-head").on("click", function (e) {
		var head = $(this);
		var collapsed = this.className.indexOf("awsui-table-group-collapsed") > -1;
		if (collapsed) {
			head.find("span").removeClass("current");
			head.find("span").css({"color":"","border-bottom-color":""});
		} else {
			//其他的展开的要收起来
			head.siblings(".awsui-table-group-head").each(function(index,ele){
				var s = $(ele);
				if(!s.hasClass("awsui-table-group-collapsed")){
					s.click();
				}
			});
			head.find("span").addClass("current");
			head.find("span").css({"color":"#"+mainColor,"border-bottom-color":"#"+mainColor});
		}
		e.stopPropagation();	// 阻止事件冒泡
	});
	
	//更多
	$(".workbench_db_more").unbind('click').bind('click',function(e){
		var actionUrl = "./w?sid="+sid+"&cmd=com.actionsoft.apps.workbench_main_page&boxName=todo";
		parent.parent.parent.$("#main-frm").attr("src",actionUrl);
		e.stopPropagation();	// 阻止事件冒泡
	});
	$(".workbench_fq_more").unbind('click').bind('click',function(e){
		var actionUrl = "./w?sid="+sid+"&cmd=com.actionsoft.apps.workbench_main_page&boxName=track";
		parent.parent.parent.$("#main-frm").attr("src",actionUrl);
		e.stopPropagation();	// 阻止事件冒泡
	});
});
function readTheme(themeIndex,key){ 
	$.ajaxSettings.async = false;
	var value="";
    if(themeIndex==""){
        themeIndex=="0";
    }
    $.getJSON ("../apps/com.actionsoft.apps.workbench/lib/theme.json", function (data){  
    	value = data[themeIndex][key];
    });
    $.ajaxSettings.async = true;
    return value;
}
function returnMportal3Theme(pcolor){
    var nowTheme="";
	 if(pcolor=="blackc"){
	 	nowTheme="4";
	 }else  if(pcolor=="greenc"){
	 	nowTheme="0";
	 }else  if(pcolor=="orangerc"){
	 	nowTheme="3";
	 }else  if(pcolor=="zic"){
	 	nowTheme="5";
	 }else  if(pcolor=="hulan"){
	 	nowTheme="7";
	 }else  if(pcolor=="yellow"){
	 	nowTheme="6";
	 }
	 return nowTheme;
}

//初始化我的事项-待办
function renderMyTodoTable(frameId){
	var dbtr = $("#dbcontentdiv");
	if(taskTodoList!=null&&taskTodoList.length>0){
		var len = taskTodoList.length - 1 ;
		var user = taskTodoList[len].user;
		var noreadNum = taskTodoList[len].noReadTaskCount;
		var eachcw_op=window.parent.$(".eachcw-op[subcwid='"+frameId+"']");
		if(noreadNum>=100){
			noreadNum = "99+";
		}
		if (noreadNum>0){
			eachcw_op.click();
			dbtr.find(".workbench_bubble").show().html(noreadNum);
		}else{
			dbtr.find(".workbench_bubble").hide();
		}
		if(len>=max){
			len = max;
		}
		for(var i = len ; i>=0 ; i--){
			if(typeof (taskTodoList[i][1])=="undefined"){
				continue;
			}
			var taskData = taskTodoList[i][1].data;
			var newTitle = taskData.newTitle;
			var task = taskTodoList[i][0];
			var taskId = task.id;
			var ownerUid = task.owner.split("|")[0];
			var ownerName = task.owner.split("|")[1];
			var state = task.state;
			var title = task.title;
			title = title.replace(/"/g, '&quot');
			title = newTitle==""?title:newTitle;
			var taskOpenType = taskData.taskOpenType;
			if(task!=null){
				var beginTime = task.beginTime.split("|");
				var _tr = $('<tr class="contenttr" id="'+taskId+'" bindId="'+task['processInstId']+'" openTarget="'+taskOpenType+'" taskstate="'+state+'"></tr>');
				var _td = $('<td style="width:4%;padding:5px 8px 5px 20px;" align="left"></td>');
				var _td_div = $('<div class="numicon"></div>');
				var _span_num = $('<span class="num">'+(i+1)+'</span>');
				
				var _td_title = $('<td style="width:63%;padding:5px 8px;" align="left">'+title+'</td>');
				var _td_owner = $('<td style="padding:5px 8px;color:#333" align="left" class="awsui-user-profile" userid="'+ownerUid+'">'+ownerName+'</td>');
				var _td_time = $('<td style="width:17%;padding:5px 8px;" align="left" awsui-qtip="'+beginTime[0]+'">'+beginTime[1]+'</td>');
				
				if(i==0){
					_td = $('<td style="width:4%;padding:10px 8px 5px 20px;" align="left"></td>');
					_td_div = $('<div class="numicon"></div>');
					_span_num = $('<span class="num">'+(i+1)+'</span>');
					
					_td_title = $('<td style="width:63%;padding:10px 8px 5px 8px;" align="left">'+title+'</td>');
					_td_owner = $('<td style="padding:10px 8px 5px 8px;color:#333" align="left" class="awsui-user-profile" userid="'+ownerUid+'">'+ownerName+'</td>');
					_td_time = $('<td style="width:17%;padding:10px 8px 5px 8px;" align="left" awsui-qtip="'+beginTime[0]+'">'+beginTime[1]+'</td>');
				}
				if (task.EAITask) {
					_tr.attr("eaiurl",taskData.eai.url);
				}
				if(task['readTime']==""){
					_td_title.addClass("no-read");
					_td_owner.addClass("no-read");
					_td_time.addClass("no-read");
				}else{
					_td_title.removeClass("no-read");
					_td_owner.removeClass("no-read");
					_td_time.removeClass("no-read");
				}
				_td_div.append(_span_num);
				_td.append(_td_div);
				_tr.append(_td);
				_tr.append(_td_title).append(_td_owner).append(_td_time);
				dbtr.after(_tr);
			}
		}
	}
	rendOpenEvent();
}

//我的事项待办绑定tr点击事件
function rendOpenEvent(){
	$(".contenttr").unbind('click').bind('click',function(e){
		var processInstId = $(this).attr("bindId");
		var taskInstId = $(this).attr("id");
		var openTarget = $(this).attr("openTarget");
		var taskstate = $(this).attr("taskstate");
		if(taskInstId!=""&&typeof(taskInstId)!="undefined"){
			var actionUrl = "./w?sid="+sid+"&cmd=com.actionsoft.apps.workbench_main_page&taskInstId="+taskInstId;
			if (trim(processInstId)!=""&&typeof(processInstId)!="undefined") {
				if(openTarget=="mainframe"){
					if (top.window.$("iframe[class=portal_workframe]").length>0) {
						top.window.$("iframe[class=portal_workframe]").attr("src",actionUrl);
					}else{
						window.open(actionUrl);
					}
				}else{
					actionUrl = "./w?sid=" + sid + "&cmd=CLIENT_BPM_FORM_MAIN_PAGE_OPEN" + "&processInstId=" + processInstId + "&taskInstId=" + taskInstId + "&openState=" + taskstate;
					window.open(actionUrl);
				}
			}else{
				actionUrl = $(this).attr("eaiurl");
				var newwin = taskInstId.replace(/-/g, "");
				var trackWin = window.open(actionUrl, newwin);
			}
			
			e.stopPropagation();	// 阻止事件冒泡
		}
	});
}

//渲染我的发起事项TABLE
function renderMyHistoryTable(){
	var mystartprocess = $("#mystartprocess");
	if(taskTrackList!=null&&taskTrackList.length>0){
		var len = taskTrackList.length -1  ;
		if(len>=max){
			len = max;
		}
		for(var i = len ; i>=0 ; i--){
			var task = taskTrackList[i][0];
			if (typeof (task)=="undefined"){
				continue;
			}
			var processId = task.id;
			var processTitle = task.title;
			processTitle = processTitle.replace(/"/g, '&quot');
			
			var taskOpenType = taskTrackList[i][1].data.taskOpenType;
			var createTime = task.endTime.split("|");
			if(task!=null){
				var _tr = $('<tr class="contenttr" id="'+processId+'" bindId="'+processId+'" openTarget="'+taskOpenType+'"></tr>');
				var _td = $('<td style="width:4%;padding:5px 8px 5px 20px;" align="left"></td>');
				var _td_div = $('<div class="numicon"></div>');
				var _span_num = $('<span class="num">'+(i+1)+'</span>');
				
				var _td_title = $('<td style="width:63%;padding:5px 8px;" align="left">'+processTitle+'</td>');
				var _td_owner = $('<td style="padding:5px 8px;color:#333" align="left" awsui-qtip="'+task['processGroupId']+'">'+task['processGroupId']+'</td>');
				var _td_time = $('<td style="width:17%;padding:5px 8px;" align="left" awsui-qtip="'+createTime[0]+'">'+createTime[1]+'</td>');
				
				if(task['readTime']==""){
					_td_title.addClass("no-read");
					_td_owner.addClass("no-read");
					_td_time.addClass("no-read");
				}else{
					_td_title.removeClass("no-read");
					_td_owner.removeClass("no-read");
					_td_time.removeClass("no-read");
				}
				_td_div.append(_span_num);
				_td.append(_td_div);
				_tr.append(_td);
				_tr.append(_td_title).append(_td_owner).append(_td_time);//.append(_td_status);
				mystartprocess.after(_tr);
			}
		}
	}
	rendHisOpenEvent();
}

//我的事项已办绑定tr点击事件
function rendHisOpenEvent(){
	$(".contenttr").unbind('click').bind('click',function(e){
		var processInstId = $(this).attr("bindId");
		var taskInstId = $(this).attr("id");
		var openTarget = $(this).attr("openTarget");
		if(taskInstId!=""&&typeof(taskInstId)!="undefined"){
			var actionUrl = "./w?sid="+sid+"&cmd=com.actionsoft.apps.workbench_main_page&taskInstId="+taskInstId+ "&boxName=track";
			if(openTarget=="mainframe"){
				if (top.window.$("iframe[class=portal_workframe]").length>0) {
					top.window.$("iframe[class=portal_workframe]").attr("src",actionUrl);
				}else{
					window.open(actionUrl);
				}
			}else{
				actionUrl = "./w?sid=" + sid + "&cmd=CLIENT_BPM_FORM_MAIN_PAGE_OPEN" + "&processInstId=" + processInstId + "&taskInstId=" + taskInstId + "&openState=" + 2;
				window.open(actionUrl);
			}
			e.stopPropagation();	// 阻止事件冒泡
		}
	});
}

//更多
function getMoreEvent(){
	$("#more").unbind('click').bind('click',function(e){
		var id = $(this).parent().find(".current").attr("id");
		var actionUrl = '';
		if(id!='' && id=='todo'){
			actionUrl = "./w?sid="+sid+"&cmd=com.actionsoft.apps.workbench_main_page";
		}else if(id!='' && id=='history'){
			actionUrl = "./w?sid="+sid+"&cmd=com.actionsoft.apps.workbench_main_page&boxName=history";
		}
		parent.parent.$("#main-frm").attr("src",actionUrl);
		e.stopPropagation();	// 阻止事件冒泡
	});
}

function userBrowser(){  
    var browserName=navigator.userAgent.toLowerCase();  
    if(/msie/i.test(browserName) && !/opera/.test(browserName)){  
        return "IE";  
    }else if(/firefox/i.test(browserName)){  
        return "Firefox";  
    }else if(/chrome/i.test(browserName) && /webkit/i.test(browserName) && /mozilla/i.test(browserName)){  
        return "Chrome";  
    }else if(/opera/i.test(browserName)){  
        return "Opera";  
    }else if(/webkit/i.test(browserName) &&!(/chrome/i.test(browserName) && /webkit/i.test(browserName) && /mozilla/i.test(browserName))){  
        return "Safari";  
    }else{  
       return "unKnow";   
    }  
} 
