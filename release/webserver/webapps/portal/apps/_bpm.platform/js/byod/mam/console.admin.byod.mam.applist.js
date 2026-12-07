var appId;
var id;
var deployType;
var navIndex;
var uuid;
var time=2000;
var isRead=false;
var devName;
var devUrl;
$(document).ready(function() {
	var deviceType=$("#deviceType").val();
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
            data : "appId="+appId+"&tabId=" + toolbarId+"&deviceType=" + deviceType,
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
						$("#toolbar-equptlist").height($(window).height()-118);
						$("#mainDiv_").height($("#toolbar-equptlist").height());
	      				$("#listDiv_").height($("#toolbar-equptlist").height()-85);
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
        $('#contentDiv').height($('#mainDiv').height());
        $('#maintable').width($(window).width() - 25);
        var fullHeight = $(window).height() - 80;
        //ifram高度显示区域高度
        var topHeight = $(".toolbar-tab-box").height();
        //设置显示区域高度
        var cha = fullHeight - topHeight-10;
        $("#toolbar-area").css('height', cha);
    });
    $(window).trigger('resize');
    
    //初始化搜索框
    ApplicationManagement.init();
    if($("#tz").val()!=""&&$("#tz").val()!="/"){
    	var json=$("#tz").val();
    	json=awsui.decode(json);
    	var appId=json.appId;
    	var type=json.name;
    	var appName=unescape(json.appName);
    	if(type=="index"){
    		ApplicationManagement.showDetail(appId,appName,true,false,undefined,undefined,'toolbarOverview');
    	}else{
    		ApplicationManagement.showDetail(appId,appName,true,false,undefined,undefined,'toolbarInfo');
    	}
    }
  
    $(document).on("change", "#sort", function(){
		 ApplicationManagement.sortGrid($(this).val());
	});
   
    $("#apptype").on("change",function(){
    	ApplicationManagement.searchJob();
    });
    $('#SSO').on("change",function(){
        ApplicationManagement.searchJob();
    });
    
    $('#SE').on("change",function(){
        ApplicationManagement.searchJob();
    });
    $('#selectCategory').on("change",function(){
        ApplicationManagement.searchJob();
    });
});


function resetSearch(){
	$("#searchText").val("");
	$('#apptype').val("-1");
	$("#apptype").customSelect("-1");
	$('#SSO').val("-1");
	$("#SSO").customSelect("-1");
	$('#SE').val("-1");
	$("#SE").customSelect("-1");
}

