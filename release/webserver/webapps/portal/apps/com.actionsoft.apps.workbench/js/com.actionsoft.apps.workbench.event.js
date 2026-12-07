var Datepicker = function () {
	/* 绑定出发事件 */
	jQuery("#navigationInterval").unbind("click").bind("click", function () {
		var disp = jQuery(".navigationDatepickerDivAws").css("display");
		if (disp == "none") {
			datepickerStartClick = false;
			jQuery("#datepickerStart").addClass("inputSelect");
			jQuery("#datepickerEnd").removeClass("inputSelect");
			var offset = jQuery(this).offset();
			jQuery("div.navigationDatepickerDivAws").css("left", $("#processSearchTable").width() - $(".navigationDatepickerDivAws").width());
			//jQuery("div.navigationDatepickerDivAws").css("left",offset.left + jQuery(this).width() - jQuery(".navigationDatepickerDivAws").width() + config.showLeft);
			// jQuery("div.navigationDatepickerDivAws").css("top", 135);
			jQuery("div.navigationDatepickerDivAws").css("top", jQuery(this).height() + offset.top);
			//TODO 显示日期设置选择位置
			//setDatepickerGroupPosition();
			jQuery(".navigationDatepickerDivAws").show();
			//改变图标
			jQuery("#navigationInterval").find(".report-navigation-time-interval-downarrow").removeClass("report-navigation-icon-downarrow-black-down").addClass("report-navigation-icon-downarrow-black-up");
			setDivTimeOutColse(".navigationDatepickerDivAws");
		} else {
			jQuery(".navigationDatepickerDivAws").hide();
			jQuery("#navigationInterval").find(".report-navigation-time-interval-downarrow").addClass("report-navigation-icon-downarrow-black-down").removeClass("report-navigation-icon-downarrow-black-up");
		}
	});
};
var Pagination = {
	loadPagination: function (currentpage) {
		if (sumData == 0) {
			$("#table-bottom").hide();
		} else {
			$("#table-bottom").show();
		}
		if (window.moreStyle) {
			return;
		}
		$("#Pagination").pagination(sumData, {
			pageLimit: limit,
			showItem: 8,
			ellipseCount: 2,
			ellipseText: "...",
			linkTo: "javascript:void(0)",
			prevText: parent.上一页,
			nextText: parent.下一页,
			currentPage: currentpage,
			showIfSinglePage: true,
			prevShowAlways: true,
			nextShowAlways: true,
			showIfSinglePage: true,
			loadFirstPage: false,
			callback: function (pageNum, start) {
				pageNO = pageNum;
				Pagination.taskPagination(start);
			}
		});
	},
	//展示下一页、上一页数据请求数据
	taskPagination: function (start) {
		//是否刷新分页插件；（注意：当点击不同的导航栏选项 ，分页不会自动刷新变化总页数）
		// 已办默认加载时间段内容的
		// if ($('#navDiv ul li[boxname = "history"]').hasClass("active")) {
		// 	parent.searchTimeStart = "2020-07-01";
		// 	parent.searchTimeEnd = "2020-07-31";
		// } else {
		// 	parent.searchTimeStart = "";
		// 	parent.searchTimeEnd = "";
		// }
		var twin = parent == null ? window : parent;
		WorkbenchDataEvent.searchData(twin.owner, twin.title, twin.searchTimeStart, twin.searchTimeEnd, start, false, twin.iobd, twin.ior, twin.ios, twin.ioc, "", twin.extObj);

		//隐藏批量处理和删除按钮
		twin.$("#batchGoup .button").hide();
		twin.$("#deleteDelegationButton").hide();
		$(".check-group").prop("checked", false);
		$(".check-group").check("update");
	}
};
var MoreStyle = {
	curPage : 1,
	moreIsLoading : false,
	searchMore : false,
	init : function() {
		MoreStyle.curPage = 1;
		if(!window.moreStyle){
			return;
		}
		$("#listDiv").unbind('scroll');
		$("#listDiv").scroll(function() {
			var nDivHight = $(this).height();
			var nScrollHight = $(this)[0].scrollHeight; // 滚动距离总长(注意不是滚动条的长度)
			var nScrollTop = $(this)[0].scrollTop; // 滚动到的当前位置
			if (nScrollHight - nScrollTop - nDivHight <= 30) {
					MoreStyle.load();
			}
		});
	},
	load : function() {
		if(this.searchMore){
			if (!this.moreIsLoading) {
				this.moreIsLoading = true;
				this.curPage++;
				Pagination.taskPagination((MoreStyle.curPage - 1) * limit + 1);
			}
		}
	},
	decideMore : function(length) {
		this.searchMore = length > 0 && length == parent.limit;
		if (!this.searchMore) {
			parent.$("#tagLoadMore").addClass("awsui-btn-disabled").blur();
		}else{
			parent.$("#tagLoadMore").removeClass("awsui-btn-disabled");
		}
	}
}


var LoadContent = {
	//左侧菜单
	sidebar:function(){
		var winW = $(window).width();
		var winH = $(window).height();
		$("#contentDiv").width(winW-180);
		$("#contentDiv").height(winH-2);

		var collapse = $('#sidebarCollapseBasic').sidebarCollapse({
			width: '150',
			height:winH,
			cssStyle:{ //改变侧边栏的展现风格，这里按自己的需求来增加css样式
				border:"1px solid #e9e9e9",
				background:"#fff"
			},
			speed: 20,
			content: $("#navDiv").html(),

			callback: function(item) { //点击事件的回调函数
				console.log(item[0].offsetLeft);
			}
		});


		return collapse;
	},
	layout: function () {
		var options = {
			left: {
				target: "#navDiv",
				closable: false
			},
			right: {
				target: "#contentDiv"
			}
		};
		$(window).layout(options);
		//$("#navDiv").css("background", "#f9f9f9");
	},

	initExtendPropertyCombobox: function () {
		var commonOpt = {
			width: 270,
			height: 25,
			filter: false
		};
		commonOpt.data = iobdData;
		commonOpt.selectVal = iobd;
		$("#iobd").combobox(commonOpt);
		commonOpt.data = iorData;
		commonOpt.selectVal = ior;
		$("#ior").combobox(commonOpt);
		commonOpt.data = iosData;
		commonOpt.selectVal = ios;
		$("#ios").combobox(commonOpt);
		commonOpt.data = iocData;
		commonOpt.selectVal = ioc;
		$("#ioc").combobox(commonOpt);
	},
	datepicker: function () {
		var testcallbackfun = function (start, end) {
			searchTimeEnd = end;
			searchTimeStart = start;
		};
		var emptyBtnCallbackfun = function () {
			searchTimeEnd = "";
			searchTimeStart = "";
		};
		var timeOptions = {
			callbackfun: testcallbackfun,
			showLeft: -150,
			emptyBtn: true,
			emptyBtnCallbackfun: emptyBtnCallbackfun,
			startTime: "",
			endTime: "",
			showTop: 2,
			isShowToday: true
		};
		$("#datepickerRange").datepickerRange(timeOptions);
	},
	liveSearch: function () {
		// 实时查询 标题模糊搜索
		$("#buttoneditSuperior").buttonedit({
			onClick: function (e) {
				WorkbenchContentEvent.contentEvent.search(1);
			},
			// onLiveSearch: function (e) {  减少性能浪费
			// 	WorkbenchContentEvent.contentEvent.search(1);
			// },
			onSuperior: function (e) {
				$('#processSearchTable').show();
				$('#processSearchTable').click(function (e1) {
					e1.stopPropagation();
					// 阻止事件冒泡
				});
			}
		});
	},
	loadNav: function () {

		var workbenchNav = getCookie('AWSWORKBENCHNAV');
		if (workbenchNav == 1 || screen.width <= 1024) {
			$("#openicon").show();
			$("#closeicon").hide();
			$("#left-toggle").click();
		}
		if (workbenchNav == 0 || typeof(workbenchNav)=="undefined") {
			$("#openicon").hide();
			$("#closeicon").show();
			$(".navTitleBox").show();
		}
	},
	loadGroup: function () {
		if (getCookie('AWSWORKBENCHGROUP') && getCookie('AWSWORKBENCHGROUP') != "") {
			$(".group-li").removeClass("active");
			workbenchGroupCookie = awsui.decode(getCookie('AWSWORKBENCHGROUP'));
			$("#" + workbenchGroupCookie.task).addClass("active");
		}
	},
	cookieWorkbenchNav: function (value) {
		pathname = location.pathname;
		myDomain = pathname.substring(0, pathname.lastIndexOf('/')) + '/';
		var largeExpDate = new Date();
		largeExpDate.setTime(largeExpDate.getTime() + (365 * 24 * 3600 * 1000));
		setCookie('AWSWORKBENCHNAV', value, largeExpDate, myDomain);
	},
	cookieWorkbenchGroup: function (value) {
		pathname = location.pathname;
		myDomain = pathname.substring(0, pathname.lastIndexOf('/')) + '/';
		var largeExpDate = new Date();
		largeExpDate.setTime(largeExpDate.getTime() + (365 * 24 * 3600 * 1000));
		setCookie('AWSWORKBENCHGROUP', awsui.encode(value), largeExpDate, myDomain);
	},
	timer: {
		startTimer: function () {
			try {
				if (window.intervalId) {//先清除再起
					clearInterval(intervalId);
				}
			} catch (e) {
			}
			var timeStr = $("#timer").val();
			var time = timeStr ? parseInt(timeStr) : 0;
			if (time != 0) {
				intervalId = setInterval("WorkbenchContentEvent.contentEvent.refreshTask()", time);
			}
		},
		clearTimer: function () {
			try {
				clearInterval(intervalId);
			} catch (e) {
			}
		}
	},
	userinput: function () {
		$("#userinput").userinput({
			superbox: $("#owner"),
			target: $("#owner"),
			listHeight: 120,
			multiple: true,
			listHeight: 120,
			source: "./w?sid=" + $("#sid").val() + "&cmd=com.actionsoft.apps.workbench_memberlist",
			appendTo: $("#owner"),
			callback:function (){
				if (window.isYijingWechat) {
					var querySelector = document.querySelectorAll('ww-open-data');
					try {
						if (self.frameElement && self.frameElement.tagName == "IFRAME") {
							top.window.WWOpenData.bindAll(querySelector);
						} else {
							window.WWOpenData.bindAll(querySelector);
						}
					} catch (e) {
						console.log("WWOpenData.bind不存在");
					}
				}
			}
		});
		$('#userinput_menu').css({'position': 'fixed'});
		if (window.isYijingWechat) {
			$("#userinput").on("input", function () {
				setTimeout(function () {
					var querySelector = document.querySelectorAll('ww-open-data');
					try {
						if (self.frameElement && self.frameElement.tagName == "IFRAME") {
							top.window.WWOpenData.bindAll(querySelector);
						} else {
							window.WWOpenData.bindAll(querySelector);
						}
					} catch (e) {
						console.log("WWOpenData.bind不存在");
					}
				}, 500);
			});
		}
	}
};
var WorkbenchUISetting = {
	setScrollPage: function () {
		var brow = $.browser;
		var userAgent = navigator.userAgent.toLowerCase();
		var isMozilla = /mozilla/.test(userAgent) && !/(compatible|webkit)/.test(userAgent);
		var obj = document.getElementById("listDiv");
		var width = $("#titleTb col:last").css("min-width");
		width = parseInt(width.substring(0, width.length - 2));
		var newWidth = width;
		var paddingRValue = 0;
		if (obj.scrollHeight > obj.clientHeight) {
			if (isMozilla || brow.isIE) {
				newWidth = width + 20;
				paddingRValue = obj.offsetWidth - obj.scrollWidth;
			} else {
				newWidth = width + obj.offsetWidth - obj.scrollWidth;
				paddingRValue = obj.offsetWidth - obj.scrollWidth;
			}
		}
		$("#titleTb col:last").css({
			"width": newWidth,
			"max-width": newWidth
		});
		$("#titleTb th:last").css("padding-right", paddingRValue);
	},
	setTableHeight: function () {
		var ContentH = $(window).height() - $("#titleTb").height() - $("#table-bottom").height();
		if (!window.moreStyle) {
			ContentH -= 50;
		}
		$("#listDiv").css("height", ContentH + "px");
		$("#dataForm").css("height", $(window).height() + "px");
	},
	//获取待办未读任务数目
	updateNoreadTaskCount: function (noReadTaskCount) {
		if (noReadTaskCount == -1) {
			return;
		}
		if (noReadTaskCount <= 0) {
			$("#nav [sysid='todo'] .operation", parent.document).hide();
			$("#nav [sysid='todo'] .operation-simple", parent.document).hide();
		} else {
			$("#nav [sysid='todo'] .operation", parent.document).html("" + noReadTaskCount);
			$("#nav [sysid='todo'] .operation", parent.document).show();
			$("#nav [sysid='todo'] .operation-simple", parent.document).html("" + noReadTaskCount);
			$("#nav [sysid='todo'] .operation-simple", parent.document).show();
		}
	},
	//获取未读通知数目
	updateNoreadNoticeCount: function (noReadNoticeCount) {
		if (noReadNoticeCount == -1) {
			return;
		}
		if (noReadNoticeCount <= 0) {
			$("#nav [sysid='unreadNotice'] .operation", parent.document).hide();
			$("#nav [sysid='unreadNotice'] .operation-simple", parent.document).hide();
		} else {
			$("#nav [sysid='unreadNotice'] .operation", parent.document).html("" + noReadNoticeCount);
			$("#nav [sysid='unreadNotice'] .operation", parent.document).show();
			$("#nav [sysid='unreadNotice'] .operation-simple", parent.document).html("" + noReadNoticeCount);
			$("#nav [sysid='unreadNotice'] .operation-simple", parent.document).show();
		}
	},
	//获取扩展菜单数目
	updateExtendMenusCount: function (updateExtendMenusCount) {
		for (var menuId in updateExtendMenusCount) {
			var count = updateExtendMenusCount[menuId];
			if (count == -1) {
				continue;
			}
			if (count == 0) {
				$("#nav [menuid='" + menuId + "'] .operation", parent.document).hide();
			} else {
				$("#nav [menuid='" + menuId + "'] .operation", parent.document).html("" + count);
				$("#nav [menuid='" + menuId + "'] .operation", parent.document).show();
			}
		}
	},
	//初始化工具条各个工具状态
	toolbar: function (boxName) {
		if (showMoreStyle && boxName == 'history') { // morestyle隐藏这2个按钮
			$("#group").hide();
		}else{
			$("#group").show();
		}
		$("#searchDiv").show();
		$("#searchOwner").show();
		$('#groupButton').show();
		$('#toolbar.awsui-toolbar').show();
		// 删除按钮默认隐藏；
		$('#batchButton').hide();
		$('#deleteButton').hide();
		//草稿Tab页面的删除按钮draft_deleteButton
		$('#draft_deleteButton').hide();
		$('#deleteDelegationButton').hide();
		$('#addDelegationButton').hide();
		$('#returnButton').hide();
		$(".group-li").hide();
		$("#refreshButton").show();
		$("#groupButton").show();
		$('.titleTip').html("");
		$('#dataFrame').css("margin-top", "0px");
		$('#toolbar.awsui-toolbar').css("border-bottom", "0px solid #d5d5d5");
		$('#taskReturnButton').hide();
		// 重置搜索框
		$("#buttoneditSuperior").val("");
		title = "";
		$("#searchReset").click();
		if (archivelist.length > 0) {// 是否显示SAD归档属性
			if (boxName == "history" || boxName == "track" || boxName == "notice") {
				$("#archives").closest("tr").show();
			} else {
				$("#archives").closest("tr").hide();
			}
		}
		if ($("#isAvailableIOBD").val() == 'false') {
			$(".iox_search.iobd").remove();
		}
		if ($("#isAvailableIOS").val() == 'false') {
			$(".iox_search.ios").remove();
		}
		if ($("#isAvailableIOR").val() == 'false') {
			$(".iox_search.ior").remove();
		}
		if ($("#isAvailableIOC").val() == 'false') {
			$(".iox_search.ioc").remove();
		}
		$('#processSettingBtnGroup').hide();
		$('#delegationBtnGroup').hide();
		$('#addDelegationButton').hide();
		$("#tagReadTimeAllNotification").hide();
		$("#tagDelegateQueryMode").hide();
		$("#tagLoadMore").hide();
		if (boxName == "todo") {
			// 待办显示批量处理、删除按钮
			$(".todo").show();
			if ($('#createProcessButton').attr("display") == "true") {
				$('#createProcessButton').show();
			}
		} else if (boxName == "unreadNotice" || boxName == "notice") {
			$(".todo").show();
			//$("#tagReadTimeAllNotification").show();
			$('#createProcessButton').hide();
		} else if (boxName == "history") {
			$(".history").show();
			$('#createProcessButton').hide();
		} else if (boxName == "track") {
			$(".track").show();
			$('#createProcessButton').hide();
			// 隐藏来自搜索
			$("#searchOwner").hide();
		} else if (boxName == "委托设置") {
			$('#delegationBtnGroup').show();
			$('#addDelegationButton').show();
			$('#groupButton').hide();
			$("#searchDiv").hide();
			$('#createProcessButton').hide();
		} else if (boxName == "processSet") {
			$('#groupButton').hide();
			$("#searchDiv").hide();
			$("#refreshButton").hide();
			$('#processSettingBtnGroup').show();
			$('#createProcessButton').hide();
		}else if (boxName == "startUp") {
			$("#toolbar").hide();

		}
	}
};
var WorklistContentEvent = {
	contentEvent: {
		returnTaskListPage: function () {
			$("#taskReturnButton").click();
		}
	}
};

function onAddressSelectedEvent(boItemName, val, jsonVal, valueUids) {
	if (boItemName == 'delegateuser') {
		WorkbenchDelegationEvent.getDelegateIdentity(valueUids);
	}
}
var WorkbenchContentEvent = {
	loadContentClick: function () {
		// 搜索框回车键
		$('#barTitle').bind('keyup', function (event) {
			if (event.keyCode == "13") {
				WorkbenchContentEvent.contentEvent.search(1);
			}
		});
		// 按钮-分组
		$('#groupButton').click(function () {
			$("#groupMenu").show();
		});
		// 搜索下拉按钮
		$('.searchMenu').click(function () {
			$("#processSearchTable").toggle();
		});
		// 模糊搜索 --标题搜索
		$("#searchTitle").click(function () {
			WorkbenchContentEvent.contentEvent.search(1);
		});
		// 模糊搜索 --确定
		$("#searchOk").click(function () {
			WorkbenchContentEvent.contentEvent.search(0);
		});
		// 模糊搜索 --重置
		$("#searchReset").click(function () {
			$(".close").click();
			$("#title").val("");
			$("#iobd").val("");
			$("#ios").val("");
			$("#ior").val("");
			$("#ioc").val("");
			$("#_awsui_combobox_display_value_iobd").val("");
			$("#_awsui_combobox_display_value_ior").val("");
			$("#_awsui_combobox_display_value_ios").val("");
			$("#_awsui_combobox_display_value_ioc").val("");
			if (archivelist.length > 0 && $("#archives").data("comboboxObj") != null) {
				$("#archives").setComboboxVal("");
			}
			title = "";
			iobd = "";
			ior = "";
			ios = "";
			ioc = "";
			extObj = null;
			searchTimeEnd = "";
			searchTimeStart = "";
			$("#navigationIntervalStart").html("");
			$("#navigationIntervalEnd").html("");
			$("#emptyButton").click();
			$(".custom-conditin input").val("");
		});
		// 分组菜单-不分组
		$("#noGroup").click(function () {
			var dataFrame = window.frames["dataFrame"];
			$(".group-li").removeClass("active");
			$(this).addClass("active");
			$("#deleteDelegationButton").hide();
			try {
				dataFrame.Pagination.taskPagination((dataFrame.pageNO - 1) * limit + 1);
			} catch (e) {
				dataFrame.contentWindow.Pagination.taskPagination((dataFrame.pageNO - 1) * limit + 1);
			}
			workbenchGroupCookie.todo.group = "noGroup";
			workbenchGroupCookie.unreadNotice.group = "noGroup";
			workbenchGroupCookie.notice.group = "noGroup";
			workbenchGroupCookie.history.group = "noGroup";
			workbenchGroupCookie.track.group = "noGroup";
			LoadContent.cookieWorkbenchGroup(workbenchGroupCookie);
		});
		// 分组菜单-按类型分组
		$("#typeGroup").click(function () {
			var dataFrame = window.frames["dataFrame"];
			$(".group-li").removeClass("active");
			$(this).addClass("active");
			$("#deleteDelegationButton").hide();
			try {
				dataFrame.Pagination.taskPagination((dataFrame.pageNO - 1) * limit + 1);
			} catch (e) {
				dataFrame.contentWindow.Pagination.taskPagination((dataFrame.pageNO - 1) * limit + 1);
			}
			workbenchGroupCookie.todo.group = "typeGroup";
			workbenchGroupCookie.unreadNotice.group = "typeGroup";
			workbenchGroupCookie.notice.group = "typeGroup";
			workbenchGroupCookie.history.group = "typeGroup";
			workbenchGroupCookie.track.group = "typeGroup";
			LoadContent.cookieWorkbenchGroup(workbenchGroupCookie);
		});
		// 分组菜单-按创建者分组
		$("#createUserGroup").click(function () {
			var dataFrame = window.frames["dataFrame"];
			$(".group-li").removeClass("active");
			$(this).addClass("active");
			$("#deleteDelegationButton").hide();
			try {
				dataFrame.Pagination.taskPagination((dataFrame.pageNO - 1) * limit + 1);
			} catch (e) {
				dataFrame.contentWindow.Pagination.taskPagination((dataFrame.pageNO - 1) * limit + 1);
			}
			workbenchGroupCookie.todo.group = "createUserGroup";
			workbenchGroupCookie.unreadNotice.group = "createUserGroup";
			workbenchGroupCookie.notice.group = "createUserGroup";
			workbenchGroupCookie.history.group = "createUserGroup";
			LoadContent.cookieWorkbenchGroup(workbenchGroupCookie);
		});
		// 分组菜单-创建人所在部门分组
		$("#createUserDeptGroup").click(function () {
			var dataFrame = window.frames["dataFrame"];
			$(".group-li").removeClass("active");
			$(this).addClass("active");
			$("#deleteDelegationButton").hide();
			try {
				dataFrame.Pagination.taskPagination((dataFrame.pageNO - 1) * limit + 1);
			} catch (e) {
				dataFrame.contentWindow.Pagination.taskPagination((dataFrame.pageNO - 1) * limit + 1);
			}
			workbenchGroupCookie.todo.group = "createUserDeptGroup";
			workbenchGroupCookie.unreadNotice.group = "createUserDeptGroup";
			workbenchGroupCookie.notice.group = "createUserDeptGroup";
			workbenchGroupCookie.history.group = "createUserDeptGroup";
			LoadContent.cookieWorkbenchGroup(workbenchGroupCookie);
		});
		// 分组菜单-按实例名分组
		$("#processInstNameGroup").click(function () {
			var dataFrame = window.frames["dataFrame"];
			$(".group-li").removeClass("active");
			$(this).addClass("active");
			$("#deleteDelegationButton").hide();
			try {
				dataFrame.Pagination.taskPagination((dataFrame.pageNO - 1) * limit + 1);
			} catch (e) {
				dataFrame.contentWindow.Pagination.taskPagination((dataFrame.pageNO - 1) * limit + 1);
			}
			workbenchGroupCookie.history.group = "processInstNameGroup";
			LoadContent.cookieWorkbenchGroup(workbenchGroupCookie);
		});
		// 分组菜单-按优先级分组
		$("#priorityGroup").click(function () {
			var dataFrame = window.frames["dataFrame"];
			$(".group-li").removeClass("active");
			$(this).addClass("active");
			$("#deleteDelegationButton").hide();
			try {
				dataFrame.Pagination.taskPagination((dataFrame.pageNO - 1) * limit + 1);
			} catch (e) {
				dataFrame.contentWindow.Pagination.taskPagination((dataFrame.pageNO - 1) * limit + 1);
			}
			workbenchGroupCookie.todo.group = "priorityGroup";
			workbenchGroupCookie.unreadNotice.group = "priorityGroup";
			workbenchGroupCookie.notice.group = "priorityGroup";
			workbenchGroupCookie.history.group = "priorityGroup";
			LoadContent.cookieWorkbenchGroup(workbenchGroupCookie);
		});
		// 分组菜单-按状态分组
		$("#stateGroup").click(function () {
			var dataFrame = window.frames["dataFrame"];
			$(".group-li").removeClass("active");
			$(this).addClass("active");
			$("#deleteDelegationButton").hide();
			try {
				dataFrame.Pagination.taskPagination((dataFrame.pageNO - 1) * limit + 1);
			} catch (e) {
				dataFrame.contentWindow.Pagination.taskPagination((dataFrame.pageNO - 1) * limit + 1);
			}
			workbenchGroupCookie.track.group = "stateGroup";
			LoadContent.cookieWorkbenchGroup(workbenchGroupCookie);
		});
		// 分组菜单-按业务域分组
		$("#iobdGroup").click(function () {
			var dataFrame = window.frames["dataFrame"];
			$(".group-li").removeClass("active");
			$(this).addClass("active");
			$("#deleteDelegationButton").hide();
			try {
				dataFrame.Pagination.taskPagination((dataFrame.pageNO - 1) * limit + 1);
			} catch (e) {
				dataFrame.contentWindow.Pagination.taskPagination((dataFrame.pageNO - 1) * limit + 1);
			}
			workbenchGroupCookie.todo.group = "iobdGroup";
			workbenchGroupCookie.unreadNotice.group = "iobdGroup";
			workbenchGroupCookie.notice.group = "iobdGroup";
			workbenchGroupCookie.history.group = "iobdGroup";
			workbenchGroupCookie.track.group = "iobdGroup";
			LoadContent.cookieWorkbenchGroup(workbenchGroupCookie);
		});
		// 分组菜单-按组织区域分组
		$("#iorGroup").click(function () {
			var dataFrame = window.frames["dataFrame"];
			$(".group-li").removeClass("active");
			$(this).addClass("active");
			$("#deleteDelegationButton").hide();
			try {
				dataFrame.Pagination.taskPagination((dataFrame.pageNO - 1) * limit + 1);
			} catch (e) {
				dataFrame.contentWindow.Pagination.taskPagination((dataFrame.pageNO - 1) * limit + 1);
			}
			workbenchGroupCookie.todo.group = "iorGroup";
			workbenchGroupCookie.unreadNotice.group = "iorGroup";
			workbenchGroupCookie.notice.group = "iorGroup";
			workbenchGroupCookie.history.group = "iorGroup";
			workbenchGroupCookie.track.group = "iorGroup";
			LoadContent.cookieWorkbenchGroup(workbenchGroupCookie);
		});
		// 分组菜单-按系统分组
		$("#iosGroup").click(function () {
			var dataFrame = window.frames["dataFrame"];
			$(".group-li").removeClass("active");
			$(this).addClass("active");
			$("#deleteDelegationButton").hide();
			try {
				dataFrame.Pagination.taskPagination((dataFrame.pageNO - 1) * limit + 1);
			} catch (e) {
				dataFrame.contentWindow.Pagination.taskPagination((dataFrame.pageNO - 1) * limit + 1);
			}
			workbenchGroupCookie.todo.group = "iosGroup";
			workbenchGroupCookie.unreadNotice.group = "iosGroup";
			workbenchGroupCookie.notice.group = "iosGroup";
			workbenchGroupCookie.history.group = "iosGroup";
			workbenchGroupCookie.track.group = "iosGroup";
			LoadContent.cookieWorkbenchGroup(workbenchGroupCookie);
		});
		// 分组菜单-按自定义分组
		$("#iocGroup").click(function () {
			var dataFrame = window.frames["dataFrame"];
			$(".group-li").removeClass("active");
			$(this).addClass("active");
			$("#deleteDelegationButton").hide();
			try {
				dataFrame.Pagination.taskPagination((dataFrame.pageNO - 1) * limit + 1);
			} catch (e) {
				dataFrame.contentWindow.Pagination.taskPagination((dataFrame.pageNO - 1) * limit + 1);
			}
			workbenchGroupCookie.todo.group = "iocGroup";
			workbenchGroupCookie.unreadNotice.group = "iocGroup";
			workbenchGroupCookie.notice.group = "iocGroup";
			workbenchGroupCookie.history.group = "iocGroup";
			workbenchGroupCookie.track.group = "iocGroup";
			LoadContent.cookieWorkbenchGroup(workbenchGroupCookie);
		});

		// 导航栏 -展开/收起
		$("#left-toggle").click(function () {
			var dataFrame = window.frames["dataFrame"];
			if ($("#left-toggle span")[0].className == "icon-big icon-toggle") {
				//收起
				$("#navDiv").css("width", "50px");
				$("#navDiv").css("background", "#4B5157");

				$(".navTitleBox").hide();
				$(".icon-nav").hide();
				$(".mainTitle").hide();
				$("#openicon").show();
				$("#closeicon").hide();
				$("#nav ul").addClass("ul-simple").removeClass("normal");
				$("#nav ul li").addClass("simple");
				$("#nav ul li i").addClass("simple_iconfont");
				$(".operation").addClass("operation-simple").removeClass("operation");
				$("#nav ul li").each(function () {
					$(this).attr("awsui-qtip", $(this).find(".navBox").html());
				});
				$(".icon-toggle").addClass("icon-toggle-low").removeClass("icon-toggle");
				LoadContent.cookieWorkbenchNav(1);
			} else {
				//展开
				$(".icon-toggle-low").addClass("icon-toggle").removeClass("icon-toggle-low");
				$("#openicon").hide();
				$("#closeicon").show();
				$("#nav ul").addClass("normal").removeClass("ul-simple");
				$("#nav ul li").removeClass("simple");
				$("#nav ul li i").removeClass("simple_iconfont");
				$(".operation-simple").addClass("operation").removeClass("operation-simple");
				$(".navTitleBox").show();
				$("#navDiv").css("width", "180px");
				$("#navDiv").css("background", "#ffffff");
				$(".mainTitle").show();
				$(".icon-nav").show();
				$("#nav ul li").each(function () {
					$(this).removeAttr("title");
					$(this).removeAttr("awsui-qtip");

				});
				LoadContent.cookieWorkbenchNav(0);
			}
			$(window).trigger("resize");
		});

		// 隐藏搜索框和分组菜单
		$(document).click(function (event) {
			if (event.target.id == "processSearchTable" || event.target.id == "popButton" || $("#processSearchTable").has(event.target).length > 0 || event.target.className.indexOf("datepicker") > -1 || event.target.className.indexOf("state-default") > -1 || $("#groupButton").has(event.target).length > 0 || event.target.id == "groupButton" || event.target.id == "groupMenu" || $("#userinput_menu").has(event.target).length > 0)
				return;
			// 隐藏div的方法
			$("#processSearchTable").css("display", "none");
			$("#groupMenu").css("display", "none");
		});
		// 导航li的click事件
		$("#nav ul li").click(function (event, obj, t) {
			//如果上次的导航是未读通知则检查打开的任务是否为未读的EAI任务，若是则将任务标为已读  ，并将tempEAITaskId临时值清空
			if ($("#boxName").val() == "unreadNotice" && tempEAITaskId != "" && aws52WebEnable) {
				WorkbenchContentEvent.contentEvent.tagReadEAITask();
			}
			tempEAITaskId = "";
			var li = $(this);
			if (obj) {
				li = obj;
			}
			var src = "";
			//待办、已办、未读通知、发起跟踪、通知查询、委托设置
			if (li.attr('cmd') != "") {
				var start = currentpage * limit + 1;
				// 获取cookie中下拉框选择项的值
				var cookieType = li.attr("boxName");
				$("#boxName").val(cookieType);
				if (workbenchGroupCookie[cookieType] != undefined) {
					var groupName = workbenchGroupCookie[cookieType].group;
					// 根据cookie中下拉框选择项的值更改下拉框选中状态
					$(".group-li").removeClass("active");
					$("#" + groupName).addClass("active");
				}
				var menuID = li.attr('menuid');
				// 获取相应的数据
				src = './w?sid=' + encodeURIComponent($('#sid').val()) + '&cmd=' + li.attr('cmd') + '&start=' + start + '&boxType=' + encodeURIComponent(li.attr('boxType')) + '&boxName=' + encodeURIComponent(li.attr('boxName')) + '&groupName=' + groupName + '&taskInstId=' + $("#taskInstId").val() + (menuID == null ? "" : ("&menuID=" + menuID));
			} else {//其他扩展面板
				src = li.attr('url');
			}
			src += "&queryMode=" + $("#delegateMode").val();
			src = encodeURI(src);
			var boxType = encodeURIComponent(li.attr('boxname'));
			var dataFrame = window.frames["dataFrame"];
			try {
				if (typeof (dataFrame.document) == "undefined") {
					dataFrame = dataFrame.contentWindow;
				}
			} catch (e) {
			}
			var dataFrameBoxType = dataFrame.$ ? dataFrame.$("#boxName").val() : "";//获取数据页面的箱子类型
			//if ($(dataFrame.document).find("#dataForm").is(":visible") && boxType == dataFrameBoxType) {//如果表单页面可见并且当前点击的和数据页面的箱子一致，则直接调用返回
			if ($(dataFrame.document).find("#dataForm").is(":visible") && $(this).is(".active")) {//如果表单页面可见并且当前点击的和数据页面的箱子一致，则直接调用返回,bywzw 只要点击的不是高亮的就不返回
				WorkbenchContentEvent.contentEvent.returnTaskListPage();
			} else {
				if ($(dataFrame.document).find("#dataForm").is(":visible")) {
					//WorkbenchContentEvent.contentEvent.returnTaskListPage();
				}
				if (li.attr('target') == "mainframe") {
					$.simpleAlert("", "loading");
					// 导航栏选项更新
					$('#dataFrame').attr('src', src);
					var iframe = document.getElementById("dataFrame");
					if (iframe.attachEvent) {
						iframe.attachEvent("onload", function () {
							$.simpleAlert("close");
						});
					} else {
						iframe.onload = function () {
							$.simpleAlert("close");
						};
					}
					li.addClass('active').siblings().removeClass('active');
					WorkbenchUISetting.toolbar(li.attr('boxName'));
				} else {
					window.open(src);
				}
			}
			//自定义查询条件设置
			$('#processSearchTable tr.custom-conditin').hide();
			if (boxType == "unreadNotice") {//未阅
				$('tr.custom-conditin.unreadNotice').show();
			} else if (boxType == "todo") {//待办
				$('tr.custom-conditin.todo').show();
			} else if (boxType == "notice") {//通知
				$('tr.custom-conditin.notice').show();
			} else if (boxType == "track") {//跟踪
				$('tr.custom-conditin.track').show();
			} else if (boxType == "history") {//已办
				$('tr.custom-conditin.history').show();
			}
			window.workbenchNpsInstance.npsRender(window.workbenchNpsInstance)
		});
	},
	contentEvent: {
		//清空键盘输入
		removeUserinput: function () {
			$("#userinput").val("");
		},
		//按钮-待办新建
		createProcessDialog: function () {
			var winWidth = 1000;
			var winHeight = 800;
			if (window.innerWidth) {
				winWidth = window.innerWidth;
				winHeight = window.innerHeight;
			} else if ((document.body) && (document.body.clientWidth)) {
				winWidth = document.documentElement.clientWidth;
				winHeight = document.documentElement.clientHeight;
			}
			var dlg = FrmDialog.open({
				title: 发起流程,
				width: winWidth * 0.6,
				height: winHeight * 0.8,
				id: "createFrameDlg",
				url: "./w",
				data: {
					sid: $("#sid").val(),
					cmd: "com.actionsoft.apps.workbench_pc_start_list_page"
				}
			});
		},
		// 按钮-刷新
		refreshTask: function () {
			var dataFrame = window.frames["dataFrame"];
			if (dataFrame && typeof (dataFrame.document) == "undefined") {
				dataFrame = dataFrame.contentWindow;
			}
			/*if (typeof (dataFrame)=="undefined"){
				dataFrame = window;
			}*/
			if (dataFrame == null) {
				dataFrame = parent.window.frames["dataFrame"];
				if (typeof (dataFrame.document) == "undefined") {
					dataFrame = dataFrame.contentWindow;
				}
				if (dataFrame == null) {
					return;
				} else {
					owner = parent.owner;
					title = parent.title;
					searchTimeStart = parent.searchTimeStart;
					searchTimeEnd = parent.searchTimeEnd;
					iobd = parent.iobd;
					ior = parent.ior;
					ios = parent.ios;
					ioc = parent.ioc;
					extObj = parent.extObj;
				}
			}
			if (dataFrame.WorkbenchDataEvent == null || dataFrame.WorkbenchDataEvent.searchData == null) {
				//新版发起流程里的草稿tab，删除数据之后的自动刷新功能
				dataFrame = dataFrame.$("#Start_Process_Page_1")[0].contentWindow;
				if(dataFrame.WorkbenchDataEvent==null){
					return;
				}
			}

			dataFrame.$("#tableData>tbody").html("");
			dataFrame.$("#noDataTip").remove();
			var pageNo = dataFrame.pageNO - 1;
			parent.currentpage = pageNo >= dataFrame.pageNumGlobal ? 0 : pageNo;
			dataFrame.MoreStyle.init();
			//如果是草稿tab页面的刷新
			if ($(dataFrame).attr("name")=="Start_Process_Page_1"){
				dataFrame.WorkbenchDataEvent.searchData("", "", "", "", pageNo * limit + 1, true, "", "", "", "", "", "","fromDraft");
			} else {
				dataFrame.WorkbenchDataEvent.searchData(owner, title, searchTimeStart, searchTimeEnd, pageNo * limit + 1, true, iobd, ior, ios, ioc, "", extObj);
			}
			//隐藏批量处理和删除按钮
			$("#batchGoup .button").hide();
			$("#deleteDelegationButton").hide();
			dataFrame.$(".check-group").prop("checked", false);
			dataFrame.$(".check-group").check("update");
		},
		// 按钮-删除
		deleteTask: function () {
			var dataFrame = window.frames["dataFrame"];
            if (typeof (dataFrame) != "undefined" && typeof (dataFrame.document) == "undefined") {
                dataFrame = dataFrame.contentWindow;
            }
			if (typeof (dataFrame)=="undefined"){
				dataFrame = window;
			}
			try {
				dataFrame.WorkbenchTaskEvent.deleteTask(dataFrame.frmMain);
			} catch (e) {
				dataFrame.contentWindow.WorkbenchTaskEvent.deleteTask(dataFrame.frmMain);
			}
		},
		//批量处理
		batchDealTask: function () {
			var dataFrame = window.frames["dataFrame"];
			try {
				dataFrame.WorkbenchTaskEvent.batchDealTask(dataFrame.frmMain);
			} catch (e) {
				dataFrame.contentWindow.WorkbenchTaskEvent.batchDealTask(dataFrame.frmMain);
			}
		},
		//删除委托设置记录
		removeDelegation: function () {
			try {
				window.frames["dataFrame"].WorkbenchDelegationEvent.removeDelegation();
			} catch (e) {
				window.frames["dataFrame"].contentWindow.WorkbenchDelegationEvent.removeDelegation();
			}
		},
		//保存流程设置
		saveProcessSetting: function (obj) {
			$(obj).attr("disabled", true);
			$(obj).addClass("disable");
			try {
				window.frames["dataFrame"].saveProcessSetting(function () {
					$(obj).attr("disabled", false);
					$(obj).removeClass("disable");
				});
			} catch (e) {
				window.frames["dataFrame"].contentWindow.saveProcessSetting(function () {
					$(obj).attr("disabled", false);
					$(obj).removeClass("disable");
				});
			}
		},
		returnMain: function () {
			$("#taskReturnButton").click();
		},
		tagReadEAITask: function () {
			awsui.ajax.request({
				type: "POST",
				url: "./jd",
				dataType: "json",
				alert: false,
				async: false,
				data: {
					cmd: "com.actionsoft.apps.workbench_task_eai_tagread",
					sid: $("#sid").val(),
					taskInstId: tempEAITaskId
				},
				success: function (data) {
				}
			});
		},
		deleteEAITask: function () {
			awsui.ajax.request({
				type: "POST",
				url: "./jd",
				dataType: "json",
				data: {
					cmd: "com.actionsoft.apps.workbench_task_eai_delete",
					sid: $("#sid").val(),
					taskInstId: tempEAITaskId
				},
				success: function (data) {
					// 刷新数据
					WorkbenchContentEvent.contentEvent.refreshTask();
				}
			});
		},
		//返回任务列表页面
		returnTaskListPage: function () {
			var win = window.frames["dataFrame"] == null ? parent : window;
			if (win.frames["dataFrame"] == null) {
				return;
			}
			win.$('#taskReturnButton').hide();
			win.$('#dataFrame').css("margin-top", "0px");

			var flag = false;
			try {
				flag = win.frames["dataFrame"].frames["formFrame"].contentWindow.AWSFormUtil.checkModifyState();
			} catch (e) {
				try {
					flag = win.frames["dataFrame"].frames["formFrame"].AWSFormUtil.checkModifyState();
				} catch (e) {
				}
			}


			//将未读通知的EAI任务标记已读，并将tempEAITaskId临时值清空
			if (win.$("#boxName").val() == "unreadNotice" && win.aws52WebEnable && win.tempEAITaskId != "") {
				win.WorkbenchContentEvent.contentEvent.tagReadEAITask();
			}
			win.tempEAITaskId = "";
			var messConfirm = function () {
				//启动定时刷新
				win.LoadContent.timer.startTimer();
				var ua = navigator.userAgent;
				if(ua.indexOf("DingTalk") != -1 && ua.indexOf("macOS")!=-1){
                    try {
                        if (typeof (win.frames["dataFrame"].contentWindow.WorkbenchTaskEvent) == "undefined") {
                            //判断是新版草稿Tab页面表单的返回按钮点击事件触发此方法
                            $("#dataFrame")[0].contentWindow.returnPage.returnStartupPage();
                        } else {
                            win.$('#toolbar.awsui-toolbar').show();
                            win.frames["dataFrame"].contentWindow.WorkbenchTaskEvent.returnTaskListPage();
                        }
                    } catch (e) {
                        if (typeof (parent.WorkbenchTaskEvent) != "undefined") {
                            try {
								parent.$('#toolbar.awsui-toolbar').show();
								document.getElementsByName("dataFrame")[0].contentWindow.WorkbenchTaskEvent.returnTaskListPage();
							} catch (e) {
								console.log(e);
							}
                        }
                    }
				}else{
					if (typeof (win.frames["dataFrame"].WorkbenchTaskEvent)=="undefined"){
						//判断是新版草稿Tab页面表单的返回按钮点击事件触发此方法
						//win.frames["dataFrame"].$("div[index=Start_Process_Page_1]").click();
						$("#dataFrame")[0].contentWindow.returnPage.returnStartupPage();
					} else{
						win.$('#toolbar.awsui-toolbar').show();
						win.frames["dataFrame"].WorkbenchTaskEvent.returnTaskListPage();
					}
				}

			};
			if (flag == false) {
				messConfirm();
			} else {
				var msg = 如果离开本页面所做的更改将会丢失;
				var messCancel = function () {
					try {
						var objweb = $("#dataFrame").contents().find("#formFrame").contents().find("#iwebpdftable");
						if (objweb.length > 0 && objweb.hasClass("hideWebPDF")) {
							objweb.removeClass("hideWebPDF").show();
						}
					} catch (e) {
					}
				};
				try {
					var objweb1 = $("#dataFrame").contents().find("#formFrame").contents().find("#iwebpdftable");
					if (objweb1.length > 0 && objweb1.is(":visible")) {
						objweb1.addClass("hideWebPDF").hide();
					}
				} catch (e) {
				}
				win.awsui.MessageBox.confirm("提示", msg, messConfirm, messCancel);
			}
		},
		//切换委托设置数据列表页面和修改、增加页面
		changeDelegationPage: function (flag, delegationId) {
			$("#dataFrame").contents().find(".select2-container.select2-container--open").removeClass("select2-container--open");
			var dataFrame = window.frames["dataFrame"];
			if(typeof(dataFrame.document) == "undefined"){
				dataFrame = dataFrame.contentWindow;
			}
			if (flag == "add") {
				if ($("#DelegationProcess").val() != "") {
					awsui.ajax.request({
						type: "POST",
						url: "./jd",
						async: false,
						dataType: "json",
						data: {
							cmd: "com.actionsoft.apps.workbench_delegation_startprocess",
							sid: $('#sid').val(),
							processDefId: $("#DelegationProcess").val()
						},
						success: function (data) {
							if (data.result == "ok") {
								dataFrame.WorkbenchDelegationEvent.getModifyDelegationPage(null, data.data.formMainURL);
							} else {
								WorkbenchContentEvent.contentEvent.changeDelegationPage('list');
							}
						}
					});
				} else {
					dataFrame.WorkbenchDelegationEvent.getModifyDelegationPage();
				}
				//停止定时刷新
				LoadContent.timer.clearTimer(intervalId);
				$('#addDelegationButton').hide();
				$('#deleteDelegationButton').hide();
				$('#refreshButton').hide();
				$('#returnButton').show();
				$('#titleTipFirst').html(添加委托设置);
				$('#toolbar.awsui-toolbar').css("border-bottom", "1px solid #d5d5d5");
			} else if (flag == "update") {
				//停止定时刷新
				LoadContent.timer.clearTimer(intervalId);
				dataFrame.WorkbenchDelegationEvent.getModifyDelegationPage(delegationId);
				$('#addDelegationButton').hide();
				$('#refreshButton').hide();
				$('#returnButton').show();
				$('#titleTipFirst').html(修改委托设置);
				$('#toolbar.awsui-toolbar').css("border-bottom", "1px solid #d5d5d5");
			} else {
				//启动定时刷新
				LoadContent.timer.startTimer();
				//修改工具栏工具切换
				$('#addDelegationButton').show();
				$('#delegationBtnGroup').show();
				$('#refreshButton').show();
				$('#returnButton').hide();
				$('#refreshButton').click();
				$('.titleTip').html("");
				$('#toolbar.awsui-toolbar').css("border-bottom", "0px solid #d5d5d5");
				//内容切换
				dataFrame.WorkbenchDelegationEvent.getDelegationListPage();
			}
		},
		search: function (searchFlag) {
			// searchFlag:0时指定条件的模糊查询；1时搜索框的标题的模糊查询;
			owner = $("#userinput").userinput("value");
			title = searchFlag == 0 ? $("#title").val() : $("#buttoneditSuperior").val();
			if ($("#isAvailableIOBD").val() == 'true') {
				iobd = $("#iobd").val();
			}
			if ($("#isAvailableIOR").val() == 'true') {
				ior = $("#ior").val();
			}
			if ($("#isAvailableIOS").val() == 'true') {
				ios = $("#ios").val();
			}
			if ($("#isAvailableIOC").val() == 'true') {
				ioc = $("#ioc").val();
			}
			$("#processSearchTable").css("display", "none");
			try {
				if ($("#boxType", window.frames["dataFrame"].document).val() == 10)
					return;
			} catch (e) {
				if ($("#boxType", window.frames["dataFrame"].contentWindow.document).val() == 10)
					return;
			}
			var dataFrame = window.frames["dataFrame"];
			if(typeof(dataFrame.document) == 'undefined'){
				dataFrame = dataFrame.contentWindow;
			}
			dataFrame.start = 1;
			dataFrame.MoreStyle.init();
			dataFrame.$("#tableData>tbody").html("");
			var boxType = $('.normal li.active').attr("boxname");
			var customCondition = "[";
			$(".custom-conditin." + boxType).each(function () {
				var filedName = $(this).attr("filedname");
				var val = $("#" + boxType + "_" + filedName).val();
				if (val != '' && val != null) {
					var datas = $(this).attr("datas");
					customCondition += datas.substring(0, datas.length - 1) + ",\"value\":\"" + val + "\"},";
				}
			});
			if (customCondition.length > 1) {
				customCondition = customCondition.substring(0, customCondition.length - 1);
			}
			customCondition += "]";
			extObj = {
				archives: $("#archives").val()
			};
			dataFrame.WorkbenchDataEvent.searchData(owner, title, searchTimeStart, searchTimeEnd, 1, true, iobd, ior, ios, ioc, customCondition, extObj);
		},
		tagReadTimeAllNotification: function () {
			awsui.ajax.request({
				type: "POST",
				url: "./jd",
				async: false,
				dataType: "json",
				data: {
					cmd: "com.actionsoft.apps.workbench_tagreadtimeallnotification",
					sid: $('#sid').val()
				},
				ok: function (data) {
					var result = data.data.result;
					if (result) {
						if (result.State == "success") {
							$.simpleAlert("操作成功");
							WorkbenchContentEvent.contentEvent.refreshTask();
						} else if (result.State == "writing") {
							var total = result.Total;
							var NowNum = result.NowNum;
							$.simpleAlert("已经处理" + NowNum + "条，共计" + total + "条");
							WorkbenchContentEvent.contentEvent.refreshTask();
						} else if (result.State == "") {
							$.simpleAlert("开始处理");
							setTimeout(function () {
								WorkbenchContentEvent.contentEvent.refreshTask();
							}, 1000);
						} else if (result.Total == 0) {
							$.simpleAlert("暂无数据");
							$("#tagReadTimeAllNotification").hide();
						}
					}
				},
				err: function (e) {
				}
			});
		}
	}
};
var WorkbenchTaskEvent = {
	returnTaskListPage: function () {
		$("#dataForm").hide();
		$("#formFrame").attr('src', "../commons/wait.htm");
		$("#dataList").show();
		parent.$("#batchButton").hide();//返回时将批量办理按钮隐藏
		//数据列表总左至右滑动显示效果
		$("#dataList").css("width", $("#contentDiv").width() + "px");
		$("#dataList").css("right", "-" + $("#contentDiv").width() + "px");
		$("#dataList").css("top", '0px');
		$("#dataList").animate({
			right: "0px"
		}, 100, function () {
			setTimeout(function () {
				WorkbenchContentEvent.contentEvent.refreshTask();
			}, 100);
			try {
				var mainFrm = top.$("#main-frm").get(0).contentWindow;
				mainFrm.$("#todo").trigger("click");
			} catch (e) {
			}
		});
		$("#listDiv").animate({
			scrollTop: scrollTop
		}, 1000);
	},
	// 选中或者取消选中一条任务
	checkTask: function () {
		$(".task .awsui-checkbox").on("ifChecked", function () {
			var isBatchComplete = true;
			var isRemove = true;
			var checkLength = 0;
			var length = $(".task .awsui-checkbox").length - 1;
			var checks = $(".task .awsui-checkbox:checked").length;
			if (length == -1)
				return;
			var checkall = $(".check-group");
			checkall.prop("checked", true);
			checkall.check("update");
			var thatGid = $(this).parent().parent().parent().attr("gid");
			var groupcheck = $("tr[id=" + $.escapeSelector(thatGid) + "] .awsui-checkbox");
			groupcheck.prop("checked", true);
			groupcheck.check("update");
			var eaiBatchLength = 0;
			$(".task .awsui-checkbox").each(function (i, v) {
				// 判断标题check是否勾选
				if (!$(v).prop("checked")) {
					checkall.prop("checked", false);
					checkall.check("update");
					var gid = $(this).parent().parent().parent().attr("gid");
					if (gid == thatGid) {
						groupcheck.prop("checked", false);
						groupcheck.check("update");
					}
				} else {
					if ($(v).attr("isbatchcomplete") == "false" || !$(v).parent().parent().parent().hasClass("tdata row-controlstate-active"))
						isBatchComplete = false;
					if ($(v).attr("isremove") == "false")
						isRemove = false;
					if($(v).attr("eai") != "false"){
						eaiBatchLength++;
					}
				}
				if (i == length) {
					if (isBatchComplete && checks > 1) {
						if(eaiBatchLength == 0 || eaiBatchLength == checks){
							$('#batchButton', parent.document).show();
						}else{
							$('#batchButton', parent.document).hide();
						}
					} else {
						$('#batchButton', parent.document).hide();
					}
					if (isRemove) {
						//草稿Tab页面的删除按钮draft_deleteButton
						$('#draft_deleteButton').show();
						$('#deleteButton', parent.document).show();
					} else {
						//草稿Tab页面的删除按钮draft_deleteButton
						$('#draft_deleteButton').hide();
						$('#deleteButton', parent.document).hide();
					}
				}
			});
		});
		$(".task .awsui-checkbox").on("ifUnchecked", function () {
			var isBatchComplete = true;
			var isRemove = true;
			var checkLength = 0;
			var checks = $(".task .awsui-checkbox:checked").length;
			var length = $(".task .awsui-checkbox").length - 1;
			if (length == -1)
				return;
			$(".check-group").prop("checked", false);
			$(".check-group").check("update");
			var thatGid = $(this).parent().parent().parent().attr("gid");
			var groupcheck = $("tr[id=" + $.escapeSelector(thatGid) + "] .awsui-checkbox");
			groupcheck.prop("checked", false);
			groupcheck.check("update");
			var eaiBatchLength = 0;
			$(".task .awsui-checkbox").each(function (i, v) {
				// 判断标题check是否勾选
				if ($(v).prop("checked")) {
					checkLength++;
					if ($(v).attr("isbatchcomplete") == "false" || !$(v).parent().parent().parent().hasClass("tdata row-controlstate-active"))
						isBatchComplete = false;
					if ($(v).attr("isremove") == "false")
						isRemove = false;
					if($(v).attr("eai") != "false"){
						eaiBatchLength++;
					}
				}
				if (i == length && checkLength > 0) {
					if (isBatchComplete && checks > 1) {
						if(eaiBatchLength == 0 || eaiBatchLength == checkLength){
							$('#batchButton', parent.document).show();
						}else{
							$('#batchButton', parent.document).hide();
						}
					} else {
						$('#batchButton', parent.document).hide();
					}
					if (isRemove) {
						//草稿Tab页面的删除按钮draft_deleteButton
						$('#draft_deleteButton').show();
						$('#deleteButton', parent.document).show();
					} else {
						//草稿Tab页面的删除按钮draft_deleteButton
						$('#draft_deleteButton').hide();
						$('#deleteButton', parent.document).hide();
					}
				} else if (i == length && checkLength == 0) {
					$('#batchButton', parent.document).hide();
					$('#deleteButton', parent.document).hide();
					//草稿Tab页面的删除按钮draft_deleteButton
					$('#draft_deleteButton').hide();
				}
			});
		});
	},
	// 全选或者不全选
	checkAllTask: function () {
		$(".check-group").on("ifChecked", function () {
			$(".task .awsui-checkbox").check("option", "checked", true);
			$(".taskGroup .awsui-checkbox").check("option", "checked", true);
		});
		$(".taskGroup .awsui-checkbox").on("ifChecked", function () {//分组选择
			$("tr[gid=" + $(this).parent().parent().parent().attr("id") + "] .awsui-checkbox").check("option", "checked", true);
		});
		$(".check-group").on("ifUnchecked", function () {
			$(".task .awsui-checkbox").check("option", "checked", false);
			$(".taskGroup .awsui-checkbox").check("option", "checked", false);
		});
		$(".taskGroup .awsui-checkbox").on("ifUnchecked", function () {//分组选择
			$("tr[gid=" + $(this).parent().parent().parent().attr("id") + "] .awsui-checkbox").check("option", "checked", false);
		});
	},
	// 获取选中check数据
	getCheckTaskList: function () {
		var x = "";
		$(".task .awsui-checkbox").each(function (i, v) {
			if (v.checked) {
				var eai = $(v).attr("eai");
				x = (x + " " + (eai == "false" || eai == null || eai == "" ? v.value : eai));
			}
		});
		if (x != '') {
			var arr = x.split(' ');
			arr.shift();
			// 去除第一个空格
			x = arr.join(' ');
		}
		return x;
	},
	// 删除选中的任务
	deleteTask: function (form) {
		var selectList = WorkbenchTaskEvent.getCheckTaskList();
		if (selectList == '') {
			$.simpleAlert(deleteWarning, "info");
			return false;
		} else {
			var options = {
				title: tips,
				content: deleteSure,
				onConfirm: function () {
					$.simpleAlert("", "loading");
					awsui.ajax.request({
						type: "POST",
						url: "./jd",
						dataType: "json",
						data: {
							cmd: "com.actionsoft.apps.workbench_task_remove",
							sid: frmMain.sid.value,
							ids: selectList,
							owner: parent.owner,
							title: parent.title,
							begin: parent.searchTimeStart,
							end: parent.searchTimeEnd
						},
						success: function (data) {
							$.simpleAlert("close");
							// 更新待办未读任务
							WorkbenchUISetting.updateNoreadTaskCount(data.data.noread, data.data.extendsMenuCounts);
							WorkbenchUISetting.updateNoreadNoticeCount(data.data.noreadNotice);
							WorkbenchUISetting.updateExtendMenusCount(data.data.extendsMenuCounts);
							pageNumGlobal = Math.ceil(data.data.total / limit);
							if (awsui.ajax.ok(data) || (data.result === 'warning' && data.data.refresh === true)) {
								$('#deleteButton', parent.document).hide();
								$('#draft_deleteButton').hide();
								// 刷新数据

								if (typeof (parent.WorkbenchContentEvent)=="undefined") {
									parent.parent.WorkbenchContentEvent.contentEvent.refreshTask();
								}else{
									parent.WorkbenchContentEvent.contentEvent.refreshTask();
								}

							}
						}
					});
				},
				onCancel: function () {
				}
			};
			$.confirm(options);
		}
	},
	batchDealTask: function (form) {
		var selectList = WorkbenchTaskEvent.getCheckTaskList();
		var target = "todo";
		if (selectList == '') {
			$.simpleAlert(batchWarning, "info");
			return false;
		}
		parent.tempEAITaskId = "";
		scrollTop = $("#listDiv").scrollTop();
		try {
			parent.LoadContent.timer.clearTimer(parent.intervalId);
		} catch (e) {
		}
		$("#dataForm").height($(window).height() - 4);
		var url = "./w?sid=" + $("#sid").val() + "&cmd=com.actionsoft.apps.workbench_batchTaskPage" + "&taskIds=" + selectList;
		if (target || !parent.$("#openTarget").val() || parent.$("#openTarget").val() == 'mainframe') {
			//表单页面高度、左右边距设置
			//切换
			$('#toolbar.awsui-toolbar', parent.document).hide();
			$("#dataForm").css("right", $("#contentDiv").width() + "px");
			WorkbenchTaskEvent.openTask.switchPage();
			$("#dataForm").animate({
				right: "0px"
			}, 500);
			$("#formFrame").attr('src', url);
		} else if (parent.$("#openTarget").val() == 'window') {
			var newwin = taskInstId;
			var trackWin = window.open(url, newwin);
			setTimeout(function () {
				WorkbenchContentEvent.contentEvent.refreshTask();
			}, 200);
		} else {
			$.simpleAlert(请检查工作台全局属性打开方式参数设置, "info");
		}
	},
	//打开任务表单
	openTask: {
		//显示EAI表单页面
		showEAITaskPage: function (taskId, url,target) {
			parent.tempEAITaskId = taskId;
			scrollTop = $("#listDiv").scrollTop();
			parent.LoadContent.timer.clearTimer(parent.intervalId);
			if ((typeof(target) != 'undefined' && target =='mainframe')||(!parent.$("#openTarget").val() || parent.$("#openTarget").val() == 'mainframe')) {
				$('#taskReturnButton', parent.document).show();
				//表单页面高度、左右边距设置
				//切换
				$('#toolbar.awsui-toolbar', parent.document).hide();
				$("#dataForm").css("right", $("#contentDiv").width() + "px");
				WorkbenchTaskEvent.openTask.switchPage();
				$("#dataForm").animate({
					right: "0px"
				}, 500);
				$("#formFrame").attr('src', url);
			} else if ((typeof(target) != 'undefined' && target =='window') ||(parent.$("#openTarget").val() == 'window')) {
				var newwin = taskId.replace(/-/g, "");
				var trackWin = window.open(url, newwin);
			} else {
				$.simpleAlert(请检查工作台全局属性打开方式参数设置, "info");
			}
			setTimeout(function(){
				WorkbenchContentEvent.contentEvent.refreshTask();
			},400);//解决点击后，打开的页面无法回调此平台的方法
		},
		//显示普通任务表单页面
		showTaskPage: function (processInstId, taskInstId, openState, boxType, target) {
			var openTask = function (processInstId, taskInstId, openState, boxType, target) {
				parent.tempEAITaskId = "";
				scrollTop = $("#listDiv").scrollTop();
				try {
					parent.LoadContent.timer.clearTimer(parent.intervalId);
				} catch (e) {
					try {
						LoadContent.timer.clearTimer(intervalId);
					} catch (e) {
						console.log(e)
					}
				}
				var trackWin;
				var openWin = function () {
					var newwin = taskInstId.replace(/-/g, "");//IE8下，减号有问题
					if ($.browser.isIE8) {
						var param = 'width=' + (screen.availWidth - 15) + ',height=' + (screen.availHeight - 60) + ',location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=yes';
						trackWin = window.open(url, newwin, param);
					} else {
						trackWin = window.open(url, newwin);
					}
				};
				var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_FORM_MAIN_PAGE_OPEN" + "&processInstId=" + processInstId + "&taskInstId=" + taskInstId + "&openState=" + openState;
				if (target == "_blank") {
					openWin();
				} else {
					if (target || !parent.$("#openTarget").val() || parent.$("#openTarget").val() == 'mainframe') {
						if(boxType=="draft"){
							//草稿打开的任务
							//表单页面高度、左右边距设置
							//切换
							$('#toolbar.awsui-toolbar', parent.document).hide();
							parent.$("#dataForm").css("right", $("#contentDiv").width() + "px");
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
						}else{
							//表单页面高度、左右边距设置
							//切换
							$('#toolbar.awsui-toolbar', parent.document).hide();
							$("#dataForm").css("right", $("#contentDiv").width() + "px");
							WorkbenchTaskEvent.openTask.switchPage();
							$("#dataForm").animate({
								right: "0px"
							}, 500);
							$("#formFrame").attr('src', url);
						}

					} else if (parent.$("#openTarget").val() == 'window') {
						openWin();
					} else {
						$.simpleAlert(请检查工作台全局属性打开方式参数设置, "info");
					}
				}
			};
			if (taskInstId.length > 0) {
				openTask(processInstId, taskInstId, openState, boxType, target);
			} else {
				awsui.ajax.request({
					type: "POST",
					url: "./jd",
					dataType: "json",
					data: {
						cmd: "CLIENT_BPM_WORKLIST_TASK_GET_TASKINSTID",
						sid: $("#sid").val(),
						processInstId: processInstId,
						extendParam: "{}"
					},
					ok: function (rs) {
						taskInstId = rs.data.taskInstId;
						if (taskInstId != "") {
							openTask(processInstId, rs.data.taskInstId, openState, boxType, target);
						} else {
							$.simpleAlert("任务实例不存在");
						}
					}
				});
			}
		},
		//切换页面
		switchPage: function () {
			var ContentH = $(window).height();
			$("#dataForm").css("height", ContentH + "px");
			$("#dataForm").css("width", $("#contentDiv").width() + "px");
			$("#dataForm").css("top", '0px');
			$("#dataList").hide();
			$("#dataForm").show();
		},
		getTaskInstId: function (processInstId, boxType, taskOpenType) {
			awsui.ajax.request({
				type: 'POST',
				url: './jd',
				data: {
					processInstId: processInstId,
					cmd: 'CLIENT_BPM_WORKLIST_FIND_TASKINSTID_BY_PROCESSINSTID',
					sid: $("#sid").val()
				},
				ok: function (r) {
					var taskInstId = r.data.taskInstId;
					if (taskInstId != '') {
						WorkbenchTaskEvent.openTask.showTaskPage(processInstId, taskInstId, '2', boxType, taskOpenType);
					} else {
						$.simpleAlert("无可查看任务表单!", 'info', 1000);
					}
				},
				err: function () {
				}
			});
		}
	},
	// 已办任务/发出任务--跟踪
	openTrack: function (processInstId, trackOpenStyle) {
		var isSupportCanvas = !!document.createElement('canvas').getContext;
		var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_FORM_TRACK_OPEN" + "&processInstId=" + processInstId + "&supportCanvas=" + isSupportCanvas;
		if (trackOpenStyle == 'inner') {// 窗口内切换页面e
			$('#taskReturnButton', parent.document).show();
			scrollTop = $("#listDiv").scrollTop();
			try {
				parent.LoadContent.timer.clearTimer(parent.intervalId);
			} catch (e) {
				try {
					LoadContent.timer.clearTimer();
				} catch (e) {
					console.log(e)
				}
			}
			//表单页面高度、左右边距设置
			//切换
			$('#toolbar.awsui-toolbar', parent.document).hide();
			$("#dataForm").css("right", $("#contentDiv").width() + "px");
			WorkbenchTaskEvent.openTask.switchPage();
			$("#dataForm").animate({
				right: "0px"
			}, 500);
			$("#formFrame").attr('src', url);
		} else {
			var windowName = processInstId.replace(/\-/g, "");
			var param = 'left=0,top=0,width=' + (screen.availWidth - 15) + ',height=' + (screen.availHeight - 60) + ',location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=no';
			if (trackOpenStyle == 'newwindow') {// 新窗口打开
				window.open(url, windowName, param);
			} else if (trackOpenStyle == 'newTab') {
				if ($.browser.isIE8) {
					win = window.open(url, windowName, param);
				} else {
					win = window.open(url, windowName);
				}
			}
		}
		//取消冒泡
		var e = arguments.callee.caller.arguments[0] || event;
		if (e && e.stopPropagation) {
			e.stopPropagation();
		} else if (window.event) {
			window.event.cancelBubble = true;
		}
	},
	openEAITrack: function (taskId, url) {
		$('#taskReturnButton', parent.document).show();
		scrollTop = $("#listDiv").scrollTop();
		parent.LoadContent.timer.clearTimer(parent.intervalId);
		//表单页面高度、左右边距设置
		//切换
		$('#toolbar.awsui-toolbar', parent.document).hide();
		$("#dataForm").css("right", $("#contentDiv").width() + "px");
		WorkbenchTaskEvent.openTask.switchPage();
		$("#dataForm").animate({
			right: "0px"
		}, 500);
		$("#formFrame").attr('src', url);
		//取消冒泡
		var e = arguments.callee.caller.arguments[0] || event;
		if (e && e.stopPropagation) {
			e.stopPropagation();
		} else if (window.event) {
			window.event.cancelBubble = true;
		}
	},
	// 已办任务--收回
	openRevoke: function (taskInstId, taskTitle) {
		$("#undoTaskId").val(taskInstId);
		$("#undoTaskTitle").val(taskTitle);
		$("#undoTask").dialog({
			title: 收回,
			model: true,
			onClose: function () {
				$("#undoReason").val('');
			}
		});
		// $.simpleAlert("你选中了已办任务收回", "info");
		//取消冒泡
		var e = arguments.callee.caller.arguments[0] || event;
		if (e && e.stopPropagation) {
			e.stopPropagation();
		} else if (window.event) {
			window.event.cancelBubble = true;
		}
	},
	cancelRevoke: function () {
		$('#undoTask').dialog('close');
		$("#undoReason").val('');
	},
	okRevoke: function () {
		var time = 2000;
		var undoReason = $("#undoReason").val();
		var taskInstId = $("#undoTaskId").val();
		if (undoReason == "") {
			$.simpleAlert(收回原因不允许为空, "info", time);
			return;
		}
		disableAll();
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "json",
			alert: false,
			data: {
				cmd: "com.actionsoft.apps.workbench_task_undotask",
				sid: $("#sid").val(),
				taskInstId: taskInstId,
				undoReason: undoReason
			},
			success: function (data) {
				enableAll();
				if (awsui.ajax.ok(data)) {
					$('#undoTask').dialog('close');
					$("#undoReason").val('');
					// 刷新数据
					if (parent.WorkbenchContentEvent != null) {
						parent.WorkbenchContentEvent.contentEvent.refreshTask();
					} else if ($grid != null) {
						//dw刷新
						$grid.awsGrid("refreshDataAndView");
					}
				} else {
					$.simpleAlert(data.data.desc, "info");
				}
			}
		});
	},
	//流程催办， type包含sms(短信)、email（邮件）两种方式
	remind: function (processInstId, type) {
		var options = {
			title: tips,
			content: 确认要催办当前的办理者吗,
			onConfirm: function () {
				awsui.ajax.request({
					type: "POST",
					url: "./jd",
					dataType: "json",
					data: {
						cmd: "com.actionsoft.apps.workbench_process_reminders",
						sid: frmMain.sid.value,
						processInstId: processInstId,
						type: type
					},
					ok: function (data) {
					},
					err: function (r) {
					}
				});
			},
			onCancel: function () {
			}
		};
		$.confirm(options);
		//取消冒泡
		var e = arguments.callee.caller.arguments[0] || event;
		if (e && e.stopPropagation) {
			e.stopPropagation();
		} else if (window.event) {
			window.event.cancelBubble = true;
		}
	},
	// 发出任务--撤销
	openRevocation: function (processInstId, processTitle) {
		$("#revocationProcessInstId").val(processInstId);
		$("#revocationProcessTitle").val(processTitle);
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "json",
			data: {
				cmd: "CLIENT_BPM_TASK_CHECK_OPERATION",
				sid: $("#sid").val(),
				processInstId: processInstId,
				taskInstId: "",
				op: "REVOCATION"
			},
			ok: function (r) {
				$("#revocationProcess").dialog({
					title: 撤销,
					model: true,
					onClose: function () {
						$("#revocationReason").val('');
					}
				});
			}
		});
		//取消冒泡
		var e = arguments.callee.caller.arguments[0] || event;
		if (e && e.stopPropagation) {
			e.stopPropagation();
		} else if (window.event) {
			window.event.cancelBubble = true;
		}
	},
	//撤销操作的返回
	cancelRevocation: function () {
		$('#revocationProcess').dialog('close');
		$("#revocationReason").val('');
	},
	//撤销操作的确定
	okRevocation: function () {
		var time = 2000;
		var revocationReason = $("#revocationReason").val();
		var processInstId = $("#revocationProcessInstId").val();
		if (revocationReason.trim().length < 1) {
			$.simpleAlert(撤销原因不允许为空, "info", 1000, {
				model: true
			});
			return false;
		}
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "json",
			data: {
				cmd: "com.actionsoft.apps.workbench_process_revocation",
				sid: $("#sid").val(),
				processInstId: processInstId,
				revocationReason: revocationReason
			},
			success: function (data) {
				if (awsui.ajax.ok(data)) {
					$('#revocationProcess').dialog('close');
					$("#revocationReason").val('');
					// 刷新数据
					if (parent.WorkbenchContentEvent != null) {
						parent.WorkbenchContentEvent.contentEvent.refreshTask();
					} else if ($grid != null) {
						//dw刷新
						$grid.awsGrid("refreshDataAndView");
					}
				}
			}
		});
	},
	readTask: function (processInstId, taskInstId, openState) {
		WorkbenchDataEvent.readTask(processInstId, taskInstId);
		if (openState == 9 || openState == 2) {
			parent.WorkbenchContentEvent.contentEvent.refreshTask()
		}
	}
};
var updateApplicationId = undefined;
var WorkbenchDelegationEvent = {
	getDelegateIdentity: function (valueUids) {
		awsui.ajax.request({
			url: './jd',
			type: 'POST',
			dataType: 'json',
			alert: false,
			data: {
				sid: $("#sid").val(),
				cmd: 'com.actionsoft.apps.workbench_get_delegaterole',
				valueUids: JSON.stringify(valueUids)
			},
			success: function (r) {
				var data = r.data.chinaPath;
				$("#delegateuserIdentity").val(r.data.ids);
				$("#delegateuserIdentity_Readonly").html(data);
				$("#delegateuserIdentity_Readonly").attr('title', data);
				if (window.isYijingWechat) {
					setTimeout(function () {
						var querySelector = document.querySelectorAll('ww-open-data');
						try {
							if (self.frameElement && self.frameElement.tagName == "IFRAME") {
								top.window.WWOpenData.bindAll(querySelector);
							} else {
								window.WWOpenData.bindAll(querySelector);
							}
						} catch (e) {
							console.log("WWOpenData.bind不存在");
						}
					}, 100)
				}
			}
		});
	},formatState: function (state) { // select2的前缀实现方法
		if (window.isYijingWechat) {
			setTimeout(function(){
				var querySelector = document.querySelectorAll('ww-open-data');
				try {
					if (self.frameElement && self.frameElement.tagName == "IFRAME") {
						top.window.WWOpenData.bindAll(querySelector);
					} else {
						window.WWOpenData.bindAll(querySelector);
					}
				} catch (e) {
					console.log("WWOpenData.bind不存在");
				}
			},500);
			return $("<span title='" +$('<span/>').text(state.text).html()+ "'>"+state.text+"</span>");
		}else {
			return $("<span title='" + state.text + "'>" + state.text + "</span>");
		}
	},
	templateSelection(state, opt) {
		if (window.isYijingWechat) {
			setTimeout(function(){
				var querySelector = document.querySelectorAll('ww-open-data');
				try {
					if (self.frameElement && self.frameElement.tagName == "IFRAME") {
						top.window.WWOpenData.bindAll(querySelector);
					} else {
						window.WWOpenData.bindAll(querySelector);
					}
				} catch (e) {
					console.log("WWOpenData.bind不存在");
				}
			},500);
			return $("<span title='" +$('<span/>').text(state.text).html()+ "'>" + state.text + "</span>");
		}else{
			return state.text;
		}

	},
	getApplicationIdentity: function () {
		awsui.ajax.request({
			url: './jd',
			type: 'POST',
			dataType: 'json',
			alert: false,
			data: {
				sid: $("#sid").val(),
				uid: $("#applicantuser").val(),
				cmd: 'com.actionsoft.apps.workbench_get_applicationrole'
			},
			success: function (r) {
				var data = r.data;
				var opt = {
					width: $("#applicantuser").width() + 10,
					templateResult: WorkbenchDelegationEvent.formatState,
					templateSelection: WorkbenchDelegationEvent.templateSelection,
					data: r.data.roleArr,
					disabled: false
				};
				if (updateApplicationId) {
					$("#applicantuserIdentity").next().remove();
					var flag = false;
					var roleArr = data.roleArr;
					for (var i = 0; i < roleArr.length; i++) {
						if (roleArr[i]['id'] == updateApplicationId) {
							flag = true;
							break;
						}
					}
					if (flag) {
						$("#applicantuserIdentity").select2(opt);
						$("#applicantuserIdentity").on("change", function (e) {
							$("#select2-applicantuserIdentity-container").attr("title",$("#applicantuserIdentity option:selected")[0].innerText);
						});
						$("#applicantuserIdentity").val(updateApplicationId).trigger("change");

					} else {
						$("#applicantuserIdentity").hide();
						$("#applicantTr").append("<input class='awsui-textbox' type='text' id='applicantmsg' disabled value='身份无效' style='width: " + ($("#applicantuser").width() + 10) + "px'>");
					}
					updateApplicationId = undefined;
				} else {
					$("#applicantuserIdentity").select2(opt);
					$("#applicantuserIdentity").on("change", function (e) {
						$("#select2-applicantuserIdentity-container").attr("title",$("#applicantuserIdentity option:selected")[0].innerText);
					});
					$("#applicantuserIdentity").val("||").trigger("change");
				}
				if(window.isYijingWechat) {
					var querySelector = document.querySelectorAll('ww-open-data');
					try {
						if (self.frameElement && self.frameElement.tagName == "IFRAME") {
							top.window.WWOpenData.bindAll(querySelector);
						} else {
							window.WWOpenData.bindAll(querySelector);
						}
					} catch (e) {
						console.log("WWOpenData.bind不存在");
					}
				}
			}
		});
	},
	//显示委托设置修改页面/增加页面
	getModifyDelegationPage: function (delegationId, delegationProcessUrl) {
		parent.$('#deleteDelegationButton').hide();
		$("#delegateuserIdentity").val("");
		$("#delegateuserIdentity_Readonly").val("");
		scrollTop = $("#listDiv").scrollTop();
		if (delegationId != null || delegationId != undefined) {
			$("#type").val("update");
			$("#delegationId").val(delegationId);
			awsui.ajax.request({
				type: "POST",
				url: "./jd",
				dataType: "json",
				data: {
					cmd: "com.actionsoft.apps.workbench_delegation_modifypage",
					sid: $("#sid").val(),
					delegationId: delegationId
				},
				success: function (data) {
					WorkbenchDelegationEvent.updateDelegationLoad(data);
				}
			});
		} else {
			$("#type").val("add");
			WorkbenchDelegationEvent.clearDalegationpage();
			$("#delegationId").val("");
		}
		//数据列表总左至右滑动显示效果
		var ContentH = $(window).height() - 40;
		var showPage = null;
		if (delegationProcessUrl) {
			$("#delegationProcessPage").show();
			showPage = $("#delegationProcessPage");
			$("#delegationProcessFrame").attr("src", delegationProcessUrl);
		} else {
			$("#delegationModifyPage").show();
			showPage = $("#delegationModifyPage");
		}
		showPage.css("height", ContentH + "px");
		//showPage.css("width", $("#contentDiv").width() + "px");
		showPage.css("width", "100%");
		showPage.css("right", $("#contentDiv").width() + "px");
		showPage.css("top", '0px');
		$("#delegationList").hide();
		WorkbenchDataEvent.clearDelegationRangeData();
		showPage.animate({
			right: "0px"
		}, 500, "swing", function () {
			var filterClass = "";
			/*if (isHighSecurity) {
				filterClass = "com.actionsoft.apps.workbench.util.FilterSecurityLevel";
			}*/
			$("#delegateuser").address({
				separator: " ",
				inDialog: true,
				isAdvMode: true,
				filter: {
					addressSetting: {
						choiceType: "single",
						filterClass: filterClass,
						isDisplayMap: false // 是否显示兼职
					},
					sourceField: "USERNAMEALIAS",
					targetField: "delegateuser"
				},
				clearCallback: function () {
					var val = $('#delegateuser').val();
					if (val == '') {
						$("#delegateuserIdentity").val('');
						$("#delegateuserIdentity_Readonly").html('');
					}
				}
			});
			$("#delegatedept").address({
				separator: " ",
				inDialog: true,
				isAdvMode: true,
				filter: {
					placeholder: "",
					addressType: "dept",
					isLiveSearch: true,
					addressSetting: {
						delimiter: " ",
						choiceType: "multiple",
						leafType: "dept"
					},
					range: "all",
					isFullDeptPath: false,
					deptSourceField: "DEPTID",
					deptTargetField: "delegatedept"
				}
			});
			//初始化身份列表
			WorkbenchDelegationEvent.getApplicationIdentity();
			$("#awsui-address-delegateuser").css("width", $("#applicantuser").width() + 2);
			$("#delegateuserIdentity_Readonly").css("width", $("#applicantuser").width());
		});
		if (window.isYijingWechat) {
			var querySelector = document.querySelectorAll('ww-open-data');
			try {
				if (self.frameElement && self.frameElement.tagName == "IFRAME") {
					top.window.WWOpenData.bindAll(querySelector);
				} else {
					window.WWOpenData.bindAll(querySelector);
				}
			} catch (e) {
				console.log("WWOpenData.bind不存在");
			}
		}
	},
	//从修改或者增加页面跳至委托设置数据展示页面
	getDelegationListPage: function () {
		//数据列表总左至右滑动显示效果
		if ($("#applicantmsg").length > 0) {
			$("#applicantmsg").remove();
		}
		$("#delegationModifyPage").hide();
		$("#delegationProcessPage").hide();
		$("#delegationProcessFrame").attr("src", "");
		$("#delegateuser_required").html('<input id="delegateuser" class="txt" type="text"  value="" name="delegateuser">');
		$("#delegationList").show();
		$("#delegationList").css("width", $("#contentDiv").width() + "px");
		$("#delegationList").css("right", "-" + $("#contentDiv").width() + "px");
		$("#delegationList").css("top", '0px');
		$("#delegationList").animate({
			right: "0px"
		}, 500);
		$("#listDiv").animate({
			scrollTop: scrollTop
		}, 1000);
	},
	//重置委托设置页面
	clearDalegationpage: function () {
		var myDate = WorkbenchDataEvent.util.getCurrent("yyyy-MM-dd");
		$("#beginTime").val(myDate);
		$("#endTime").val("");
		$("#delegatedept").removeAttr("disabled");
		$("#delegatedept").removeAttr("readonly");
		$("#delegateuser").val("");
		$("#delegatedept").val("").trigger("change");
		$("#deptRangeTr").hide();
		$("#reason").val("");
		$("#beginTime").attr("disabled", false);
		$("#reason").attr("disabled", false);
		$("#rdo3").attr("disabled", false);
		$("#rdo2").attr("disabled", false);
		$("#rdo1").attr("disabled", false);
		$("#rdo4").attr("disabled", false);
	},
	//委托设置修改页面的信息加载
	updateDelegationLoad: function (data, name) {
		data = data[0];
		if ($("#type").val() == "update") {
			$("#beginTime").val(data.beginTime.split("|")[0]);
			$("#endTime").val(data.endTime.split("|")[0]);
			$("#delegateuser").val(data.delegateUser);
			$("#reason").val($('<span/>').html(data.delegateReason).text());
			$("#processRangeTr").hide();
			$('#processRangeTr').css('visibility', 'hidden');
			if (data.scopeType == "0") {
				$("#rdo2").check("check");
				$("#deptRangeTr").hide();
				$("#processRangeTr").hide();
				$('#processRangeTr').css('visibility', 'hidden');
				// $("#roleRangeTr").hide();
			} else if (data.scopeType == "2") {
				$("#processRangeTr").hide();
				$('#processRangeTr').css('visibility', 'hidden');
				// $("#roleRangeTr").hide();
				$("#rdo3").check("check");
				$("#deptRangeTr").show();
				var temp = data.scope, depts = "";
				for (var i = 0, size_i = temp.length; i < size_i; i++) {
					if (i > 0) {
						depts += " ";
					}
					depts += temp[i].value;
				}
				if ($("#awsui-address-delegatedept").length > 0) {
					$("#awsui-address-delegatedept").after($("#delegatedept"));
					$("#awsui-address-delegatedept").remove();
					$("#delegatedept").show();
				}

				function addressReadonly(id) {
					$("#delegatedept").attr("readonly", "readonly");
					$("#delegatedept").attr("disabled", "disabled");
					$("#" + id).address({
						separator: " ",
						inDialog: true,
						isAdvMode: true,
						filter: {
							readonly: true,
							placeholder: "",
							addressType: "dept",
							isLiveSearch: true,
							addressSetting: {
								delimiter: " ",
								choiceType: "multiple",
								leafType: "dept"
							},
							range: "all",
							isFullDeptPath: false,
							deptSourceField: "DEPTID",
							deptTargetField: "delegatedept"
						}
					});
				}

				addressReadonly("delegatedept");
				$("#delegatedept").val(depts).trigger("change");
				;
			} else if (data.scopeType == "3") {
				$("#deptRangeTr").hide();
				// $("#roleRangeTr").hide();
				$("#rdo4").check("check");
				$("#processRangeTr").show();
				$('#processRangeTr').css('visibility', 'visible');
				$("#usersuper").children("div:first").html("");
				$("#addButton").hide();
				$(".awsui-superinput").css("border", "0px solid #ccc");
				$(".awsui-superinput").css("min-height", "30px");
				$(".awsui-superinput").css("max-height", "600px");
				var temp = data.scope;
				for (v in temp) {
					WorkbenchDataEvent.addDelegationRange(temp[v].value, temp[v].name);
				}
			} else if (data.scopeType == "4") {
				$("#deptRangeTr").hide();
				$("#processRangeTr").hide();
				$('#processRangeTr').css('visibility', 'hidden');
				// $("#rdo5").check("check");
				// $("#roleRangeTr").show();
				var temp = data.scope, roles = "", roleIds = "";
				for (var i = 0, size_i = temp.length; i < size_i; i++) {
					roles += temp[i].name + ",";
					roleIds += temp[i].value + ",";
				}
				if (roles.length > 0) {
					roles = roles.substring(0, roles.length - 1);
					roleIds = roleIds.substring(0, roleIds.length - 1);
				}
				$("#delegaterole").val(roles);
				$("#delegaterole").attr("title", roles);
				$("#delegateroleId").val(roleIds);
			} else {
				$("#deptRangeTr").hide();
				// $("#roleRangeTr").hide();
				$("#rdo1").check("check");
				$("#processRangeTr").show();
				$('#processRangeTr').css('visibility', 'visible');
				$("#usersuper").children("div:first").html("");
				$("#addButton").hide();
				$(".awsui-superinput").css("border", "0px solid #ccc");
				$(".awsui-superinput").css("min-height", "30px");
				$(".awsui-superinput").css("max-height", "600px");
				var temp = data.scope;
				for (v in temp) {
					WorkbenchDataEvent.addDelegationRange(temp[v].value, temp[v].name);
				}
			}
			$("#beginTime").attr("disabled", true);
			$("#reason").attr("disabled", true);
			$("#rdo3").attr("disabled", true);
			$("#rdo2").attr("disabled", true);
			$("#rdo1").attr("disabled", true);
			$("#rdo4").attr("disabled", true);
			// $("#rdo5").attr("disabled", true);
			var delegateuserIdentityText = data.delegateuserIdentityText;
			if (delegateuserIdentityText) {
				var applicantCompanyId = data.applicantCompanyId;
				var applicantDeptId = data.applicantDeptId;
				var applicantRoleId = data.applicantRoleId;
				var delegateCompanyId = data.delegateCompanyId;
				var delegateDeptId = data.delegateDeptId;
				var delegateRoleId = data.delegateRoleId;
				// if (applicationCompanyId != '' && applicationDeptId != '') {
				updateApplicationId = applicantCompanyId + "|" + applicantDeptId + "|" + applicantRoleId;
				// }
				var delegateUids = delegateCompanyId + "|" + delegateDeptId + "|" + delegateRoleId;
				$("#delegateuserIdentity").val(delegateUids);
				$("#delegateuserIdentity_Readonly").html(delegateuserIdentityText)
				if (window.isYijingWechat) {
					var querySelector = document.querySelectorAll('ww-open-data');
					try {
						if (self.frameElement && self.frameElement.tagName == "IFRAME") {
							top.window.WWOpenData.bindAll(querySelector);
						} else {
							window.WWOpenData.bindAll(querySelector);
						}
					} catch (e) {
						console.log("WWOpenData.bind不存在");
					}
				}
			}
		}
	},
	// 选中或者取消选中一条任务
	checkDelegation: function () {
		$(".task .awsui-checkbox").on("ifChecked", function () {
			var flag = false;
			var length = $(".task .awsui-checkbox").length - 1;
			if (length == -1)
				return;
			$(".check-group").prop("checked", true);
			$(".check-group").check("update");
			$(".task .awsui-checkbox").each(function (i, v) {
				// 判断标题check是否勾选
				if (!$(v).prop("checked")) {
					$(".check-group").prop("checked", false);
					$(".check-group").check("update");
				} else {
					flag = true;
				}
				if (i == length) {
					if (flag) {
						$('#deleteDelegationButton', parent.document).show();
					} else {
						$('#deleteDelegationButton', parent.document).hide();
					}
				}
			});
		});
		$(".task .awsui-checkbox").on("ifUnchecked", function () {
			var flag = false;
			var length = $(".task .awsui-checkbox").length - 1;
			if (length == -1)
				return;
			$(".check-group").prop("checked", false);
			$(".check-group").check("update");
			$(".task .awsui-checkbox").each(function (i, v) {
				// 判断标题check是否勾选
				if ($(v).prop("checked")) {
					flag = true;
				}
				if (i == length) {
					if (flag) {
						$('#deleteDelegationButton', parent.document).show();
					} else {
						$('#deleteDelegationButton', parent.document).hide();
					}
				}
			});
		});
	},
	// 全选或者不全选
	checkAllDelegation: function () {
		$(".check-group").on("ifChecked", function () {
			$(".task .awsui-checkbox").check("option", "checked", true);
		});
		$(".check-group").on("ifUnchecked", function () {
			$(".task .awsui-checkbox").check("option", "checked", false);
		});
	},
	addPurview: function () {
		$.simpleAlert(你选中了增加一条委托记录, "info");
	},
	removePurview: function () {
		$.simpleAlert(你选中了删除一条委托记录, "info");
	},
	emptyPurview: function () {
		$.simpleAlert(你选中了清空委托记录, "info");
	},
	removeDelegation: function () {
		var selectList = WorkbenchTaskEvent.getCheckTaskList();
		if (selectList == '') {
			$.simpleAlert(deleteWarning, "info");
			return false;
		} else {
			var options = {
				title: tips,
				content: deleteSure,
				onConfirm: function () {
					awsui.ajax.request({
						type: "POST",
						url: "./jd",
						dataType: "json",
						data: {
							cmd: "com.actionsoft.apps.workbench_delegation_remove",
							sid: $("#sid").val(),
							ids: selectList
						},
						success: function (data) {
							// 刷新数据
							parent.WorkbenchContentEvent.contentEvent.refreshTask();
						}
					});
				},
				onCancel: function () {
				}
			};
			$.confirm(options);
		}
	},
	//校验委托记录填写
	inputCheck: function () {
		var time = 2000;
		var begin = $("#beginTime").val();
		var end = $("#endTime").val();
		var reason = $("#reason").val();
		var checkesValue = $('input:radio:checked').val();
		var delegateuser = $("#delegateuser").val();
		if (delegateuser.indexOf("|") > -1) {
			delegateuser = delegateuser.split("|")[0];
		}
		var delegatedept = $("#delegatedept").val();
		var beginTimeArray = begin.split("-");
		var endTimeArray = end.split("-");
		var beginDate = new Date(beginTimeArray[0], beginTimeArray[1] - parseInt(1), beginTimeArray[2]);
		var endDate = new Date(endTimeArray[0], endTimeArray[1] - parseInt(1), endTimeArray[2]);
		if (delegateuser == "") {
			$.simpleAlert(代理人不允许为空, "info", time);
			return false;
		}
		if ($("#deptRangeTr").is(":hidden") == false && delegatedept.length == 0) {
			$.simpleAlert(发起部门不允许为空, "info", time);
			return false;
		}
		if ($("#processRangeTr").is(":hidden") == false && context.length == 0) {
			$.simpleAlert(流程不允许为空, "info", time);
			return false;
		}
		if (begin == "") {
			$.simpleAlert(生效时间不允许为空, "info", time);
			return false;
		}
		if (end == "") {
			$.simpleAlert(失效时间不允许为空, "info", time);
			return false;
		}
		if (beginDate > endDate) {
			$.simpleAlert(失效时间不能小于生效时间, "info", time);
			return false;
		}
		if (reason == "") {
			$.simpleAlert(委托说明不允许为空, "info", time);
			return false;
		}
		if (!validateLengthAndSpace(委托说明, $("#reason").val(), 510, true, false)) {
			return false;
		}
		return true;
	},
	//修改委托设置记录
	updateDelegation: function () {
		$("#saveDelegation").addClass("disable");
		if (!WorkbenchDelegationEvent.inputCheck())
			return false;
		var delegateuser = $("#delegateuser").val();
		if (delegateuser.indexOf("|") > -1) {
			delegateuser = delegateuser.split("|")[0];
		}
		delegateuser = delegateuser.replace(/<(.*?)>/g, "");
		var end = $("#endTime").val();
		var delegationId = $("#delegationId").val();
		var applicantuserIdentity = $("#applicantuserIdentity").val();//委托人身份
		var delegateuserIdentity = $("#delegateuserIdentity").val()//代理人身份
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "json",
			data: {
				cmd: "com.actionsoft.apps.workbench_delegation_update",
				sid: $("#sid").val(),
				delegationId: delegationId,
				userIds: delegateuser,
				end: end,
				applicantuserIdentity: applicantuserIdentity,
				delegateuserIdentity: delegateuserIdentity
			},
			success: function (data) {
				$("#saveDelegation").removeClass("disable");
				if (data.result != 'error') {
					parent.WorkbenchContentEvent.contentEvent.changeDelegationPage('list');
				}
			}
		});
	},
	//保存新增委托记录
	saveDelegation: function () {
		if ($("#saveDelegation").hasClass("disable")) {
			return;
		}
		if (!WorkbenchDelegationEvent.inputCheck())
			return false;
		if ($("#type").val() == "update") {
			WorkbenchDelegationEvent.updateDelegation();
		} else {
			$("#saveDelegation").addClass("disable");
			var scopetype = 0;
			var scopeList = [];
			var delegateuser = $("#delegateuser").val();
			if (delegateuser.indexOf("|") > -1) {
				delegateuser = delegateuser.split("|")[0];
			}
			var delegatedept = $("#delegatedept").val();
			// var delegaterole = $("#delegateroleId").val();
			delegateuser = delegateuser.replace(/<(.*?)>/g, "");
			delegatedept = delegatedept.replace(/<(.*?)>/g, "");
			// delegaterole = delegaterole.replace(/<(.*?)>/g, "");
			var applicantuser = $("#applicantuser").val();
			var begin = $("#beginTime").val();
			var end = $("#endTime").val();
			var reason = $("#reason").val();
			var checkesValue = $('input:radio:checked').val();
			var applicantuserIdentity = $("#applicantuserIdentity").val();//委托人身份
			var delegateuserIdentity = $("#delegateuserIdentity").val()//代理人身份
			if (checkesValue == "purview") {
				scopetype = 1;
				scopeList = context;
			} else if (checkesValue == "deptview") {
				scopetype = 2;
				var depts = delegatedept.split(" ");
				var arr = [];
				for (var i = 0, size_i = depts.length; i < size_i; i++) {
					var dept = depts[i];
					arr.push({value: dept});
				}
				scopeList = arr;
			} else if (checkesValue == "taskview") {
				scopetype = 3;
				scopeList = context;
			}
			// else if (checkesValue == "roleview") {
			// 	// scopetype = 4;
			// 	// // var roles = delegaterole.split(",");
			// 	// var arr = [];
			// 	// for (var i = 0, size_i = roles.length; i < size_i; i++) {
			// 	// 	var role = roles[i];
			// 	// 	arr.push({value: role});
			// 	// }
			// 	scopeList = arr;
			// }
			awsui.ajax.request({
				type: "POST",
				url: "./jd",
				dataType: "json",
				data: {
					cmd: "com.actionsoft.apps.workbench_delegation_save",
					sid: $("#sid").val(),
					applicantuser: applicantuser,
					delegateuser: delegateuser,
					delegatedept: delegatedept,
					scopetype: scopetype,
					scopeList: awsui.encode(scopeList),
					begin: begin,
					end: end,
					reason: reason,
					applicantuserIdentity: applicantuserIdentity,
					delegateuserIdentity: delegateuserIdentity
				},
				success: function (data) {
					$("#saveDelegation").removeClass("disable");
					if (data.result != 'error') {
						currentpage = 0;
						parent.WorkbenchContentEvent.contentEvent.changeDelegationPage('list');
						context = [];
					}
				}
			});
		}
	}
};
