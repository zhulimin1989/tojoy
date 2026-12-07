(function($) {
	/**
	 * 打开一个遮罩
	 * @param {Object} method
	 */
	var maskStackCount = 0;
	$.mask = function(method){
		if(typeof method == "undefined"){
			method="open";
		}
		if (method == "open") {
			if (maskStackCount == 0) {
				var mask = $("<div id='window-mask' class='window-mask' style='display:none'></div>").appendTo("body");
				mask.css({
					width: $(window).width() + "px",
					height: $(window).height() + "px"
				}).fadeIn(function(){
					$(this).css("filter","alpha(opacity=60)");
				});
				$(window).bind("resize.mask", function(){
					mask.css({
						width: $(window).width() + "px",
						height: $(window).height() + "px"
					});
				});
			}
			maskStackCount++;
		}
		else if(method == "close"){
			maskStackCount--;
			if(maskStackCount == 0){
				$("#window-mask").fadeOut(function(){
					$("#window-mask").remove();
				});
				$(window).unbind("resize.mask");
			}
		}
		
	};
	/**
	 * 弹出窗口
	 * ---options---
	 * width
	 * heiht
	 * title
	 * onClose
	 */
	$.fn.dialog = function(title,cmd,sid,w,h,options){
		var dialogWin = $(this);
		//如果是字符串类型，则调用方法
		if(typeof options == "string"){
			//关闭
			if(options == "close"){
				  dialogWin.find(".actionsoftDailog_Box_close").trigger("click");
			} 
		}else{
			//初始化，打开
			if(!options){
				options = {};
			}
			var left = (screen.availWidth - w - 30) / 2;
			var top = (screen.availHeight - h - 30) / 2;
			if(title != ""){
					dialogWin.append("<h2 class='actionsoftDailog_title'>"+title+"</h2>");
			}
			dialogWin.css({
				"width": w,
				"height": h,
				top: top,
				left: left
			}).addClass("actionsoftDailog_Box")	.fadeIn();
			var personConfigIframe = "<iframe id='personConfigIframe' name='personConfigIframe' frameborder='no' width='"+(w+100)+"' height="+(h-40)+" src=" + encodeURI('./w?sid=' + sid + '&cmd='+cmd) + "></iframe>";
			dialogWin.append("<div class='actionsoftDailog_Box_context' id='personSettingContext' style='width:100%;heigth:100%;' name='personSettingContext'>"+personConfigIframe+"</div>");
			dialogWin.append("<div class='actionsoftDailog_Box_close' style='display:block;'></div>");
			var dialogClose = dialogWin.find(".actionsoftDailog_Box_close");
			dialogClose.bind("click", function(){
				if(options.onClose){
					if(options.onClose() == false){
						return;
					}
				}
				$.mask("close");
				dialogWin.fadeOut(function(){
					  dialogWin.html("");
				});
			});
			//遮罩
		  $.mask();
		}
	};
})(jQuery);
function openLocation(sourceURL,t,titile){
		// adapter ext skins
	if(typeof(parent.parent.openTabMenuBar)=='function'){
		parent.parent.openTabMenuBar(t=='mainFrame'?'mainFrame':'_blank',titile,titile,sourceURL);
		return ;
	}
	var tmpURL=encodeURI(sourceURL);
	if(t=='mainFrame'){
		window.open(tmpURL,'mainFrame');
	}else{
		var newWin=getNewTarget();
		window.open(tmpURL,newWin);	
	}
}
function closeRefresh(imgUrl,photoName){
	  setTimeout(function(){
	  	if(imgUrl == ''){
					imgUrl = './downfile.wf?flag1='+photoName+'&flag2=0&sid='+document.getElementById('sid').value+'&rootDir=Photo&filename='+photoName+'.jpg&v='+Math.random();
	  	}
	  	$('#leftFrame').contents().find('.navConfig_context_photo').find('img').attr('src',imgUrl);	
			parent.$('#personsetting').dialog('','','','','','close');	
	  },500);
		return false;
}


