document.write("<link type='text/css' rel='stylesheet' href='../apps/_bpm.platform/css/model/console.m.dw.design.javaScriptInfo.css'/>");
var javascriptEditor;
var winFrame;
var lineCh = {
	line : 0,
	ch : 0
};
var LEFTDIV_MIN_WIDTH = 150;
var RIGTHDIV_WIDTH = 24;
var JAVASCRIPT_MIN_HEIGHT = 80;
var javaScriptTitle = {};
var initDwJavaScript = function(o) {
	var width;
	var height;
	var showInfo;
	var javaScriptArea = $("#javaScriptArea");
	if (o != null) {
		javaScriptArea = o.javaScriptArea != null ? o.javaScriptArea : javaScriptArea;
		width = o.width != null ? o.width : width;
		height = o.height != null ? o.height : height;
		showInfo = o.showInfo != null ? o.showInfo : showInfo;
		javaScriptTitle.title = o.title != null ? o.title : javaScriptTitle;
	}
	height = height < JAVASCRIPT_MIN_HEIGHT ? JAVASCRIPT_MIN_HEIGHT : height;
	javaScriptTitle.placeHolder = javaScriptArea.find("textarea").attr("placeholder");
	var leftObj = javaScriptArea.find(".leftDiv");
	//生成右侧menu按钮
	var rightObj = $("<div class='rightDiv'>Menu&nbsp;&lt/&gt</div><img title='" + 全屏 + "' class='fullscreen' src='../commons/js/jquery/themes/default/ui/images/fullScreen_dw.png'/>");
	javaScriptArea.append(rightObj).append("<div class=\"menu\"></div>");
	var menuO = javaScriptArea.find(".menu");
	var textareaObj = javaScriptArea.find("textarea");
	//初始化code
	javascriptEditor = CodeMirror.fromTextArea(textareaObj.get(0), {
		lineNumbers : true,
		matchBrackets : true,
		styleActiveLine : true,
		tabSize : 4,
		theme : 'night',
		mode : {
			name : "javascript",
			globalVars : true
		},
		extraKeys : {
			"F11" : function(cm) {
				cm.setOption("fullScreen", !cm.getOption("fullScreen"));
			},
			"Esc" : function(cm) {
				if (cm.getOption("fullScreen"))
					cm.setOption("fullScreen", false);
			}
		},
		onBlur : getTextAreaPostion,
		onFocus : areaWriteBase
	});
	//初始化code end
	try {
		if (typeof isReadOnlyAppAuth != "undefined") {
			if (isReadOnlyAppAuth) {
				javascriptEditor.setOption("readOnly", true);
			}
		}
	} catch (e) {
	}
	javascriptEditor.setSize(width - RIGTHDIV_WIDTH, height);
	javaScriptArea.height(height);
	javaScriptArea.width(width);
	leftObj.width(width - RIGTHDIV_WIDTH);
	menuO.css({
		height : height,
		right : RIGTHDIV_WIDTH
	});
	$(".CodeMirror-gutter").css({
		"z-index" : 3
	});
	//initWidth();
	//initDiv();
	javascriptBindMenu.init({
		obj : menuO,
		showInfo : showInfo
	});
	try {
		if (parent.isReadOnlyAppAuth) {
			javascriptEditor.setOption("readOnly", true);
			$(".children li").removeAttr("onclick");
		}
	} catch (e) {
	}
	bind(javaScriptArea);
	
	function bind(obj) {
		var menus = obj.find(".rightDiv,.menu");
		var menuList = obj.find(".menu");
		menus.hover(function() {
			menuList.show();
			menuList.stop(true, false).animate({
				width : 200
			}, 300);
		}, function() {
			menuList.stop(true, false).animate({
				width : 0
			}, 300, function() {
				menuList.hide();
			});
		});
		if($("#javaScriptFullScreen").length == 0){
			obj.find(".fullscreen").click(function() {
				openFullScreen();
			});
		}else{
			obj.find(".fullscreen").hide();
		}
		$(window).on("resize", function(e) {
			initDiv(e);
		});
	}

	function initDiv(e) {
		//如果窗口变化则重新初始化显示
		//if (e) {
		//	initWidth();
		//}
		//javascriptEditor.setSize(leftObj.width(), height);
	}

	function initWidth() {
		leftObj.width(javaScriptArea.width() - RIGTHDIV_WIDTH);
	}

}
function getTextAreaPostion() {
	lineCh = javascriptEditor.getCursor();
}

function setContent(valueObj) {
	var str = $(valueObj).attr("base");
	$(valueObj).parent().parent().find(".select").removeClass("select");
	$(valueObj).addClass("select");
	str = str.replace(/\\n/g, "\n");
	javascriptEditor.replaceRange(str, lineCh, lineCh);
	javascriptEditor.focus();
	javascriptEditor.setCursor({
		line : lineCh.line,
		ch : lineCh.ch + str.length
	});
};

function enterToedit(e) {
	var theEvent = window.event || e;
	var code = theEvent.keyCode || theEvent.which;
	if (code == 13) {
		areaWriteBase(e);
	}
}

function areaWriteBase(e) {
	var obj = $(e.target);
	var value = $.trim(javascriptEditor.getValue());
	var insertvalue = $.trim(obj.val());
	if (insertvalue == "" || value != "") {
		return;
	}
	if (insertvalue.indexOf("(") > 0) {
		var paramStr = "";
		var temp = insertvalue.split("(");
		if ($.trim(temp[1]).indexOf(")") > 0) {
			var params = $.trim(temp[1]).split(",");
			for (var i = 0; i < params.length; i++) {
				if (i == 0) {
					paramStr += "param" + (i + 1);
				} else {
					paramStr += ",param" + (i + 1);
				}
				var insertValue = "function  " + temp[0] + "(" + paramStr + "){\n   \n}";
			}
		} else if ($.trim(temp[1]).indexOf(")") == 0) {
			var insertValue = "function  " + temp[0] + "(){\n   \n}";
		} else {
			return;
		}
		javascriptEditor.setValue(insertValue);
		javascriptEditor.focus();
		javascriptEditor.setCursor({
			line : 1,
			ch : 3
		});
	}
}

function checkJavaScript(value) {
	var msg = "";
	value = value.replace(/^(\s|\n)*/g, "");
	//var re = /^function\s+(.+)\s*/g;
	//^function开头匹配关键字function
	//[\n\s]+至少一个换行或空白符
	//(.+)方法名至少一个
	//[\n\s]*有或没有换行或空白符
	//\((.*)\)参数（参数串）
	//[\n\s]*有或没有换行或空白符
	//{((.|\n)*)方法体（包含空格和任意字符）
	//}[\n\s]*$ 结尾匹配}或有多个空白符换行
	var re = /^function[\n\s]+(.+)[\n\s]*\((.*)\)[\n\s]*{((.|\n)*)}[\n\s]*$/g;
	if (re.test(value)) {
		var name = RegExp.$1;
		var params = RegExp.$2;
		var funbody = RegExp.$3;
		//alert("begin:"+RegExp.$1+":end\nbegin:"+RegExp.$2+":end\nbegin:"+RegExp.$3+":end");
	} else {
		msg = javaScript语法有错误请检查;
	}
	return msg;
}

function disableButton() {
	parent.$(".dialog-button-wrap button").addClass("disable").attr("disabled", "true");
}

function enAbleButton() {
	parent.$(".dialog-button-wrap button").removeClass("disable").removeAttr("disabled", "true");
}

function exampleFun(obj, e) {
	//$.simpleAlert($(obj).attr("show"),"infoClose","2000");
	$.confirm({
		title : false,
		content : $(obj).attr("show"),
		type : "alert",
		model : false
	});
	e.stopPropagation();
}

function openFullScreen(show, value,title, win, p) {
	if (win == null) {
		show = showInfo;
		value = javascriptEditor.getValue();
		win = window;
		p = window;
		title = javaScriptTitle;
	}
	if($(p.parent).is($(p))){
		//最顶端没有则退出
		return;
	}
	if (p.parent.$("#javaScriptFullScreen").length == 0) {
		openFullScreen(show, value,title, win, p.parent);
	} else {
		p.parent.DW_JAVASCRIPT_FULLSCREEN(showInfo, value,title, win);
	}
}

function DW_JAVASCRIPT_FULLSCREEN(showInfo, value,title, win) {
	winFrame = win;
	var height = $(window).height() - $(".javaScriptFullScreen .jtitle").height() - 35;
	var width = $(window).width();
	var obj = $("#javaScriptFullScreen");
	obj.css({
		"display" : "block",
		width : width,
		height : $(window).height() - 35
	});
	obj.find("span[name=font]").text(title.title);
	obj.find("textarea").attr("placeholder",title.placeHolder);
	if ($(".CodeMirror").length == 0) {
		initDwJavaScript({
			width : width,
			height : height,
			showInfo : showInfo
		});
	} else {
		javascriptEditor.setSize(width - RIGTHDIV_WIDTH, height);
		javascriptBindMenu.init({
			obj : $("#javaScriptArea").find(".menu"),
			showInfo : showInfo
		});
		javascriptEditor.options.placeholder = title.placeHolder;
		CodeMirror.optionHandlers.placeholder(javascriptEditor,title.placeHolder,CodeMirror.Init);
	}
	javascriptEditor.setValue(value);
}

function DW_JAVASCRIPT_QUIT_FULLSCREEN() {
	winFrame.javascriptEditor.setValue(javascriptEditor.getValue());
	$("#javaScriptFullScreen").hide();
}

var javascriptBindMenu = {
	obj : null,
	height : 0, //ul显示高度
	init : function(p) {
		this.obj = p.obj;
		this.showInfo = p.showInfo;
		if (this.showInfo == null || this.showInfo.length == 0) {
			return;
		}
		this.initHtml();
		var titleObjs = this.obj.find(".title");
		if (titleObjs.length == 0) {
			return;
		}
		var titleSize = titleObjs.length;
		this.height = this.obj.height() - titleSize * titleObjs.eq(0).height() - 14;
		this.bind();
		this.openMenu(titleObjs.eq(0));
	},
	bind : function() {
		var titleObjs = this.obj.find(".title");
		var that = this;
		titleObjs.off("click.title").on("click.title", function(e) {
			that.openMenu($(this));
		});
	},
	openMenu : function(obj) {
		var openOld = this.obj.find(".open");
		if (openOld.is(obj)) {
			return false;
		}
		var ulo = openOld.next();
		if (ulo.is("ul")) {
			ulo.stop(true, false).animate({
				height : 0
			}, 300, function() {
				ulo.hide()
			});
			openOld.removeClass("open");
		}
		var uln = obj.next();
		if (uln.is("ul")) {
			obj.addClass("open");
			uln.show();
			uln.stop(true, false).animate({
				height : this.height
			}, 300);
		}
	},
	initHtml : function() {
		var html = '';
		for (var i = 0; i < this.showInfo.length; i++) {
			var a = this.showInfo[i];
			var name = a.category;
			var items = a.items;
			html += "<div class=\"title\">" + name + "</div>";
			html += "<ul class=\"children\">";
			for (var j = 0; j < items.length; j++) {
				var item = items[j];
				if(item.hidefun && item.hidefun() == false){
					continue;
				}
				html += "<li onclick=\"setContent(this)\" base=\"" + item.base + "\">" + item.name;
				if(item.title != "" && item.title != null){
					html += "<img   show=\"" + item.title + "\"/ class=\"showInfo\"  src=\"../commons/js/jquery/themes/default/ui/images/help_dw.png\" onclick=\"exampleFun(this,event)\">";
				}
				html += "</li>";
			}
			html += "</ul>";
		}
		this.obj.html(html);
	}
}
