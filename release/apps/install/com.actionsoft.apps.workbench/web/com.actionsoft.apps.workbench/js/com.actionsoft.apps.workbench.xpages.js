$(document).ready(function(){
	renderWorkbenchXPagesConfigPage();
});
function renderWorkbenchXPagesConfigPage(){
	var contentStr="<div class='xpageWorkbench-wrap'>";
    contentStr+="<div class='xpages-label-text'>请选择分类</div>";
	contentStr+="<select id='workbenchxpage_type' style='width:95%;' class='txt xpages-select-text'>"
					+"<option value=''>--请选择--</option>"
					+"<option value='todo'>我的待办</option>"
					+"<option value='history'>我的已办</option>"
					+"<option value='track'>我的发起</option>"
					+"<option value='unreadNotice'>我的待阅</option>"
					+"<option value='notice'>我的已阅</option>"
				+"</select>";
    contentStr+="<textarea class='url xpagesContent' readonly></textarea>";
    contentStr+="</div>";
	$(".cwapp-right").append(contentStr);


    //修改时默认参数定位
    var cwUrl = getCwUrl();

    if(cwUrl!=null && cwUrl!=undefined && cwUrl!=""){
        //$(".xpageWorkbench-wrap").find(".xpagesContent").val(cwUrl);
        var type = getParamString(cwUrl,"type");
         if(type!=""){
            $('#workbenchxpage_type').val(type);
        }
    }


    $("#workbenchxpage_type").change(function(){
		var type = $('#workbenchxpage_type').val();
	    if(type!=""){
	    	var url="./w?sid=@sid&cmd=com.actionsoft.apps.workbench_xpages&type="+type;
            $(".xpageWorkbench-wrap").find(".xpagesContent").val(url);
	    }else{
            $(".xpageWorkbench-wrap").find(".xpagesContent").val("");
	    }
	});
}


function getParamString(url,name) {
    var reg = new RegExp('(^|&)' + name + '=([^&]*)(&|$)', 'i');
    var r = url.match(reg);
    if (r != null) {
        return unescape(r[2]);
    }
    return null;
}

function getCwUrl(){
    //修改时默认参数定位
    var subcwid = $("#cw-manage-dlg-content").find("li.current").attr("subcwid");
    var cwUrl = $(".nav-config-panel[subcwid="+subcwid+"]").find("#cwUrl").val();
    return cwUrl;
}