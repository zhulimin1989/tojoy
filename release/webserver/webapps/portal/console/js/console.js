$(document).ready(function () {
	if ($("#patchCount").html() == '0') {
		$("#patchCount").hide();
	}
	initDocsArray();
	content.init({
		homePage: homePageId,
		firstPageId: firstPageId,
		expand: false
	});
	$('#updatePasswordBtn').click(function (e) {
		content.toUpdatePwdPage();
	});
	$('#viewUserLoginLog').click(function (e) {
		content.toLoginLogPage();
	});
	//系统通知列表
	content.systemNotificationPage();
	//告警提示
	if(isAlarmSQLDebug){
		 $.notification({
	        title:'性能优化建议',
	        description:'在生产和高并发环境，请及时关闭SQL调试开关',
	        position: 'bottomRight',
	        icon:"&#xe7ee;" ,
	        delay:0,
	        color:'#FFB800'
	    });
	}
	window.onbeforeunload = confirmWhenExit;
	if (forceChangePwd) {
		Loginpassword.openupdatePasswordDailog("updatePasswordDailog", true);
	}
	if (!isSecurityPwdChange) {
		$('#updatePasswordDiv').remove();
	}
	//展示changeLog
	if (changeLogMD != '' && changeLogMD != '<#changeLogMD>') {
		var converter = new showdown.Converter();
		var changeLogHtml = converter.makeHtml(decodeURIComponent(changeLogMD));
		if ($('#changeLogDialog').length === 0) {
			var changeLogDialogWidth = $(window).width() * 0.8 > 1000 ? 1000 : $(window).width() * 0.8;
			var changeLogDialogHeight = $(window).height() * 0.8 > changeLogDialogWidth ? changeLogDialogWidth : $(window).height() * 0.8;
			$(document.body).append(" <div id=\"changeLogDialog\" style=\"width:" + changeLogDialogWidth + "px;height: " + changeLogDialogHeight + "px;display:none;\"><div style='overflow: auto;height: calc(100% - 45px);'>" + changeLogHtml + "</div></div>")
			$('#changeLogDialog').dialog({
				title: 更新日志,
				onClose: function () {
					$('#changeLogDialog').remove();
				}
			});
		}
	}
});
var docsArray = [];
var docsKeyArray = [];
var initDocsArray = function () {
	var pzff = {id: "obj_fead799c3a08827271c12fb481382947", docsUrl: "https://docs.awspaas.com/user-manual/aws-pass-console-user-manual-amc/"};//常用中的配置应用和分发应用
	docsArray.push(pzff);
	docsKeyArray.push(pzff["id"]);
	var yygl = {id: "obj_fead799c3a08824e229cd53849037105", docsUrl: "https://docs.awspaas.com/user-manual/aws-pass-console-user-manual-amc/"};//应用管理
	docsArray.push(yygl);
	docsKeyArray.push(yygl["id"]);
	var ywjm = {id: "bmportal", docsUrl: "https://docs.awspaas.com/user-manual/aws-pass-console-user-manual-businessmodel/"};//业务建模
	docsArray.push(ywjm);
	docsKeyArray.push(ywjm["id"]);
	var ddfw = {id: "job", docsUrl: "https://docs.awspaas.com/reference-guide/aws-paas-job-reference-guide/index.html"};//调度服务
	docsArray.push(ddfw);
	docsKeyArray.push(ddfw["id"]);
	var ljfw = {id: "cc", docsUrl: "https://docs.awspaas.com/reference-guide/aws-paas-cc-reference-guide/"};//连接服务
	docsArray.push(ljfw);
	docsKeyArray.push(ljfw["id"]);
	var ydyy = {id: "obj_fead799c3a08826630a0c21ccb7f5770", docsUrl: "https://docs.awspaas.com/emm/aws-pass-console-user-manual-emm/index.html"};//移动应用
	docsArray.push(ydyy);
	docsKeyArray.push(ydyy["id"]);
	var ydsb = {id: "obj_fead799c3a08838560a233464bfd0482", docsUrl: "https://docs.awspaas.com/emm/aws-pass-console-user-manual-emm/mdm/README.html"};//移动设备
	docsArray.push(ydsb);
	docsKeyArray.push(ydsb["id"]);
	var zzfw = {id: "org", docsUrl: "https://docs.awspaas.com/user-manual/aws-pass-console-user-manual-org/"};//组织服务
	docsArray.push(zzfw);
	docsKeyArray.push(zzfw["id"]);
	var qxfw = {id: "security", docsUrl: "https://docs.awspaas.com/user-manual/aws-pass-console-user-manual-security/"};//权限服务
	docsArray.push(qxfw);
	docsKeyArray.push(qxfw["id"]);
	var dhfw = {id: "navigation", docsUrl: "https://docs.awspaas.com/user-manual/aws-pass-console-user-manual-nav/"};//导航服务
	docsArray.push(dhfw);
	docsKeyArray.push(dhfw["id"]);
	var ztfg = {id: "obj_fead799c3a08826630a0c21ccb7f5880", docsUrl: "https://docs.awspaas.com/user-manual/aws-pass-console-user-manual-skin/"};//主题风格
	docsArray.push(ztfg);
	docsKeyArray.push(ztfg["id"]);
	var slyxgl = {id: "instanceManage", docsUrl: "https://docs.awspaas.com/user-manual/aws-pass-console-user-manual-prm/"};//实例运行管理
	docsArray.push(slyxgl);
	docsKeyArray.push(slyxgl["id"]);
	var fwzljk = {id: "obj_fead799c3a0883bf7421de14471d4232", docsUrl: "https://docs.awspaas.com/reference-guide/aws-paas-sla-reference-guide/index.html"};//服务质量监控
	docsArray.push(fwzljk);
	docsKeyArray.push(fwzljk["id"]);
	var rzsjcx = {id: "logManage", docsUrl: "https://docs.awspaas.com/reference-guide/aws-paas-log-reference-guide/index.html"};//日志审计查询
	docsArray.push(rzsjcx);
	docsKeyArray.push(rzsjcx["id"]);
};

var content = {
	opt: {},
	//当期显示页的url和tit
	currentPage: {},
	//通过tit获取导航的文本值
	navText: {},
	//临时显示的tab
	tempTab: [],
	initStyle: function () {
		var that = this, con = $(".content"), left = $(".content-left"), right = $(".content-right"), right_content = $(".content-right-content"), right_head = right.find(".content-right-head").outerHeight(), right_dir = right.find(".content-right-dir").outerHeight(), width = $(window).width(), height = $(window).height();
		//初始化容器高度
		con.css({
			height: height
		});
		right.css({
			height: height
		});
		right_content.css({
			height: height - right_head - right_dir
		});
		//左侧导航高度
		var left_top = $(".content-left-head").height();
		$(".content-left-main").css({
			height: height - left_top
		});
		//默认展开或者折叠左侧导航
		if (that.opt.expand == false) {
			left.css({
				width: 50
			});
			right.css({
				marginLeft: 50
			});
			that.collage(false);
		} else {
			left.css({
				width: that.opt.leftWidth
			});
			right.css({
				marginLeft: that.opt.leftWidth
			});
		}
	},
	collage: function (b) {
		var that = this, img = $("#logo-img"), left = $(".content-left"), right = $(".content-right"), obj = $("#expand_icon");
		//不器用动画
		if (b == false) {
			//隐藏导航上的标题和下拉箭头
			$("#left_main_content").find(".content-left-item").children("a").find("span:first").siblings("span,a").hide();
			//隐藏logo
			img.hide();
			//隐藏所有子级元素
			$("#left_main_content").find(".content-left-item-children").hide();
			//改变顶部样式
			obj.removeClass("collage").addClass("expand");
			obj.find("i").hide();
			that.initToggle();
			//设置选中状态
			$("#left_main_content").find(".content-left-item.ac").removeClass("ac").addClass("menuselect");
		} else {
			//隐藏导航上的标题和下拉箭头
			$("#left_main_content").find(".content-left-item").children("a").find("span:first").siblings("span,a").fadeOut("fast");
			//隐藏logo
			img.fadeOut();
			//隐藏所有子级元素
			$("#left_main_content").find(".content-left-item-children").slideUp(150);
			//缩小动画
			left.animate({
				width: 50
			}, that.opt.animateTime, function () {
				//改变顶部样式
				obj.removeClass("collage").addClass("expand");
				obj.find("i").hide();
				that.initToggle();
				//设置选中状态
				if ($("#left_main_content").find(".content-left-item.ac").length > 0) {
					var lac = $("#left_main_content").find(".content-left-item.ac");
					lac.removeClass("ac");
					if (lac.find(".content-left-item-children").children().hasClass("menuselect")) {
						lac.addClass("menuselect");
					}
				}
			});
			right.animate({
				marginLeft: 50
			}, that.opt.animateTime);
		}
		//记录当前为收缩状态
		that.opt.expand = false;
		//绑定悬浮显示子元素事件
		that.bindNavEvent();
	},
	expand: function () {
		var that = this, img = $("#logo-img"), left = $(".content-left"), right = $(".content-right"), con = $("#left_main_content"), obj = $("#expand_icon");
		//取消选中样式
		var curr_se = con.find(".content-left-item.menuselect");
		if (curr_se.find(".content-left-item-children").length > 0) {
			curr_se.removeClass("menuselect").addClass("ac");
		}
		img.fadeIn();
		//改变顶部样式
		obj.removeClass("expand").addClass("collage");
		obj.find("i").show();
		//展开动画
		left.animate({
			width: that.opt.leftWidth
		}, that.opt.animateTime, function () {
			that.initToggle();
			//显示导航上的标题和下拉箭头
			con.find(".content-left-item").children("a").find("span:first").siblings("span,a").show();
			if (curr_se.find(".content-left-item-children").length > 0) {
				curr_se.find(".content-left-item-children").show();
			}
		});
		right.animate({
			marginLeft: that.opt.leftWidth
		}, that.opt.animateTime);
		//记录当前为展开状态
		that.opt.expand = true;
		that.bindNavEvent();
	},
	//获取父级导航
	getNav: function (tit) {
		var that = this, con = $("#left_main_content");
		return con.find(".content-left-item[tit='" + tit + "']");
	},
	//获取子集导航
	getNavItem: function (tit) {
		var that = this, con = $("#left_main_content");
		return con.find(".content-left-item-children").children("div[tit='" + tit + "']");
	},
	getIframe: function (tit) {
		var con = $(".content-right-content");
		return con.find(".content-right-content-frames[tit=" + tit + "]");
	},
	getNavDom: function (tit) {
		var item = this.getNav(tit);
		if (item.length == 0) {
			item = this.getNavItem(tit);
		}
		return item;
	},
	bindNavEvent: function () {
		var that = this, con = $("#left_main_content");
		//展开状态时
		if (that.opt.expand) {
			con.find(".content-left-item").off("mouseenter.show").off("mouseleave.show");
			con.find(".content-left-item-nav").off("mouseup.show");
			that.bind();
		} else {
			con.find(".content-left-item").off("mouseenter.show").on("mouseenter.show", function () {
				var obj = $(this), child = obj.find(".content-left-item-children");
				if (child.length > 0) {
					child.addClass("ac").show().css({
						left: obj.offset().left + obj.outerWidth()
					});
					child.each(function (i, node) {
						var top = i * 40;
						if ($(this).hasClass("ac")) {
							$(this).css({
								top: top
							});
						}
					});
				} else {
					var url = obj.attr("url"), tit = obj.attr("tit");
					if (url) {
						child = $("<div class='content-left-item-children temp'><div left_nav tempnav url='" + url + "' tit='" + tit + "' ptit='" + tit + "'><a href='#'>" + obj.find("span").eq(1).text() + "</a></div>").appendTo(obj);
						child.addClass("ac").show().css({
							left: obj.offset().left + obj.outerWidth(),
							top: 0
						});
						if (obj.hasClass("menuselect")) {
							child.find("div[left_nav]").addClass("menuselect");
						}
						child.find("div[left_nav]").on("mouseup.redirect", function (e) {
							var obj_ = $(this), cd = obj_.find(".content-left-item-children"), tit = obj_.attr("tit"), ptit = obj_.attr("ptit");
							that.redirect(tit, ptit, obj_);
							obj_.addClass("menuselect");
							e.stopPropagation();
						});
					}
				}
			}).off("mouseleave.show").on("mouseleave.show", function () {
				var obj = $(this), child = obj.find(".content-left-item-children");
				if (child.length > 0) {
					child.removeClass("ac").hide().css({
						left: 0,
						top: 0
					});
					if (obj.find(".content-left-item-children.temp").length > 0) {
						obj.find(".content-left-item-children.temp").remove();
					}
				}
			});
			con.find(".content-left-item-nav").off("mouseup.show").on("mouseup.show", function (e) {
				con.find(".menuselect").removeClass("menuselect");
				var obj = $(this), tit = obj.parent().attr("tit");
				if (obj.parent().hasClass("menuselect")) {
					obj.parent().removeClass("menuselect");
				} else {
					obj.parent().addClass("menuselect");
				}
				if (obj.next(".content-left-item-children.temp").length == 1) {
					that.redirect(tit, tit, obj.parent());
				}
				e.stopPropagation();
			});
		}
	},
	init: function (options) {
		this.opt = $.extend({
			leftWidth: 200,
			expand: true,
			animateTime: 200,
			homePage: ""
		}, options || {});
		//遍历如果二级下面没有子菜单，把自己隐藏
		$("#left_main_content").children(".content-left-item").each(function () {
			var div = $(this);
			var sec_filter = $(this).attr("sec_filter") == "true";
			if (div.find(".content-left-item-children").length == 0 && sec_filter) {
				div.hide();
			}
		});
		//初始化
		this.bind();
		this.toHomePage();
		this.initStyle();
		this.initResize();
		this.initToggle();
		this.bindNavEvent();
		this.initTab();
		this.initTemp();
	},
	bind: function () {
		$("li[hovertoshow='hovertoshow']").off("mouseenter").on("mouseenter", function () {
			var obj = $(this);
			if (!obj.hasClass('line')) {
				$('#managerLi').attr('hovertoshow', '');
			}
			$('.content-dropmenu').hide();
			obj.children(".content-dropmenu").show();
		}).off("mouseleave").on("mouseleave", function () {
			var obj = $(this);
			obj.children(".content-dropmenu").hide();
			$('#managerLi').attr('hovertoshow', 'hovertoshow');
		});
		//导航绑定单击事件
		var that = this, con = $("#left_main_content");
		con.find("div[left_nav]").off("mouseup.redirect").on("mouseup.redirect", function (e) {
			var obj = $(this), cd = obj.find(".content-left-item-children"), tit = obj.attr("tit"), ptit = obj.attr("ptit");
			if (obj.hasClass("content-left-item-children-menu-item")) {
				var span = obj.find(".content-label");
				var id = span.attr("id");
				var sid = $("#frmMain").find("#sid").val();
				useClusterServer(id, sid);
				e.stopPropagation();
				return;
			}
			//原代码片段，几乎没用
			// if (cd.length > 0) {
			// 	if (cd.is(":visible")) {
			// 		that.hideChildren(obj);
			// 	} else {
			// 		that.showChildren(obj);
			// 	}
			//新代码，如果点击导航菜单已经存在一个页面，是切换过去，而不是重新加载一次
			var span = $(".content-right-head-center").find("span[currnav='" + tit + "']");
			if (span.length > 0) {
				var currnav = tit;
				span.addClass("ac").siblings().removeClass("ac");
				that.setSelectedStyle(span);
				$(".content-right-dir").find(".iframe-close").attr("tit", tit);
				//显示目标窗口
				var iframe = that.getIframe(span.attr("tit"));
				$(".content-right-content-frames").hide();
				iframe.show();
				$(".content-right-content").children().css({
					opacity: "1",
					filter: "alpha(opacity=100)"
				});
				//设置iframe标题路径
				if (that.getNavItem(currnav).length > 0) {
					that.setPos(ptit, that.getNavItem(currnav));
					//改变doc的tit
					var dir = $(".content-right-dir");
					var docs_icon = dir.find(".iframe-docs");
					var index = $.inArray(ptit, docsKeyArray);
					if (index != -1) {
						docs_icon.show();
					} else {
						docs_icon.hide();
					}
					docs_icon.attr("tit", ptit);
					//改变doc的tit end
				} else {
					that.setPos(ptit, that.getNav(currnav));
				}
				that.setSelectedStyle(tit);
			} else {
				if (ptit || $("div[tit=" + tit + "] .content-left-item-children").children().length == 0) { // 没有父导航，或者没有子导航
					that.redirect(tit, ptit, obj);
				} else {
					that.setSelectedStyle(tit);
				}
			}
			e.stopPropagation();
		});
		con.find(".content-left-item-children.temp").children().on("mouseup.redirect", function (e) {
			e.stopPropagation();
		});
	},
	showChildren: function (obj) {
		this.hideOthers();
		obj.addClass("ac").siblings().removeClass("ac");
		obj.find(".content-left-item-children").show();
		obj.find("span.down").removeClass("down").addClass("up");
	},
	hideChildren: function (obj) {
		obj.removeClass("ac");
		obj.find("span.up").removeClass("up").addClass("down");
		obj.find(".content-left-item-children").hide();
	},
	hideOthers: function () {
		var con = $("#left_main_content");
		con.find(".content-left-item.ac").removeClass("ac");
		con.find("span.up").removeClass("up").addClass("down");
		con.find(".content-left-item-children").hide();
	},
	//resize
	initResize: function () {
		$(window).off("resize.content").on("resize.content", function () {
			content.initStyle();
		});
	},
	//显示和隐藏左侧导航的操作
	initToggle: function () {
		var that = this;
		var arr = $(".content-icons.collage");
		if (arr.length > 0) {
			$(".content-icons.collage").off("click").on("click", function () {
				that.collage(this);
			});
		} else {
			arr = $(".content-icons.expand");
			$(".content-icons.expand").off("click").on("click", function () {
				that.expand(this);
			});
		}
	},
	currNav: "",
	redirect: function (tit, ptit, obj, param, customUrl) {
		if (ptit == null) {
			ptit = tit;
		}
		var url = obj.attr("url");
		if (customUrl) {
			url = customUrl;
		}
		if (param) {
			url = url + encodeURIComponent(obj.attr('param'));
		}
		this.setPos(ptit, obj);
		//记录父级导航标题
		var pName = this.getNav(ptit).find("a:first").children().eq(1).text();
		if (pName == "") {
			pName = this.getNavItem(tit).find("a:first").eq(0).text();
		}
		this.navText[tit] = pName;
		//加载url
		this.loadSrc(tit, url, ptit);
		this.setSelectedStyle(tit);
	},
	//设置导航路径
	setPos: function (ptit, obj) {
		var con = $(".content-right-content"), titcon = this.getNav(ptit), url = obj.attr("url"), tit = obj.attr("tit");
		var title = "";
		if (!obj.hasClass("content-left-item")) {
			//dashboard中 常用的几个菜单中字体图标会放在导航处，所以加上是否包含字体图标的判断
			if (obj.find(".awsui-iconfont").length > 0) {
				title = obj.find(".op_name").text();
			} else {
				title = obj.text();
			}

		} else {
			title = obj.find("a").children().eq(1).text();
		}
		var text = "<a onclick='content.loadSrc(\"" + tit + "\",\"" + url + "\", \"" + ptit + "\")' href='javascript:void(0)'>" + title + "</a>";
		if (url == undefined) {
			text = title;
		}
		//点击子导航，显示多级导航
		if (obj.attr("tempnav") != null) {
		} else {
			if (!obj.hasClass("content-left-item")) {
				if (!titcon || titcon.length == 0) {
					titcon = $("div[ptit=" + ptit + "]").parent().parent();
				}
				//text = "<a onclick='content.loadSrc()' class='root' href='javascript:void(0)'>" + titcon.find("a").children().eq(1).text() + "</a>" + " <a>/</a> " + text;
				text = "<a class='root' style='cursor: default;' href='javascript:void(0)'>" + titcon.find("a").children().eq(1).text() + "</a>" + " <a>/</a> " + text;
			}
		}
		//右侧导航显示
		$(".content-right-dir-items").html(text);
	},
	//设置选中样式
	setSelectedStyle: function (tit) {
		var that = this, con = $("#left_main_content"), item = that.getNav(tit);
		con.find(".menuselect").removeClass("menuselect");
		con.find(".content-left-item.ac").removeClass("ac");
		if (that.opt.expand) {
			con.find("span.up").removeClass("up").addClass("down");
			con.find(".content-left-item-children").hide();
			if (item.length > 0 && item.find(".content-left-item-children").length > 0) {
				var nav = item.children("a");
				var arrow = nav.find("content-icons:last");
				if (nav.find(".down").length > 0) {
					item.find(".content-left-item-children").hide();
					item.addClass("ac").siblings().removeClass("ac");
					arrow.removeClass("down").addClass("up");
					nav.next(".content-left-item-children").show();
				} else if (nav.find(".up").length > 0) {
					nav.next(".content-left-item-children").hide();
					arrow.removeClass("up").addClass("down");
					item.removeClass("ac");
				} else {
					con.find(".menuselect").removeClass("menuselect");
					con.find(".ac").removeClass("ac");
					obj.addClass("menuselect");
					con.find(".content-left-item-children").hide();
				}
			} else if (item.length > 0 && item.find(".content-left-item-children").length == 0) {
				item.addClass("menuselect");
			} else {
				item = that.getNavItem(tit);
				item.addClass("menuselect");
				var parentCon = item.parent(), parentCon_ = parentCon.parent();
				parentCon.show();
				parentCon_.addClass("ac").siblings().removeClass("ac");
				item.parent().prev().find("span.down").removeClass("down").addClass("up");
			}
		} else {
			item = that.getNavDom(tit);
			item.addClass("menuselect");
			item.parent().parent().addClass("menuselect");
		}
	},
	loadSrc: function (tit, url, ptit, isRefresh) {
		var con = $(".content-right-content"), that = this, iframe = null;
		if (tit == null && url == null) {
			that.toHomePage();
			return;
		}
		//记录当前主导航的标题和路径
		that.currentPage.tit = tit;
		that.currentPage.url = url;
		//显示head上的tab块
		that.showTab(that.currentPage, ptit);
		//如果iframe已经存在则显示，不存在创建
		iframe = that.getIframe(ptit);
		if (url == undefined) {
			url = "./w?sid=" + $("#sid").val() + "&cmd=CONSOLE_DASHBOARD_MAIN_PAGE";
		}
		if (iframe.length == 0) {
			iframe = $("<iframe class='content-right-content-frames' allowfullscreen='true' frameborder='0' webkitallowfullscreen='true' src='" + url + "' tit='" + ptit + "'></iframe>").appendTo(con);
			iframe.siblings().hide();
		} else {
			iframe.attr("src", encodeURI(url)).show();
			iframe.siblings().hide();
		}
	},
	//根据点击的导航，显示head上的方块tab
	showTab: function (obj, ptit) {
		var that = this, con = $(".content-right-head-center");
		//显示和配置页面右上角关闭按钮
		that.close(ptit);
		that.showDocs(ptit);
		that.removeTemp(obj.tit);
		var currItem = con.find(".tabitem[tit=" + ptit + "]");
		var parentItem = $("div[tit=" + obj.tit + "]").parent().parent().find("a.content-left-item-nav");
		if (currItem.length > 0) {
			currItem.addClass("ac").siblings().removeClass("ac");
			currItem.attr("url", obj.url);
			currItem.attr("currnav", obj.tit);
			currItem.attr("title", that.navText[obj.tit]);
			return;
		}
		if (parentItem && that.navText[obj.tit] == "") {
			var tabPtit = $(parentItem.parent()).attr("tit");
			var item = $("<span title='" + $.trim(that.navText[obj.tit]) + "' url='" + obj.url + "' currnav='" + obj.tit + "' tit='" + ptit + "' class='tabitem ac'></span>").appendTo(con);
		} else {
			var item = $("<span title='" + $.trim(that.navText[obj.tit]) + "' url='" + obj.url + "' currnav='" + obj.tit + "' tit='" + ptit + "' class='tabitem ac'></span>").appendTo(con);
		}
		item.siblings().removeClass("ac");
		that.initTab();
		that.tabClick();
	},
	initTemp: function () {
		var that = this, con = $("#left_main_content");
		that.tempTab = [];
		con.find("div[left_nav][temp]").each(function () {
			var obj = $(this);
			that.tempTab.push(obj.attr("tit"));
		});
	},
	removeTemp: function (tit) {
		var that = this, con = $(".content-right-head-center");
		for (var i = 0; i < that.tempTab.length; i++) {
			var t = that.tempTab[i];
			if (t == tit) {
				return;
			}
			var obj = con.find("span[currnav=" + t + "]");
			var iframe = that.getIframe(obj.attr("tit"));
			iframe.remove();
			obj.remove();
		}
		that.initTab();
	},
	initTab: function () {
		var con = $(".content-right-head-center");
		var first_left = 0;
		con.find(".tabitem").each(function () {
			var obj = $(this);
			obj.css({
				left: first_left
			});
			first_left = obj.position().left + obj.width() + 8;
		});
	},
	//点击tab的事件
	tabClick: function () {
		var that = this, con = $(".content-right-head-center"), con_ = $("#left_main_content"), main = $(".content-right-content"), dir = $(".content-right-dir"), close_icon = dir.find(".iframe-close");
		con.find(".tabitem").off("click").on("click", function () {
			var dom = $(this), currnav = dom.attr("currnav"), tit = dom.attr("tit"), ptit = dom.attr("ptit"), url = dom.attr("url");
			//加载路径
			// that.redirect(currnav, tit, that.getNavDom(currnav));
			//更改显示块的样式
			var currItem = con.find(".tabitem[tit=" + tit + "]");
			currItem.addClass("ac").siblings().removeClass("ac");
			that.setSelectedStyle(currnav);
			close_icon.attr("tit", tit);
			//显示目标窗口
			var iframe = that.getIframe(tit);
			$(".content-right-content-frames").hide();
			iframe.show();
			main.children().css({
				opacity: "1",
				filter: "alpha(opacity=100)"
			});
			//设置iframe标题路径
			if (that.getNavItem(currnav).length > 0) {
				that.setPos(tit, that.getNavItem(currnav));
			} else {
				//后台管理员菜单：系统通知列表
				if (tit=="systemnotifications") {
					that.setPos(tit, $("#systemNotificationBtn"));
				}else{
					that.setPos(tit, that.getNav(currnav));
				}
			}
			var docs_icon = dir.find(".iframe-docs");
			var index = $.inArray(tit, docsKeyArray);
			if (index != -1) {
				docs_icon.show();
			} else {
				docs_icon.hide();
			}
			docs_icon.attr("tit", tit);
		});
		var iframe, currtab, curriframe, timeout_ = null;
		con.find(".tabitem").off("mouseenter").on("mouseenter", function () {
			var tit = $(this).attr("tit"), currnav = $(this).attr("currnav");
			currtab = con.find(".tabitem.ac");
			curriframe = that.getIframe(currtab.attr("tit"));
			if (tit == currtab.attr("tit")) {
				return;
			}
			if (tit == that.opt.homePage) {
				iframe = main.find("iframe:first");
			} else {
				iframe = that.getIframe(tit);
			}
			timeout_ = setTimeout(function () {
				// curriframe.hide();
				$(".content-right-content-frames").hide();
				iframe.css({
					opacity: ".6",
					filter: "alpha(opacity=60)"
				}).show();
				if (that.getNavItem(currnav).length > 0) {
					that.setPos(tit, that.getNavItem(currnav));
				} else {
					//后台管理员菜单：系统通知列表
					if (tit=="systemnotifications") {
						that.setPos(tit, $("#systemNotificationBtn"));
					}else {
						that.setPos(tit, that.getNav(currnav));
					}
				}
			}, 300);
		});
		con.find(".tabitem").off("mouseleave").on("mouseleave", function () {
			if (timeout_) {
				clearTimeout(timeout_);
			}
			currtab = con.find(".tabitem.ac"), tit_ = currtab.attr("currnav"), tit = currtab.attr("tit");
			curriframe = that.getIframe(tit);
			if (iframe && iframe.length > 0) {
				iframe.css({
					opacity: "1",
					filter: "alpha(opacity=100)"
				});
				iframe.hide();
			}
			curriframe.show();
			if (that.getNavItem(tit_).length > 0) {
				that.setPos(tit, that.getNavItem(tit_));
			} else {
				//后台管理员菜单：系统通知列表
				if (tit=="systemnotifications") {
					that.setPos(tit, $("#systemNotificationBtn"));
				}else {
					that.setPos(tit, that.getNav(tit_));
				}
			}
		});
	},
	close: function (ptit) {
		var con = $(".content-right-dir"), center = $(".content-right-head-center"), that = this, close_icon = con.find(".iframe-close");
		var ac = center.find(".tabitem.ac");
		if (ptit != that.opt.homePage && ptit != null) {
			close_icon.show();
			close_icon.attr("tit", ptit);
		} else {
			close_icon.fadeOut("fast");
			close_icon.attr("tit", that.opt.homePage);
		}
		close_icon.off("click").on("click", function () {
			var tit_ = $(this).attr("tit");
			ac = center.find(".tabitem.ac");
			that.closeIframe(tit_);
			ac.hide().remove();
			var items = center.find(".tabitem");
			//如果最后一个是概览  则不显示close按钮
			if (items.length == 1 && items.attr("tit") == "obj_ce318c5a66d546afbe22db8fa0c2f4eb") {
				var close_icon = con.find(".iframe-close");
				close_icon.hide();
			}
			try {
				if (center.find(".tabitem").length == 0) {
					that.toHomePage();
					close_icon.hide();
				} else {
					center.find(".tabitem:last").addClass("ac").trigger("click");
					that.initTab();
				}
			} catch (e) {
			}


		});
	},
	showDocs: function (ptit) {
		var con = $(".content-right-dir");
		var docs_icon = con.find(".iframe-docs");
		var that = this;
		var index = $.inArray(ptit, docsKeyArray);
		if (index != -1) {
			if (ptit != that.opt.homePage && ptit != null) {
				docs_icon.show();
			} else {
				docs_icon.hide();
			}
		} else {
			docs_icon.hide();
		}
		docs_icon.attr("tit", ptit);
		docs_icon.off("click").on("click", function () {
			var ptitC = $(this).attr("tit");
			var indexC = $.inArray(ptitC, docsKeyArray);
			var docsUrl = docsArray[indexC]["docsUrl"]
			// window.open(docsUrl);
			var opt = {
				target: window.parent
			};
			$.AWSOpen(docsUrl, opt);
		});
	},
	closeIframe: function (key) {
		var con = $(".content-right-content");
		var iframe = con.find(".content-right-content-frames[tit=" + key + "]");
		iframe.remove();
	},
	toHomePage: function () {
		//加载路径
		var param = $("div[left_nav][tit=" + this.opt.homePage + "]");
		this.redirect(this.opt.homePage, this.opt.homePage, param);
		if(isYijingCloud && this.opt.firstPageId == "obj_d6da5ecc355e460682e3d50f09eb8f47"){
			this.opt.firstPageId = "obj_b86858dad50c4ca09421efefa85f0eda";
			showCreateAppDialogForYijing();
		}
		//if (param != undefined) {
		// 注释了此部分，因为删除了ID为obj_b86858dad50c4ca09421efefa85f0eda 的导航菜单(应用概览)
		// if(this.opt.firstPageId != 'obj_b86858dad50c4ca09421efefa85f0eda'){
		// 	param = $("div[left_nav][tit=" + this.opt.firstPageId + "]");
		// 	this.redirect(this.opt.firstPageId, this.opt.firstPageId, param);
		// }
		this.initTab();
	},
	toUpdatePwdPage: function () {
		var isContinue = true;
		// $('#updatePasswordForm').find('tr.force-change-pwd-tips').remove();
		Loginpassword.openupdatePasswordDailog("updatePasswordDailog", isContinue, false);
	},
	// 查看登录日志
	toLoginLogPage: function () {
		$('#editUserInfoPanel').hide().removeClass('show');
		$("#userLoginLogDailog").dialog({
			title: 查看登录日志,
			buttons: [{
				text: 关闭,
				handler: function () {
					$("#userLoginLogDailog").dialog('close');
				}
			}]
		});
		// 加载数据
		$.post('./jd?sid=' + sid + '&cmd=CLIENT_USER_INFO_LOGIN_LOG', {
			logCount: 200
		}, function (responseObject) {
			if (responseObject['result'] == 'ok') {
				var datas = responseObject['data']['userLoginLog'];
				// 将数据填充到table中，tableId=userLoginLogTbl
				var _table = $("#userLoginLogTbl");
				_table.css('padding', '0');
				_table.children().remove();
				var len = datas.length;
				len = 15;
				for (var i = 0; i < len; i++) {
					var data = datas[i];
					var loginDate = data['startTime'];
					var logoutDate = data['closed'] ? data['closeTime'] : '';
					var ip = data['ip'] == undefined ? '' : data['ip'];
					var _tr = $('<tr><td style="width: 50px; text-align: center; ">' + (i + 1) + '</td>' + '<td style="width: 140px; text-algin: center; ">' + loginDate + '</td>' + '<td style="width: 140px; text-algin: center; ">' + logoutDate + '</td>' + '<td style="width: 100px; text-algin: center; ">' + ip + '</td></tr>');
					_table.append(_tr);
				}
			}
		}, 'json');
	},
	systemNotificationPage:function(){
		var systemNotificationUrl = "./w?sid="+$("#sid").val()+"&cmd=CONSOLE_COMMON_ADDONS_SYSTEMNOTIFICATION_HOME";
		//后台管理员菜单：系统通知列表绑定单击事件
		var that = this, con = $("#systemNotificationBtn");
		con.off("mouseup.redirect").on("mouseup.redirect", function (e) {
			var obj = $(this), tit = obj.attr("tit"), ptit = obj.attr("ptit");
			obj.attr("url",systemNotificationUrl);
			//新代码，如果点击导航菜单已经存在一个页面，是切换过去，而不是重新加载一次
			var span = $(".content-right-head-center").find("span[currnav='" + tit + "']");
			if (span.length > 0) {
				var currnav = tit;
				span.addClass("ac").siblings().removeClass("ac");
				that.setSelectedStyle(span);
				$(".content-right-dir").find(".iframe-close").attr("tit", tit);
				//显示目标窗口
				var iframe = that.getIframe(span.attr("tit"));
				$(".content-right-content-frames").hide();
				iframe.show();
				$(".content-right-content").children().css({
					opacity: "1",
					filter: "alpha(opacity=100)"
				});
				//设置iframe标题路径
				that.setPos(ptit, obj);
			} else {
				if (ptit || $("div[ptit=" + tit + "]").length == 0) { // 没有父导航，或者没有子导航
					that.redirect(tit, ptit, obj);
				} else {
					that.setSelectedStyle(tit);
				}
			}
			e.stopPropagation();
		});
	},
	logout: function () {
		awsui.MessageBox.confirm(提示, 确认离开系统吗, function () {
			//将checkout状态设置为IDEL
			confirmWhenExit();
			document.getElementById('frmMain').cmd.value = "CONSOLE_ADMIN_LOGOUT";
			document.getElementById('frmMain').target = "_parent";
			document.getElementById('frmMain').submit();
			return false;
		});
	}
};

function switchPage(type) {
	if (type == "COE") {
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			async: false,
			dataType: "json",
			data: {
				sid: $("#sid").val(),
				cmd: "com.actionsoft.apps.coe.pal_user_login_from_other"
			},
			ok: function (r) {
				var sessionId = r.data.sid;
				palPostcall('palMain', './w', {cmd: 'com.actionsoft.apps.coe.pal_user_home_page', sid: sessionId});
				return false;
			}
		});
		return false;
	} else if (type == "BPA") {
		document.frm.cmd.value = "com.actionsoft.apps.coe.bpa_home_page";
	} else if (type == 'BPAD') {// 新版bpa
		debugger;
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			async: false,
			dataType: "json",
			data: {
				sid: $("#sid").val(),
				cmd: "com.actionsoft.apps.coe.bpa.advanced_aws_login"
			},
			ok: function (r) {
				var sessionId = r.data.sid;
				palPostcall('bpaMain', './w', {cmd: 'com.actionsoft.apps.coe.bpa.advanced_index', sid: sessionId});
				return false;
			}
		});
		return false;
	} else if (type == "BAM") {
		document.frm.cmd.value = "com.actionsoft.apps.coe.bam_portal_page";
	} else {
		document.frm.cmd.value = "CLIENT_USER_HOME";
	}
	document.frm.target = "_blank";
	document.frm.submit();
}

/**
 * pal请求 by sunlh
 * @param id
 * @param url
 * @param params
 * @param target
 */
function palPostcall (id, url, params, target) {
	// 防止反复添加
	var dom = document.getElementById(id);
	if(dom) {
		document.body.removeChild(dom);
	}
	var temp_form = document.createElement("form");
	temp_form .action = url;
	temp_form .target = target == undefined ? "_blank" : target;
	temp_form .method = "get";// 先用get，用post请求后刷新浏览器不识别url
	temp_form .style.display = "none";
	for (var x in params) {
		var opt = document.createElement("textarea");
		opt.name = x;
		opt.value = params[x];
		temp_form .appendChild(opt);
	}
	temp_form.setAttribute('id', id);
	document.body.appendChild(temp_form);
	temp_form.submit();
}

function useClusterServer(id, sid) {
	awsui.ajax.request({
		type: "POST",
		url: "./jd",
		async: false,
		dataType: "json",
		data: {
			sid: sid,
			instId: id,
			cmd: "CONSOLE_ADMIN_USE_CLUSTER_SERVER"
		},
		ok: function (r) {
			var sessionId = r.data.sid;
			postcall("./w", {
				cmd: "CONSOLE_ADMIN_HOME",
				sid: sessionId
			});
		}
	});
}

function postcall(url, params) {
	var tform = document.createElement("form");
	tform.action = url;
	tform.method = "post";
	tform.style.display = "none"
	tform.target = "_top";
	for (var x in params) {
		var opt = document.createElement("input");
		opt.name = x;
		opt.value = params[x];
		tform.appendChild(opt);
	}
	var opt = document.createElement("input");
	opt.type = "submit";
	tform.appendChild(opt);
	document.body.appendChild(tform);
	tform.submit();
	document.body.removeChild(tform);
}

function openPatchPage() {
	$.openSidebar({
		url: "./w?cmd=CONSOLE_BINPATCH_PAGE&sid=" + sid,
		title: "平台临时差异补丁",
		closeText: "收起",
		width: "700px",
		isMode: true,
		color: "#fff",
		iframeId: "patchlist",
		topZone: "show",
		onClose: function () {
		}
	});
}

/**
 * 易鲸云新建应用
 */
function showCreateAppDialogForYijing(){
 	$("#yijingCreateAppForm")[0].reset();
	$("#yijing-createApp-dlg").dialog({
		title: "新建应用", model: true, draggable: true, width: 740, height: 357
	});
	$(".awsui-dialog .dlg-content").css("margin", "0px");
	$(".awsui-dialog .dlg-content").css("border", "none");
	$(".awsui-dialog .dlg-title").css("margin-bottom", "5px");

	registerCreateAppEvent();
}

function registerCreateAppEvent(){
	$("#createApp").off("click").on("click",function(){
		var firstPageId ="obj_d6da5ecc355e460682e3d50f09eb8f47";
		var param = $("div[left_nav][tit=" + firstPageId + "]");
		var customUrl = "./w?sid=" + $("#sid").val() + "&cmd=CONSOLE_ADMIN_AMC_APPLICATION_DEVELOP&param={navIndex: 2, defaultShowCreateDlg: true}";
		content.redirect(firstPageId, firstPageId, param, null, customUrl);
		content.initTab();
		$("#yijing-createApp-dlg").dialog("close");
	});


	$("#appTemplate").off("click").on("click",function(){
		showAppstoreWindow(false);
		$("#yijing-createApp-dlg").dialog("close");
	});


	$("#Customized").off("click").on("click",function(){
		var url ="http://yijingyun.mikecrm.com/DOYdUz8";
		if (window.dd && window.dd.biz) {
			dd.biz.util.openLink({
				url: url,//要打开链接的地址
				onSuccess: function (result) {},
				onFail: function (err) {}
			});
		}else{
			window.open(url);
		}

		$("#yijing-createApp-dlg").dialog("close");
	});




}

function openConsoleModelMainPage(appId, id, openType) {
    if (openType == 'dataservice') {
        var url = "./w?sid=" + $('#sid').val() + "&cmd=CONSOLE_I_CC_MAIN&optType=mainPageEnter&appId=" + appId + "&dsId=" + id;
        content.loadSrc('obj_a48df516fbff483e87b9271e746f2cba', url, 'cc');
    } else if (openType == 'dataflow') {
        var url = "./w?sid=" + $('#sid').val() + "&cmd=CONSOLE_I_DATAFLOW_MAIN";
        content.loadSrc('obj_daa08e286b884b13a358c9497eaeefbb', url, 'Dataflow');
    }
}