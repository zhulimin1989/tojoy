$(function(){
	var len = datas.length;
	if(len>0){
		$('.apps_group').show();
        $('.no-taskinstance').hide();
        $('.apps_group').empty();
        for(var i=0;i<len;i++){
			var data = datas[i];
			var item = $('<div class="app_item" navid="' + data.id + '" navurl="' + data.url + '"  title="' + htmlEncode(data.name) + '"></div>');
			var icon = $('<div class="app_icon"></div>');
			var icon_url = data.icon;
			if (typeof (icon_url) == "undefined" || icon_url == "") {
				icon_url = "../apps/com.actionsoft.apps.workbench/img/i-workbench.png";
			}
			var img = $('<img src="' + icon_url + '"/>');
			if (data.isShowAppIconFont) {
				var img = $('<i class="awsui-iconfont" style="font-size: 60px;color: ' + data.iconFontColor + ';">' + data.iconFontCode + '</i>')
			}
			var name = $('<div class="app_name">' + data.name + '</div>');
			item.append(icon.append(img)).append(name);
			$('.apps_group').append(item);
			openApp();
		}
	}else{
		$('.apps_group').hide();
        $('.no-taskinstance').show();
	}
});

function openApp(){
	$(".app_item").each(function(index,ele){
		$(ele).unbind('click').bind('click',function(){
			var navurl = $(ele).attr("navurl");
			awsui.ajax.request({
			    url : "./jd",
			    method : "POST",
			    data : {
				    	sid : sid,
				    	cmd : "com.actionsoft.apps.workbench_get_linkurl",
				    	linkURL:navurl
			    		},
			    ok : function(r) {
			    	var url = r.data.linkURL;
			    	if(url==""||url=="/"){
			    		return false;
			    	}
	    			window.open(url);
			    }
		    });
		});
	});
}
function htmlEncode(str){ 
	var RexStr = /\<|\>|\"|\'|\&|\s+/g;
	str = str.replace(RexStr, function (MatchStr) {
		switch (MatchStr) {
			case "<":
				return "&lt;";
				break;
			case ">":
				return "&gt;";
				break;
			case "\"":
				return "&quot;";
				break;
			case "'":
				return "&#39;";
				break;
			case "&":
				return "&amp;";
				break;
			case " ":
				return "&nbsp;";
				break;
			default:
				return "&nbsp;";
				break;
		}
	});
	return str;
}