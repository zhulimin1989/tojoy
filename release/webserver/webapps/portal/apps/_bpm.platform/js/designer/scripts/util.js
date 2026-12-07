var Util = {};
/**
 * 插件初始化
 */
jQuery(function () {
	//禁用ajax缓存
	jQuery.ajaxSetup({
		cache: false
	});
	/**************启动通知加载***************/
	var badges = jQuery(".notification_badge");
	if (badges.length) {
		Util.notificationsTips();
	}
	/**************Header导航***************/
	var leaveTimeout;
	jQuery("#header-user").on("mouseenter", function () {
		clearTimeout(leaveTimeout);
		var target = jQuery(this);
		var menu = jQuery("#header_user_menu");
		target.addClass("droped");
		menu.popMenu({
			target: target,
			onClose: function () {
				target.removeClass("droped");
			}
		});
		menu.unbind().bind("mouseenter", function () {
			clearTimeout(leaveTimeout);
		}).bind("mouseleave", function () {
			leaveTimeout = setTimeout(function () {
				menu.popMenu("close");
				target.removeClass("droped");
			}, 200);
		});
	}).on("mouseleave", function () {
		var target = jQuery(this);
		leaveTimeout = setTimeout(function () {
			jQuery("#header_user_menu").popMenu("close");
			target.removeClass("droped");
		}, 200);
	});
	/**************启动user quickinfo***************/
	var userInfoRequest;
	var closeUserInfoTimeout;
	jQuery(".user_quickinfo").on("mouseenter", function () {
		var target = jQuery(this);
		var userId = target.attr("userId");
		if (userInfoRequest) {
			userInfoRequest.abort();
		}
		clearTimeout(closeUserInfoTimeout);
		userInfoRequest = Util.ajax({
			url: "/u/quickinfo",
			data: {userId: userId},
			success: function (data) {
				if (data.result == "not_exists") {
					return;
				}
				var box = getQuickInfoBox();
				box.attr("userId", userId);
				box.html(data);
				box.show();
				box.popMenu({
					autoClose: false,
					target: target,
					position: "left"
				});
				box.unbind().bind("mouseenter", function () {
					clearTimeout(closeUserInfoTimeout);
				}).bind("mouseleave", function () {
					box.popMenu("close");
				});
				jQuery(".unfollowuser_btn").die().on("mouseover", function () {
					jQuery(this).text(取消关注).removeClass("green");
				}).on("mouseout", function () {
					jQuery(this).text(关注中).addClass("green");
				}).on("click", function () {
					doUnFollowUser(this, userId);
				});
				jQuery(".followuser_btn").die().on("click", function () {
					doFollowUser(this, userId);
				});
			}
		});
	}).on("mouseleave", function () {
		closeUserInfoTimeout = setTimeout(function () {
			jQuery("#userQuickInfo").popMenu("close");
		}, 400);
	});
	
	function getQuickInfoBox() {
		var box = jQuery("#userQuickInfo");
		if (box.length == 0) {
			box = jQuery("<div id='userQuickInfo' class='shadow_1' style='display:none;'></div>").appendTo("body");
		}
		return box;
	}
});
//Array 功能扩展：获取元素下标、判断包含、删除指定元素
Array.prototype.inArray = function (elem) {
	for (var i = 0; i < this.length; i++) {
		if (this[i] == elem) return true;
	}
	return false;
};
Array.prototype.indexOf = function (elem) {
	for (var i = 0; i < this.length; i++) {
		if (this[i] == elem) return i;
	}
	return -1;
};
Array.prototype.remove = function (elem) {
	var index = this.indexOf(elem);
	if (index > -1) {
		this.splice(index, 1);
	}
};
Util.notificationsTips = function () {
	jQuery.get("/notification/count", {}, function (data) {
		if (data.goon) {
			//如果后台允许再次刷新
			setTimeout(Util.notificationsTips, 30 * 1000);
		}
		if (data.count > 0) {
			jQuery(".notification_badge").text(data.count).show();
		} else {
			jQuery(".notification_badge").hide();
		}
	});
};
/**
 * 格式化字符串：xxx {0} xxx {1} xxx
 * @param {Object} str
 * @param {Object} args 字符串变量，多个变量数组形式
 */
Util.formatMsg = function (str, args) {
	if (typeof args != "object") {
		eval("args=['" + args + "']");
	}
	for (var i = 0; i < args.length; i++) {
		var toReplace = "{" + i + "}";
		str = str.replace(toReplace, args[i]);
	}
	return str;
};
/**
 * 数字按千位逗号分割
 * 参数：s，需要格式化的金额数值.
 * 参数：decimal,判断格式化后的金额是否需要小数位.
 **/
Util.formatNumber = function (s, decimal) {
	if (/[^0-9\.]/.test(s)) return "0";
	if (s == null || s == "") return "0";
	s = s.toString().replace(/^(\d*)jQuery/, "jQuery1.");
	s = (s + "00").replace(/(\d*\.\d\d)\d*/, "jQuery1");
	s = s.replace(".", ",");
	var re = /(\d)(\d{3},)/;
	while (re.test(s)) {
		s = s.replace(re, "jQuery1,jQuery2");
	}
	s = s.replace(/,(\d\d)jQuery/, ".jQuery1");
	if (decimal == 0) {// 不带小数位(默认是有小数位)
		var a = s.split(".");
		if (a[1] == "00") {
			s = a[0];
		}
	}
	return s;
};
/**
 * 输入框允许输入数字，用于onkeydown
 * @param {Object} eventTag
 */
Util.onlyNum = function (eventTag) {
	var event = eventTag || window.event;
	if (!(event.keyCode >= 8 && event.keyCode <= 20) || (event.keyCode >= 33 && event.keyCode <= 46))
		if (!((event.keyCode >= 48 && event.keyCode <= 57) || (event.keyCode >= 96 && event.keyCode <= 105))) {
			if (window.event) {
				event.returnValue = false;
			} else {
				event.preventDefault();
			}
		}
	return event.keyCode;
};
/**
 * 清空DOM中的输入框
 */
jQuery.fn.clear = function () {
	jQuery(this).find("input[type=text]").val("");
	jQuery(this).find("input[type=password]").val("");
	jQuery(this).find("textarea").val("");
	jQuery(this).find("select").val("");
};
/**
 * 扩展的form提交 post ajax形式
 * @param {Object} options
 * @param .url  提交地址
 * @param .onSubmit  提交前事件
 * @param .success  提交成功事件
 */
jQuery.fn.submitFormAjax = function (options) {
	var form = jQuery(this);
	if (options.onSubmit) {
		if (options.onSubmit.call() == false) {
			return;
		}
	}
	jQuery.ajax({
		url: options.url ? options.url : jQuery(this).attr("action"),
		type: "POST",
		data: jQuery(this).serialize(),
		success: function (data) {
			if (data.error == "error") {
				jQuery.simpleAlert(暂时无法处理您的请求请稍候重试 + "。", "error", 3000);
			} else if (data.error == "notlogin") {
				//由AOP拦截处理的登录验证
				Util.loginWindow("open", function () {
					form.submitFormAjax(options);
				});
			} else if (options.success) {
				options.success(data);
			}
		},
		error: function (data) {
			jQuery.simpleAlert(暂时无法处理您的请求请稍候重试 + "。".errorMsg, "error", 3000);
			if (options.error) {
				options.error(data);
			}
		}
	});
};
/**
 * 扩展的form提交 post hidden frame形式
 * @param {Object} options
 * @param .url  提交地址
 * @param .onSubmit  提交前事件
 * @param .success  提交成功事件
 * @param {boolean} json 是否是json形式
 */
jQuery.fn.submitForm = function (opt) {
	var defaultOpt = {
		json: true
	};
	var options = jQuery.extend(defaultOpt, opt);
	var form = jQuery(this);
	if (options.onSubmit) {
		if (options.onSubmit.call(form) == false) {
			return;
		}
	}
	if (options.url) {
		form.attr('action', options.url);
	}
	var frameId = 'submit_frame_' + (new Date().getTime());
	var frame = jQuery('<iframe id=' + frameId + ' name=' + frameId + '></iframe>')
		.attr('src', window.ActiveXObject ? 'javascript:false' : 'about:blank')
		.css({
			position: 'absolute',
			top: -1000,
			left: -1000
		});
	form.attr('target', frameId);
	frame.appendTo('body');
	frame.bind('load', submitCallback);
	form.append("<input type='hidden' name='submitFormByHiddenFrame' id='submitFormByHiddenFrameParam' value='hiddenFrame'/>");
	form[0].submit();
	jQuery("#submitFormByHiddenFrameParam").remove();
	var checkCount = 10;
	
	function submitCallback() {
		frame.unbind();
		var body = jQuery('#' + frameId).contents().find("body");
		var data = body.html();
		if (data == '') {
			if (--checkCount) {
				setTimeout(submitCallback, 200);
				return;
			}
			return;
		}
		var ta = body.find('>textarea');
		if (ta.length) {
			data = ta.val();
		} else {
			var pre = body.find('>pre');
			if (pre.length) {
				data = pre.html();
			}
		}
		try {
			eval('data=' + data);
			if (data.error == "error") {
				jQuery.simpleAlert(暂时无法处理您的请求请稍候重试 + "。", "error", 3000);
			} else if (data.error == "notlogin") {
				//由AOP拦截处理的登录验证
				Util.loginWindow("open", function () {
					form.submitForm(options);
				});
			} else if (options.success) {
				options.success(data);
			}
		} catch (e) {
			if (options.json) {
				jQuery.simpleAlert(暂时无法处理您的请求请稍候重试 + "。", "error", 3000);
				if (options.error) {
					options.error(data);
				}
			} else {
				if (options.success) {
					options.success(data);
				}
			}
		}
		setTimeout(function () {
			frame.unbind();
			frame.remove();
		}, 100);
	}
};
/**
 * 封装的ajax，对jQuery.ajax结果进行了过滤
 * @param {Object} options
 */
Util.ajax = function (options) {
	if (options.onSend) {
		if (options.onSend() == false) {
			return;
		}
	}
	var defaults = {
		type: "POST"
	};
	options = jQuery.extend(defaults, options);
	return awsui.ajax.request({
		url: options.url,
		type: options.type,
		traditional: true,
		data: options.data,
		dataType: options.dataType,
		alert: false,
		success: function (data) {
			if (data.result) {
				if (data.result == "error") {
					var isManagedError = false;
					$.simpleAlert("close");
					var msg = data.msg;
					if (data.data && data.data.desc) {
						msg += "<br/>" + data.data.desc;
						if (data.data.desc == 模型受管操作被拒绝) {
							isManagedError = true;
						}
					}
					var callback = function () {
					};
					if (isManagedError) {
						callback = function () {
							BPMNBiz.refreshDesigner();
						};
					}
					if (msg.indexOf("用户会话已失效") > -1) {
						BPMNBiz.clearIntervalRefresh();
					}
					$.simpleAlert(msg, 'error', 2000, {model: true, callback: callback});
					return;
				}
				var errorInfo = $("#simplealert").find(".msg").text()
				if ($("#simplealert").length > 0 && errorInfo.length > 0 && errorInfo.indexOf("AWS Instance") > -1 && errorInfo.indexOf("590") > -1) {
					$.simpleAlert("close");
				}
			}
			if (typeof (data) == 'string') {
				if (data.indexOf("<!DOCTYPE") == 0 && data.indexOf(检测用户时) > -1) {
					jQuery.simpleAlert(这个用户会话不存在或会话已经断开与服务器的连接将提示您重新登录, "error", 4000);
					setTimeout(function () {
						if (top.homePageId == undefined) {
							top.window.location.href = '../';
						} else {
							top.window.location.href = '../console';
						}
					}, 2000);
				} else if (data.indexOf("<!DOCTYPE") == 0 && data.indexOf(可能是服务未启动或网络异常) > -1) {
					jQuery.simpleAlert('Web' + 向服务建立连接时失败可能是服务未启动或网络异常将提示您重新登录, "error", 4000);
					setTimeout(function () {
						if (top.homePageId == undefined) {
							top.window.location.href = '../';
						} else {
							top.window.location.href = '../console';
						}
					}, 2000);
				}
			}
			if (options.success) {
				options.success(data);
			}
		},
		failure: function () {
			if (data.status) {
				if (options.error) {
					options.error(data);
				} else {
					jQuery.simpleAlert(暂时无法处理请求请稍候重试, "error", 2000);
				}
			}
		},
		error: function (data) {
			if (data.status) {
				if (options.error) {
					options.error(data);
				} else {
					jQuery.simpleAlert(暂时无法处理请求请稍候重试, "error", 2000);
				}
			}
		}
	});
};
Util.load = function (dom, url, params, callback, filter) {
	jQuery.ajax({
		url: url,
		type: "POST",
		dataType: "html",
		data: params,
		success: function (data) {
			if (data.error == "error") {
				jQuery.simpleAlert(暂时无法处理请求请稍候重试, "error", 2000);
			} else if (data.error == "notlogin") {
				//由AOP拦截处理的登录验证
				Util.loginWindow("open", function () {
					//登录成功再次执行本次load.
					Util.load(dom, url, params, callback, filter);
				});
			} else if (filter) {
				if (filter(data)) {
					dom.html(data);
					if (callback) {
						callback(data);
					} else {
						dom.html(data);
					}
				}
			} else if (callback) {
				dom.html(data);
				callback(data);
			} else {
				dom.html(data);
			}
		},
		error: function (data) {
			jQuery.simpleAlert(暂时无法处理请求请稍候重试, "error", 3000);
		}
	});
};
Util.get = function (url, params, callback) {
	jQuery.ajax({
		url: url,
		type: "GET",
		data: params,
		success: function (data) {
			if (data.error == "error") {
				jQuery.simpleAlert(暂时无法处理请求请稍候重试, "error", 2000);
			} else if (data.error == "notlogin") {
				//由AOP拦截处理的登录验证
				Util.loginWindow("open", function () {
					//再次执行
					Util.get(url, params, callback);
				});
			} else {
				callback(data);
			}
		},
		error: function (data) {
			jQuery.simpleAlert(暂时无法处理您的请求请稍候重试, "error", 2000);
		}
	});
};
/**
 * 置为不可用
 */
jQuery.fn.disable = function (grow, zindex) {
	jQuery(this).attr("disable", true);
	jQuery(this).addClass("opacity");
	for (var i = 0; i < jQuery(this).length; i++) {
		var dom = jQuery(this)[i];
		jQuery(dom).unbind("mouseover.disable").bind("mouseover.disable", function () {
			var mask = jQuery("<div class='disabled-mask'></div>").appendTo("body");
			if (!grow) {
				grow = 2;
			}
			mask.css({
				width: jQuery(this).outerWidth() + grow,
				height: jQuery(this).outerHeight() + 4,
				top: jQuery(this).offset().top,
				left: jQuery(this).offset().left
			});
			if (zindex) {
				mask.css("z-index", zindex);
			}
			mask.bind("mouseout", function () {
				jQuery(this).remove();
			});
		}).bind("focus", function () {
			jQuery(this).blur();
		});
		jQuery(dom).trigger("mouseover.disable");
	}
	return this;
};
/**
 * 激活
 * @param {Object} fn  重新绑定的事件
 */
jQuery.fn.enable = function () {
	jQuery(this).attr("disable", false);
	jQuery(this).removeClass("opacity");
	for (var i = 0; i < jQuery(this).length; i++) {
		var dom = jQuery(this)[i];
		jQuery(dom).unbind("mouseover.disable").unbind("focus");
	}
	jQuery(".disabled-mask").trigger("mouseout");
	return this;
};
/**
 * 打开登录窗口
 * @param {Object} method
 * @param {Object} callback
 */
Util.loginWindow = function (method, callback) {
	if (typeof method == "undefined") {
		method = "open";
	}
	if (method == "open") {
		if (jQuery("#loginWindow").length) {
			jQuery("#loginWindow").remove();
		}
		var loginWindow = jQuery("<div id='loginWindow' class='loginWindow'></div>").appendTo("body");
		loginWindow.append("<div id='loginWindow-content' class='loginWindow-content'><img src='/images/ajaxload.gif' style='margin:80px 0px 0px 45%'/></div>");
		jQuery("#loginWindow-content").load("/login/window", function () {
			loginCallback = callback;
		});
		loginWindow.dialog();
	} else if (method = "close") {
		jQuery("#loginWindow").dialog("close");
	}
};
/**
 * Plugs
 **/

(function ($) {
	/**
	 * 下拉菜单
	 * @param options{
	 * 	position: left, center, right
	 * 	offsetX 左偏移
	 * 	offsetY 上下偏移
	 * 	zindex zindex值，默认2
	 * 	autoClose 是否点击其他区域后自动关闭
	 * 	closeAfterClick 点击后是否自动关闭
	 * 	target 相对的某个元素弹出
	 * 	onClose 关闭时执行的函数
	 *  autoPosition 是否当显示位置超出浏览器窗口时，自动移动
	 * }
	 */
	$.fn.popMenu = function (options) {
		var menu = $(this);
		if (typeof options == "string") {
			//关闭
			if (options == "close") {
				menu.hide().removeClass("popover");
				$(window).unbind("resize.popmenu");
			}
			return;
		}
		var defaults = {
			position: "left",
			fixed: false,
			offsetX: 0,
			offsetY: 0,
			zindex: 2,
			autoClose: true,
			closeAfterClick: false,
			autoPosition: true
		};
		var opt = $.extend(defaults, options);
		var target = $(opt.target);
		menu.addClass("popover").css("z-index", opt.zindex);
		if (opt.fixed) {
			menu.css("position", "fixed");
		}
		if (opt.autoClose) {
			if (opt.closeAfterClick == false) {
				menu.unbind("mouseup.popmenu").bind("mouseup.popmenu", function (e) {
					e.stopPropagation();
				});
			}
			$(document).bind("mouseup.popmenu", function () {
				menu.popMenu("close");
				$(document).unbind("mouseup.popmenu");
				if (opt.onClose) {
					opt.onClose();
				}
			});
		}
		$(window).bind("resize.popmenu", function () {
			menu.popMenu(options);
		});
		menu.show();
		var left = 0;
		if (opt.position == "center") {
			left = target.offset().left + target.outerWidth() / 2 - menu.outerWidth() / 2;
		} else if (opt.position == "right") {
			left = target.offset().left + target.outerWidth() - menu.outerWidth();
		} else {
			left = target.offset().left;
		}
		if (left + menu.outerWidth() > $(window).width()) {
			left = $(window).width() - menu.outerWidth();
		}
		var top = target.offset().top + target.outerHeight();
		if (opt.autoPosition && top + opt.offsetY + menu.outerHeight() > $(window).height() + $(document).scrollTop()) {
			menu.css({
				top: $(window).height() - menu.outerHeight() + $(document).scrollTop(),
				left: left + opt.offsetX
			});
		} else {
			menu.css({
				top: top + opt.offsetY,
				left: left + opt.offsetX
			});
		}
	};
})(jQuery);
/**
 *  扩展js String
 */
String.prototype.isEmpty = function () {
	if (this.replace(/(^\s*)|(\s*$)/g, '').length <= 0) {//null
		return true;
	} else {// not null
		return false;
	}
};
String.prototype.notEmpty = function () {
	return !this.isEmpty();
};
String.prototype.isEmail = function () {
	if (this.isEmpty() || (!/^([\w]+)(.[\w]+)*@([\w-]+\.){1,5}([A-Za-z]){2,4}$/.test(this))) {//格式不正确
		return false;
	} else {// 格式正确
		return true;
	}
};
String.prototype.isPhoneNumber = function () {
	if (this.isEmpty() || (!/^0{0,1}(13[0-9]|15[7-9]|153|156|18[7-9])[0-9]{8}$/.test(this))) {//格式不正确
		return false;
	} else {// 格式正确
		return true;
	}
};
String.prototype.minLength = function (minNum) {
	if (this.length >= minNum) {
		return true;
	} else {
		return false;
	}
};
String.prototype.maxLength = function (maxNum) {
	if (this.length <= maxNum) {
		return true;
	} else {
		return false;
	}
};
/**
 * 截取字符串
 * @param len 长度
 * @param s 后缀，默认省略符号
 * @returns {String}
 */
String.prototype.cut = function (len, s) {
	var resultStr = "";
	if (this == "") {
		return resultStr;
	}
	if (typeof s == "undefined") {
		s = "...";
	}
	var strLen = 0;
	for (var i = 0; i < this.length; i++) {
		if (this.charCodeAt(i) > 127 || this.charCodeAt(i) == 94) {
			strLen += 2;
		} else {
			strLen++;
		}
	}
	if (strLen <= len) {
		return this.toString();
	}
	strLen = 0;
	len = (len > s.length) ? len - s.length : len;
	for (var i = 0; i < this.length; i++) {
		if (this.charCodeAt(i) > 127 || this.charCodeAt(i) == 94) {
			strLen += 2;
		} else {
			strLen++;
		}
		if (strLen > len) {
			resultStr += s;
			break;
		}
		resultStr += this.charAt(i);
	}
	return resultStr;
};
/**
 * 获取字节长度，中文两个字节
 * @return {}
 */
String.prototype.byteLength = function () {
	var strLen = 0;
	for (var i = 0; i < this.length; i++) {
		if (this.charCodeAt(i) > 127 || this.charCodeAt(i) == 94) {
			strLen += 2;
		} else {
			strLen++;
		}
	}
	return strLen;
};

/**
 * 新版设计器新建选择分类和模板-初始化
 * @return {}
 */
function initTemplateCategorySelect() {
	$("#template-category-select li").unbind().bind("click", function () {
		$(".template-category li").removeClass("current");
		$(this).addClass("current");
		var category = $(this).attr("category");
		//加载模板文件
		getTemplates(category);
	});
	$(".item-container").die().on("click", function () {
		$(".template_selected").removeClass("template_selected");
		$(this).addClass("template_selected");
		$("#template_select_ok").enable();
	}).on("dblclick", function () {
		templateSelected();
	});
}

/**
 * 新版设计器新建选择分类和模板-加载可选模板
 * @return {}
 */
function getTemplates(category) {
	Util.get("/diagraming/gettemplates", {
		category: category
	}, function (data) {
		$(".template-select[chartId!='']").remove();
		for (var i = 0; i < data.templates.length; i++) {
			var tem = data.templates[i];
			$("#template-container").append('<div define="' + tem.chartId + '" class="item-container template-select radius3"><div><img src="/file/response/' + tem.thumbnail + '/chart_image"/></div>' + tem.title + '</div>');
		}
		var selected = $(".template_selected");
		if (selected.length <= 0) {
			$("#template_select_ok").disable();
		}
	});
}

var globalNewTeamId;
var globalNewFolderId;

/*新版设计器-新建-选择分类和模板dialog 入口*/
function globalNewDialog(teamId, folderId) {
	globalNewTeamId = teamId;
	globalNewFolderId = folderId;
	if ($("#dialog_new_diagram").length == 0) {
		Util.ajax({
			url: "/diagraming/new_dialog",
			data: {},
			success: function (data) {
				$("body").append(data);
				//弹出新建窗口
				$("#dialog_new_diagram").dialog();
				initTemplateCategorySelect();
				$("#template_select_ok").bind("click", function () {
					templateSelected();
				});
				$("#template_select_cancel").bind("click", function () {
					$("#dialog_new_diagram").dialog("close");
				});
				getTemplates("uncategorized");
			}
		});
	} else {
		$("#dialog_new_diagram").dialog();
	}
}

/**
 * 新版设计器新建选择分类和模板-选择模板
 * @return {}
 */
function templateSelected() {
	var selected = $(".template_selected");
	if (selected.length <= 0) {
		return;
	}
	var currentTag = $("#template-category-select li.current");
	var category = currentTag.attr("category");
	var templateId = selected.attr("define");
	if (!templateId) {
		templateId = "";
	}
	$("#dialog_new_diagram").dialog("close");
	var url = "/diagraming/new?template=" + templateId + "&category=" + category;
	if (globalNewTeamId) {
		url += "&team=" + globalNewTeamId;
	}
	if (globalNewFolderId) {
		url += "&folder=" + globalNewFolderId;
	}
	window.location.href = url;
}
