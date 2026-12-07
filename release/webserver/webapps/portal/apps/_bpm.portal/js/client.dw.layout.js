/*
 * jQuery verson 1.10.2
 * AWS Layout 插件
 * author zhangy
 */
(function($) {
	$.fn.dwLayout = function(params) {
		var isDesign = typeof isDWDesign != "undefined";
		var temp = $(this);
		if ( typeof params == "string" && params == "destroy") {
			temp.children().html("");
			return;
		} else if ( typeof params == "string" && params == "resize") {
			$(window).trigger("resize.layout");
			return;
		}
		var defaults = {};
		var options = $.extend(defaults, params);
		temp.addClass("awsui-layout");
		//窗体高度、宽度、head高度、bottom高度、left宽度、变化后的left宽度
		var height = 0, width, head_height = 0, bottom_height = 0, left_width = 0, left_width_ac = 0, separater_width = 0;
		//head
		var head = options.head;
		if (head != null && head.target != null) {
			var defauts_head = {};
			head = $.extend(defauts_head, head);
		}
		//bottom
		var bottom = options.bottom;
		if (bottom != null && bottom.target != null) {
			var defaults_bottom = {
				show : true
			};
			bottom = $.extend(defaults_bottom, bottom);
		}
		//right
		var right = options.right;
		if (right != null && right.target != null) {
			var defaults_right = {};
			right = $.extend(defaults_right, right);
		}
		//left
		var left = options.left;
		if (left != null && left.target != null) {
			var defaults_left = {
				closable : true,
				showCloseIcon : true,
				dragable : false
			};
			left = $.extend(defaults_left, left);
		}

		//初始化布局
		initLayout();
		//窗口发生变化的时候
		$(window).off("resize.layout").on("resize.layout", function() {
			initLayout();
		});
		
		//自动布局的方法
		function initLayout() {
			height = temp.height();
			width = temp.width();
			if (head != null) {
				initClass("head", head);
			}
			if (bottom != null) {
				initClass("bottom", bottom);
			}
			if (left != null) {
				initClass("left", left);
			}
			if (right != null) {
				initClass("right", right);
			}
		}

		//初始化样式
		function initClass(type, opt) {
			if (opt.css) {
				$(opt.target).addClass(opt.css);
			} else {
				$(opt.target).addClass("awsui-layout-" + type);
			}
			if (type == "head") {
				if (opt.show == false) {
					if ($(head.target) != null) {
						$(head.target).hide();
					}
					head_height = 0;
				} else {
					if (opt.height) {
						$(opt.target).css({
							height : opt.height
						});
					}
					$(head.target).show();
					head_height = $(opt.target).height();
				}
			} else if (type == "bottom") {
				if (opt.show == false) {
					$(bottom.target).hide();
					bottom_height = 0;
				} else {
					if (opt.height) {
						$(opt.target).css({
							height : opt.height,
							"line-height" : opt.height
						});
					}
					$(bottom.target).show();
					bottom_height = $(opt.target).outerHeight();
				}
			} else if (type == "left") {
				//left的高度初始化一次
				if (left_width == 0) {
					$(opt.target).show();//代码中隐藏，这里显示一下
					left_width = left_width_ac = $(opt.target).outerWidth();
					var paddingLeft = $("#DataWindow_Left_Container").css("padding-left");
					var w = $("#DataWindow_Left_Container").parent().width() - parseInt(paddingLeft, 10);// - 1
					$("#DataWindow_Left_Container").css({
						"width" : w - 13,
					})
					var div = $("<div id='treebtn'><span class='awsui-layout-icon arrow-left'></span></div>");
					div.css({
						"position" : "absolute",
						top : 8,
						right : 0
					});
					$(opt.target).append(div);
					div.off("click.dwtree").on("click.dwtree", function() {
 							doSwitch("close");
					});
				} else {
					left_width_ac = $(opt.target).outerWidth();
				}
			} else if (type == "right") {
				$(opt.target).css({
					width : width - left_width_ac,
					left : left_width_ac 
				});
			}
			if (type == "left" || type == "right") {
				$(opt.target).css({
					height : height - head_height - bottom_height - (isDesign ? 3 : 0),
					top : head_height
				});
			}
		}

		//关闭打开
		function doSwitch(type) {
			var minLW = 20;
			var lwidth = $(left.target);
			if (type == "close") {
				$(left.target).animate({
					left : 0,
					width : minLW
				}, 100);
				$(left.target).animate({
					left : 0, 
					width : minLW   
				}, 100);
				$(right.target).animate({
					left : minLW,
					width : width - minLW
				}, 100, function() {
					$("#DataWindow_Left_Container").hide();
					$("#treebtn span").removeClass("arrow-left").addClass("arrow-right");
					$("#treebtn").off("click.dwtree").on("click.dwtree", function() {
 							doSwitch("open");
					});
					$(window).trigger("resize");
					$(".DW_title").removeClass("scheme_title_defaultcolor_black").addClass("scheme_title_defaultcolor_white");
					$("#DWTitleIcon").removeClass("white").addClass("black");
				});
			} else {
				var changeWidth = lwidth - left_width;
				$(left.target).animate({
					left : 0,
					width : left_width
				}, 100);
				$(right.target).animate({
					left : left_width,
					width : (width - left_width)
				}, 100, function() {
					$("#DataWindow_Left_Container").show();
					$("#treebtn span").removeClass("arrow-right").addClass("arrow-left");
					$("#treebtn").off("click.dwtree").on("click.dwtree", function() {
 							doSwitch("close");
					});
					$(window).trigger("resize");
					$(".DW_title").removeClass("scheme_title_defaultcolor_white").addClass("scheme_title_defaultcolor_black");
					$("#DWTitleIcon").removeClass("black").addClass("white");
				});
			}
		}

	};
})(jQuery);
