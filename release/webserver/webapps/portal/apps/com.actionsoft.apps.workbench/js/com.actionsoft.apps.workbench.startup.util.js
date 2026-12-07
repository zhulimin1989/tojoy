
var processGroupUtil={
	/**
	 * 初始化box样式
	 * @param params
	 */
	initBox:function (target,params) {
		target.box(params);
	},
	
	/**
	 * box事件
	 */
	initBoxEvent:function () {
		$(".startupbox").each(function (index,ele) {
			var target = $(ele);
			processGroupUtil.boxClick(target);
			processGroupUtil.isShowHelp(target);
			processGroupUtil.helpClickEvent(target);
		});
	},
	/**
	 * 点击box发起流程
	 * @param target
	 */
	boxClick:function (target) {
		target.off('click').on('click',function (e) {
			var url = target.attr("url");
			//window.open(url);
			var index = target.attr("id");
			var title = target.find(".favorite_name").text();
			/*window.parent.appendTab([{index : index,title : title,isClose:true}]);
			if (window.parent.$(".awsui-layout-iframe[name="+index+"]").length==0)
				window.parent.$("#start_tabs_content").append($("<iframe id='"+index+"' name='"+index+"' index='"+index+"' class='awsui-layout-iframe' frameborder=0 src='"+url+"'></iframe>"));
			var obj = window.parent.tabs_start.getTabItem(index).trigger("click");
			window.parent.tabs_start.focusTab(obj);*/
			var ContentH = $(window).height()+40;
			parent.$("#dataForm").css("height", ContentH + "px");
			parent.$("#dataForm").css("width", $("#contentDiv").width() + "px");
			parent.$("#dataForm").css("top", '0px');

			parent.$("#startPanel").hide();
			parent.$("#dataForm").show();
			parent.$("#dataForm").animate({
				right: "0px"
			}, 500);
			parent.$("#formFrame").attr('src', url);
		});
	},
	/**
	 * 鼠标经过box显示帮助按钮
	 */
	isShowHelp:function (target) {
		target.hover(function () {
			target.find(".help_tools,.icon-position").show();
		},function () {
			target.find(".help_tools,.icon-position").hide();
		});
	},
	/**
	 * 点击box的帮助图标
	 * @param target
	 */
	helpClickEvent:function (target) {
		target.find(".help_tools").off('click').on('click',function (e) {
			var isIE8 = false;
			if($.browser.isIE && $.browser.isIE8){
				isIE8=true;
			}
			var processDefId = $(this).attr("processDefId");
			var url="./w?sid="+sid+"&cmd=com.actionsoft.apps.workbench_startup_process_docurl&processDefId="+processDefId+"&isIE8="+isIE8;
			if (window.dd || window.dingtalk || isYijingCloud) {
				var tabName = $(this).parent().find(".favorite_name").text();
				window.parent.appendTab([{index : processDefId,title : tabName,isClose:true}]);
				if (window.parent.$(".awsui-layout-iframe[name="+processDefId+"]").length==0)
					window.parent.$("#start_tabs_content").append($("<iframe id='"+processDefId+"' name='"+processDefId+"' index='"+processDefId+"' class='awsui-layout-iframe' frameborder=0 src='"+url+"'></iframe>"));
				var obj = window.parent.tabs_start.getTabItem(processDefId).trigger("click");
				parent.$.simpleAlert(正在加载,"loading");
				window.parent.tabs_start.focusTab(obj);
				setTimeout('parent.$.simpleAlert("close")',1500);
				/*dd.biz.util.openLink({
					url: url,//要打开链接的地址
					onSuccess: function (result) {
						/!**!/
						alert("sucess");
					},
					onFail: function (err) {
						alert("fail");
					}
				});*/
			} else {
				window.open(url,"_blank", "scrollbars=yes,resizable=yes,location=no,status=no");
			}
			e.preventDefault();
			e.stopPropagation();
		})
	},
	//  获取36位uuid 例如：e2bfd2a5-3096-4c3a-995d-124d1106c7a5
	getUUID :function (){
		var uuid=Math.uuidFast().toLowerCase();
		return uuid;
	},
	//转义字符，替换　
	replaceHtml:function (str){
		var RexStr = /\<|\>|\"|\'|\&/g  ;
		str = str.replace(RexStr, function(MatchStr) {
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
					break;
			}
		});
		return str;
	},
	initBoxWidth:function(){
		var boxWidth = 280;
		var winW = $(window).width();
		if(winW>1280){
			boxWidth = (winW-240)/4;
		}
		if(winW<=1280&&winW>750){
			boxWidth = (winW-180)/3;
		}
		if(winW<=750){
			boxWidth = (winW-126)/2;
		}

		return boxWidth;
	}
};
