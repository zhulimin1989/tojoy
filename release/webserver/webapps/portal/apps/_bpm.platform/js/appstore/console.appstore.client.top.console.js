var isCheckUpdate;
var sid;
//是否支持aws访问应用商店的服务
var isAppstoreSupport = false;
$(function () {
	sid = $("input[name='sid']").val();
	//检查配置是否支持访问应用商店的服务CONSOLE_APPSTORE_SERVICE
	//如果配置支持访问应用商店，则进行相关的初始化操作initAppStore();
	checkAWSService();
	//点击图标搜索App
	$("#appstoreKeyword").buttonedit({
		onClick: function (e) {
			queryAppByKeyword();
		}
	});
	//点击图标搜索解决方案包
	$("#packageKeyword").buttonedit({
		onClick: function (e) {
			loadPackages();
		}
	});
	//回车搜索
	$("#packageKeyword").keydown(function (event) {
		//回车
		if (event.keyCode == 13) {
			//搜索应用
			loadPackages();
		}
	});
});

//检查访问应用商店的服务是否支持（true）
function checkAWSService() {
	var urlstr = "./w?sid=" + sid + "&cmd=CONSOLE_APPSTORE_SERVICE&random=" + encodeURI(Math.random());
	$.ajax({
		type: "GET",
		url: urlstr,
		success: function (remsg) {
			//转义json对象
			remsg = awsui.decode(remsg);
			if (remsg.result == "ok") {
				if (remsg.data.service) {
					$("#appStoreBtLink").show();
					// $("#appStoreBtLink").html(访问 + remsg.data.storeName);
					$("#wizard-dig").attr("title", 欢迎访问 + remsg.data.storeName);
					//初始化appstore相关的操作
					initAppStore();
					isAppstoreSupport = true;
				} else {
					$("#appStoreBtLink").hide();
				}
			}
		}
	});
}

//全局变量，循环扫描的引用句柄
var scantimeid;
//全局变量，是否从cookie中获得了用户名密码
var isCookieUser = false;
//是否需要情况cookie
var isClearCookie = false;
//全局变量，判断ajax循环扫描是否已经启动
var isThreadBegin = false;
//全局变量，用户名
var globaluid;
//全局变量，密码
var globalpwd;
//是否已经打开对话框
var isAppstoreOpen = false;
//appstore公共url
var appStore_commonUrl = "";
//当前页
var appStore_currentPage = 1;
//每页多少条
var appStore_pageSize = 8;
//总记录数
var appStore_totalCount = 0;
//升级页数
var update_currentPage = 1;
//appstore的sessionid
var appStore_sessionId = "";
//appstore的host url
var appstore_hosturl = "";
//第一步是否通过
var isfirststepok = false;
//用于计数stepcount;
var stepcount = 0;
//是否是实施商
var isSolution = "no";
//外部调用时的类型
var outerCallType = "";
//外部调用时的数据,可能是appid或者app信息json串
var outerCallData;
//解决方案包列表
var spList;
//appstore弹窗的配置
var options = {
	width: 800,
	animate: true,
	height: 500,
	finishLabel: 关闭,
	items: [
		//{title:"登录",des:"使用您的AWS应用商店账户浏览和安装应用"},
		{title: 选项与条款, des: 确认您的身份信息和选项同意如下条款后点击下一步},
		{title: 浏览 + "/" + 安装, des: ""}
	],
	onNext: function (options) {
		//计数加1
		stepcount++;
		if (options.currentStep == 0) {
			//隐藏上一页，下一页
			$(".appstore_pagebar").hide();
			//alert($("#storeConditions").prop("checked"));
			if (!$("#storeConditions").prop("checked")) {
				$.simpleAlert(同意许可条款后才能查看浏览应用信息, "info", 2000);
				return false;
			} else {
				if ($("input[type=radio][name=radio]:checked").val() == "app") {
					$("#appContent").show();
					$("#packageContent").hide();
					//提示
					//加载应用分类信息
					loadAppTypes();
					return initAppStorePageData(false);
				} else {
					$("#appContent").hide();
					$("#packageContent").show();
					loadPackages();
				}
			}
		} else if (options.currentStep == 1) {
			return true;
		}
		return true;
	},
	onPrev: function (options) {
		//计数减1
		stepcount--;
		//隐藏上一页，下一页
		$(".appstore_pagebar").hide();
		return true;
	},
	onFinish: function (options) {
		$("#wizard-dig").dialog("close");
		return false;
	}
};

//显示应用窗口
function showAppstoreWindow(_isCheckUpdate, isAMC) {
	var appStoreUrl = "./w?sid="+sid+"&cmd=CONSOLE_ADMIN_AMC_APPLICATION_MANAGEMENT&currentPath=appInstall&showAppShop=true";
	var contentobj = window.parent.content;
	contentobj.loadSrc('obj_bd6f66c8f895451fb2413acc2d8ee210', appStoreUrl, "bmportal");
	contentobj.setSelectedStyle('obj_bd6f66c8f895451fb2413acc2d8ee210');
	// if (_isCheckUpdate == undefined) {//增加是否是检查更新的场景
	// 	_isCheckUpdate = false;
	// }
	// isCheckUpdate = _isCheckUpdate;
	// if (isAMC == undefined) {
	// 	isAMC = false;
	// }
	// $.simpleAlert("正在打开应用商店", "loading");
	// $.ajax({
	// 	type: "post",
	// 	url: "./jd?sid=" + sid + "&cmd=CONSOLE_APPSTORE_LOGIN_AUTO",
	// 	success: function (rsmsg) {
	// 		$.simpleAlert("close");
	// 		if (rsmsg.result == "error") {
	// 			var m = rsmsg.msg;
	// 			if (rsmsg.data && rsmsg.data.desc) {
	// 				m += "\n" + rsmsg.data.desc;
	// 			}
	// 			if (rsmsg.data.dataMsg && rsmsg.data.dataMsg.msg) {
	// 				m = rsmsg.data.dataMsg.msg;
	// 			}
	// 			$.simpleAlert(m, rsmsg.result);
	// 			return;
	// 		}
	// 		if (awsui.ajax.ok(rsmsg) && rsmsg.data) {
	// 			var msg = rsmsg.data.dataMsg;
	// 			//处理状态
	// 			var result = msg.result;
	// 			if (result == "ok") {
	// 				//用户状态
	// 				var userstate = msg.data.userstate;
	// 				//用户登录成功
	// 				if (userstate == "exists") {
	// 					globaluid = rsmsg.data.uid;
	// 					globalpwd = $.md5(rsmsg.data.pwd);
	// 					//清空，以便下次输入
	// 					$("#appstorepwd").val("");
	// 					var user = msg.data.user;
	// 					//公司名称
	// 					$("#appstoreCompany").html(user.companyName);
	// 					//用户姓名
	// 					$("#appstoreUser").html(user.username);
	// 					//账户有效期
	// 					$("#appstoreServiceEnd").html(user.serviceEndDate);
	// 					//许可条款
	// 					var permissionClause = msg.data.permissionClause.replace(/\r\n/g, "<br/>");
	// 					//许可条款
	// 					$("#appSotreClause").html(permissionClause);
	// 					//appstore的session id
	// 					appStore_sessionId = msg.data.jsessionid;
	// 					//是否实施商
	// 					isSolution = user.isSolution;
	// 					//appstore的host url
	// 					appstore_hosturl = msg.data.storehosturl;
	// 					isJump = true;
	// 					isfirststepok = true;
	// 					//如果有外部调用，则使用sessionid继续外部调用的操作
	// 					if (!isBlank(outerCallType) && outerCallType == "detail") {
	// 						var url = appstore_hosturl + "/apps?jsessionid=" + appStore_sessionId + "#type=detail?appId=" + outerCallData;
	// 						//hul适配易鲸云页面，修改打开方式为侧边栏
	// 						//window.open(url, '_blank');
	// 						$.AWSOpen(url, '_blank');
	// 						//操作后清除掉
	// 						outerCallType = "";
	// 						return;
	// 					}
	// 					//用户名或密码错误
	// 				} else {
	// 					$.simpleAlert(访问失败请稍后重试, "warning", 2000);
	// 					isJump = false;
	// 				}
	// 				//警告信息
	// 			} else if (result == "warning") {
	// 				isJump = false;
	// 				//错误信息
	// 			} else {
	// 				var msg = msg.msg;
	// 				$.simpleAlert(msg, "error", 2000);
	// 				isJump = false;
	// 			}
	// 		} else {
	// 			//提示aws服务器
	// 			showAWSErrorMsg(msg);
	// 		}
	// 		if (!isAppstoreOpen) {
	// 			var appemail = rsmsg.data.uid;
	// 			var apppsw = rsmsg.data.pwd;
	// 			//如果已经保存了用户名和密码
	// 			if (!isBlank(appemail) && !isBlank(apppsw)) {
	// 				//将全局变量是否从cookie中获得user标记为true
	// 				isCookieUser = true;
	// 				//是否清空cookie为false
	// 				isClearCookie = false;
	// 				//email
	// 				$("#appstoreemail").val(appemail);
	// 				//password
	// 				$("#appstorepwd").val(apppsw);
	// 			}
	// 		} else {
	// 			//如果是在最后一步，则显示初始化数据
	// 			if (stepcount >= 1) {
	// 				if (isAMC || outerCallType == "checkUpgrade") {
	// 					$("#radio1").check("option", "checked", true);
	// 					$("#radio2").check("disable");
	// 					$("#appContent").show();
	// 					$("#packageContent").hide();
	// 				} else {
	// 					$("#radio2").check("enable");
	// 				}
	// 				//初始化页面数据,推荐应用
	// 				$("#appsMsgContext").empty();
	// 				initAppStorePageData(true);
	// 			} else {
	// 				if (isAMC || outerCallType == "checkUpgrade") {
	// 					$("#radio1").check("option", "checked", true);
	// 					$("#radio2").check("disable");
	// 				} else {
	// 					$("#radio2").check("enable");
	// 				}
	// 			}
	// 			options.currentStep = stepcount;
	// 		}
	// 		$("#awsui-wizard").wizard(options);
	// 		isAppstoreOpen = true;
	// 	}
	// });
}

//初始化页面数据,推荐应用
function initAppStorePageData(isansy) {
	var isjump = false;
	//推荐按钮添加选择样式
	$("#recommend").addClass("appstore-apptype-item-active");
	//隐藏过滤排序
	hideOrShowSortAndSelectPannel("hide");
	$("#appstoreKeyword").val("");
	if (isCheckUpdate) {
		outerCallType = "checkUpgrade";
	}
	//检查是否有外部调用检查应用升级情况
	if (!isBlank(outerCallType) && outerCallType == "checkUpgrade") {
		var urlstr = "./w?sid=" + sid + "&cmd=CONSOLE_APPSTORE_CHECKAPPSNEEDUPGRADE&storeSid=" + appStore_sessionId + "&random=" + Math.random();
		isjump = storeCheckAppUpgrade(urlstr);
		outerCallType = "";
	} else {
		//公共url
		appStore_commonUrl = "./w?sid=" + sid + "&cmd=CONSOLE_APPSTORE_TAGAPP&tag=recommend";
		var urlstr = "./w?sid=" + sid + "&cmd=CONSOLE_APPSTORE_APPINIT&storeSid=" + appStore_sessionId + "&appstoreAgree=" + $("#storeConditions").prop("checked") + "&page=1&size=" + appStore_pageSize + "&random=" + Math.random();
		isjump = storeAppendApps(urlstr, isansy);
	}
	return isjump;
}

//获得需要升级的应用信息列表
function storeCheckAppUpgrade(urlstr) {
	urlstr += "&isSolution=" + isSolution;
	urlstr += "&random=" + Math.random();
	var isJump = false;
	awsui.ajax.request({
		type: "POST",
		url: urlstr,
		dataType: "json",
		data: "appJson=" + outerCallData,
		async: false,
		success: function (remsg) {
			if (remsg.result) {
				//处理状态
				var result = remsg.result;
				if (result == "ok") {
					//设置分页按钮
					//$(".appstore_pagebar_left").hide();
					//添加应用信息
					var appList = remsg.data.appList;
					var appSize = appList.length;
					var newAppList = new Array();
					if (appSize > 0) {
						$(".appstore_pagebar_right").show();
						//总记录数
						appStore_totalCount = appSize;
						var currIndex = (update_currentPage - 1) * 6;
						var num = currIndex + 6;
						if (appSize < currIndex + 6) {
							num = appSize;
						}
						for (var i = currIndex; i < num; i++) {
							newAppList.push(appList[i]);
						}
						if (update_currentPage > 1) {
							$(".appstore_pagebar_left").show();
						} else {
							$(".appstore_pagebar_left").hide();
						}
					} else {
						$(".appstore_pagebar_right").hide();
						$(".appstore_pagebar_left").hide();
					}
					appStoreAddApps(newAppList, remsg.data.isPaaSCloud);
					if ((update_currentPage) * 6 >= appSize) {
						$(".appstore_pagebar_right").hide();
					}
					isJump = true;
					//警告信息
				} else if (result == "warning") {
					var msg = remsg.msg;
					//超时
					if (msg.startWith("7002")) {
						//重新加载session
						reloadSession();
					} else {
						$.simpleAlert(msg, "warning", 2000);
					}
					isJump = false;
					//错误信息
				} else {
					var msg = remsg.msg;
					$.simpleAlert(msg, "error", 2000);
					isJump = false;
				}
			} else {
				//提示aws服务器
				showAWSErrorMsg(remsg);
			}
		},
		failure: function (data) {
			if (data.status) {
				jQuery.simpleAlert("BPM Portal" + 向建立连接时失败, "error", 2000);
			}
		},
		error: function (data) {
			jQuery.simpleAlert("BPM Portal" + 向建立连接时失败, "error", 2000);
		}
	});
	return isJump;
}

/**
 * 初始化appstore相关的操作
 */
function initAppStore() {
	//弹出appstore窗口
	$("#appStoreBtLink").click(function () {
		showAppstoreWindow(false);
	});
	//回车搜索
	$("#appstoreKeyword").keydown(function (event) {
		//回车
		if (event.keyCode == 13) {
			//搜索应用
			queryAppByKeyword();
		}
	});
	//当点击应用分类时，显示应分类列表
	$("#categoryListContext").click(function () {
		$("#appstore-apptype-context").show();
	});
	if (AWS_LANGUAGE == "en") {
		$("#categoryListContext .awsui-linkbutton").width(118);
	}
	//隐藏应用分类列表
	$("#categoryListContext").mouseleave(function () {
		$("#appstore-apptype-context").hide();
	});
	//初始化应用过滤、排序事件
	initSelectAndSortEvent();
	if(window.isYijingCloud){
		//下没有下一步
		loadAppTypes();
	}
}

//直接跳转到应用加载的界面
function toTheAppLoadPage() {
	options.currentStep = 0;
	$(".button[alt='next']").click();
	//如果第一步执行成功，再执行第二步
	if (isfirststepok) {
		$(".button[alt='next']").click();
	}
//		alert(wizardOption.currentStep);
//		 $("#awsui-wizard").changeHeadIcon("next", wizardOption.currentStep);
//		 $("#awsui-wizard").showContent(wizardOption.currentStep, "next");
//		 $("#awsui-wizard").createButton(wizardOption.currentStep);
//		wizardOption.next();
}

//appstore相关的-----------------------------------
//字符串去两边的空格
String.prototype.trim = function () {
	return this.replace(/(^\s*)|(\s*$)/g, "");
};

/*判断一个值是否为空*/
function isBlank(val) {
	if (typeof val == "undefined" || val == null) {
		return true;
	}
	val = val.trim();
	if (val.length < 1) {
		return true;
	}
	return false;
}

//上一页
function appstorePre() {
	var page = 0;
	if (appStore_currentPage < 1) {
		page = 1;
	} else {
		page = appStore_currentPage - 1;
	}
	if (isCheckUpdate) {
		update_currentPage--;
		var urlstr = "./w?sid=" + sid + "&cmd=CONSOLE_APPSTORE_CHECKAPPSNEEDUPGRADE&storeSid=" + appStore_sessionId + "&random=" + Math.random();
		storeCheckAppUpgrade(urlstr);
	} else {
		var urlStr = appStore_commonUrl + "&storeSid=" + appStore_sessionId + "&page=" + page + "&size=" + appStore_pageSize;
		storeAppendApps(urlStr, true);
	}
}

//下一页
function appstoreNext() {
	var totalpage = storeTotalPage(appStore_totalCount, appStore_pageSize);
	var page = 0;
	if (appStore_currentPage > totalpage) {
		page = totalpage;
	} else {
		page = appStore_currentPage + 1;
	}
	if (isCheckUpdate) {
		update_currentPage++;
		var urlstr = "./w?sid=" + sid + "&cmd=CONSOLE_APPSTORE_CHECKAPPSNEEDUPGRADE&storeSid=" + appStore_sessionId + "&random=" + Math.random();
		storeCheckAppUpgrade(urlstr);
	} else {
		var urlStr = appStore_commonUrl + "&storeSid=" + appStore_sessionId + "&page=" + page + "&size=" + appStore_pageSize;
		storeAppendApps(urlStr, true);
	}
}

//显示或隐藏上一页，下一页
function showOrHidePageBar(totalPage, currentPage) {
	$(".appstore-app-block-pagebar-outer").show();
	//如果总页数大于1
	if (totalPage > 1) {
		if (currentPage > 1) {
			$(".appstore_pagebar_left").show();
			if (currentPage == totalPage) {
				$(".appstore_pagebar_right").hide();
			} else {
				$(".appstore_pagebar_right").show();
			}
		} else {
			$(".appstore_pagebar_left").hide();
			$(".appstore_pagebar_right").show();
		}
		//总页数小于1时，也即没有数据时
	} else if (totalPage < 1) {
		$(".appstore_pagebar_left,.appstore_pagebar_right").hide();
		//只有1页时，不显示上一页和下一页
	} else {
		$(".appstore_pagebar_left,.appstore_pagebar_right").hide();
	}
}

//根据总数,每页size,获得总页数
function storeTotalPage(totalCount, size) {
	var page = 0;
	if (totalCount % size == 0) {
		page = Math.floor(totalCount / size);
	} else {
		page = Math.floor(totalCount / size) + 1;
	}
	return page;
}

//根据输入信息查询应用
function queryAppByKeyword() {
	var keyword = $("#appstoreKeyword").val();
	//如果输入内容为空，则默认显示推荐信息
	if (isBlank(keyword)) {
		//初始化页面数据,推荐应用
		initAppStorePageData(true);
		return;
	}
	//删除分类菜单选中时的样式
	$(".appstore-apptype-item").removeClass("appstore-apptype-item-active");
	//显示过滤排序
	hideOrShowSortAndSelectPannel("show");
	//初始化过滤面板
	$("#appStoreSelectPannel :checkbox").prop("checked", false);
	//公共url
	appStore_commonUrl = "./w?sid=" + sid + "&cmd=CONSOLE_APPSTORE_KEYWORDAPP&keyword=" + keyword;
	appStore_commonUrl = encodeURI(encodeURI(appStore_commonUrl));
	var urlstr = appStore_commonUrl + "&storeSid=" + appStore_sessionId + "&page=1&size=" + appStore_pageSize;
	storeAppendApps(urlstr, true);
}

//公共的加载应用的方法
//从第二步跳到第三步时，不异步加载
function storeAppendApps(urlstr, isasync) {
	urlstr += "&isSolution=" + isSolution + "&isCheckUpdate=" + isCheckUpdate;
	urlstr += "&random=" + Math.random();
	var isJump = false;
	awsui.ajax.request({
		type: "GET",
		url: urlstr,
		dataType: "json",
		async: isasync,//是否异步加载，true时表示异步加载，false表示不异步加载
		success: function (remsg) {
			if (remsg.result) {
				//处理状态
				var result = remsg.result;
				if (result == "ok") {
					//当前页
					appStore_currentPage = remsg.page;
					//每页多少条
					appStore_pageSize = remsg.size;
					//总记录数
					appStore_totalCount = remsg.count;
					//总页数
					var totalPage = storeTotalPage(remsg.count, appStore_pageSize);
					//设置分页按钮
					if ($("#radio1").prop("checked")) {
						showOrHidePageBar(totalPage, appStore_currentPage);
					}
					//添加应用信息
					var appList = remsg.data.appList;
					appStoreAddApps(appList, remsg.data.isPaaSCloud);
					isJump = true;
					//警告信息
				} else if (result == "warning") {
					var msg = remsg.msg;
					//超时
					if (msg.startWith("7002")) {
						//重新加载session
						reloadSession();
					} else {
						$.simpleAlert(msg, "warning", 2000);
					}
					isJump = false;
					//错误信息
				} else {
					var msg = remsg.msg;
					$.simpleAlert(msg, "error", 2000);
					isJump = false;
				}
			} else {
				//提示aws服务器
				showAWSErrorMsg(remsg);
			}
		},
		failure: function (data) {
			if (data.status) {
				jQuery.simpleAlert("BPM Portal" + 向建立连接时失败, "error", 2000);
			}
		},
		error: function (data) {
			jQuery.simpleAlert("BPM Portal" + 向建立连接时失败, "error", 2000);
		}
	});
	return isJump;
}

/**
 * 根据app的集合，添加应用信息
 * @param appList
 */
function appStoreAddApps(appList, isPaaSCloud) {
	var blockHmtl = "";
	for (var k = 0; k < appList.length; k++) {
		var app = appList[k];
		blockHmtl += "<div class='appstore-app-block-outer'>";
		blockHmtl += "<div style='position: relative; top: -10px; left :-5px; width: 15px; height: 15px;'>";
		if (app.osType == "Android") {
			blockHmtl += "<img style='width: 15px;' src='../commons/img/mobile-android.png' class='app-mobile-android' awsui-qtip='Android" + 应用 + "'>";
		} else if (app.osType == "iOS") {
			blockHmtl += "<img style='width: 15px;' src='../commons/img/mobile-ios.png' class='app-mobile-ios' awsui-qtip='" + IOS应用 + "'>";
		} else if (app.osType == "H5 App") {
			blockHmtl += "<img style='width: 15px;' src='../commons/img/mobile-h5.png' class='app-mobile-ios' awsui-qtip='" + H5应用 + "'>";
		}
		blockHmtl += "</div>";
		blockHmtl += "<div class='appstore-app-front' style='width:100%;height:100%; position: relative; top :-15px;'>";
		blockHmtl += "<div class='appstore-app-block-imgdiv' >";
		blockHmtl += "<a target='_blank' href='" + appstore_hosturl + "/apps?jsessionid=" + appStore_sessionId + "#type=detail?appId=" + app.appId + "'>";
		if (app.iconFontColor != "" && app.iconFontCode != "") {
			blockHmtl += "<div style='background: " + app.iconFontColor + ";width: 60px;height: 60px;border-radius: 50%;text-align: center;margin-right: 10px;'>";
			blockHmtl += "    <i class='awsui-iconfont' style='font-size: 30px;line-height: 65px;color: #ffffff;'>" + app.iconFontCode + "</i>";
			blockHmtl += "</div>";
		} else {
			blockHmtl += "<img alt='' src='" + app.banner3 + "' />";
		}
		blockHmtl += "</a>";
		blockHmtl += "</div>";
		blockHmtl += "<div class='appstore-app-block-msg'>";
		blockHmtl += "<div alt='" + app.appName + "' class='appstore-app-block-title'>";
		blockHmtl += "<div style='width: 170px; display: inline-block; float: left;'>";
		blockHmtl += "<a awsui-qtip='" + app.appName + "' target='_blank' style='float: left; text-overflow: ellipsis; white-space: nowrap; overflow: hidden;' class='appstore-app-block-title-a' href='" + appstore_hosturl + "/apps?jsessionid=" + appStore_sessionId + "#type=detail?appId=" + app.appId + "'>";
		blockHmtl += app.appName;
		if (app.mouldType == "1") {
			blockHmtl += "<span style='background-color: #ffdeb9;color: #feaf52;border-radius: 30px;padding: 0 8px;margin-left: 5px;/* font-size: 12px; */'>模板</span>"
		}
		blockHmtl += "</a>";
		blockHmtl += "</div>";
		blockHmtl += "</div>";
		blockHmtl += "<div  class='appstore-app-block-intro' >";
		blockHmtl += "<a target='_blank' class='appstore-app-block-intro-a' title='" + app.description + "' href='" + appstore_hosturl + "/apps?jsessionid=" + appStore_sessionId + "#type=detail?appId=" + app.appId + "'>";
		blockHmtl += app.overView;
		blockHmtl += "</a>";
		blockHmtl += "</div>";
		blockHmtl += "<div class='appstore-app-block-starts'>";
		var fullstarts = app.ratingStars;
		var leaststart = 5 - fullstarts;
		//full star
		for (var n = 0; n < fullstarts; n++) {
			blockHmtl += "<div class='appstore-fullstar'></div>";
		}
		//empty star
		for (var j = 0; j < leaststart; j++) {
			blockHmtl += "<div class='appstore-emptystar'></div>";
		}
		blockHmtl += "<span class='appstore-startletter'>(" + app.ratedTimes + ")</span>";
		blockHmtl += "</div>";
		blockHmtl += "</div>";
		blockHmtl += "<div style='height: 60px;'>";
		blockHmtl += "	<div style='text-align: center;'>";
		if (app.pricing == "") {
			blockHmtl += "<span style='margin-left: 5px; color: #808080; font-size: 12px; height: 20px;'></span>";
		} else if (app.pricing == "0.00") {
			blockHmtl += "<span style='margin-left: 5px; color: #808080; font-size: 12px; height: 20px;'>" + 免费 + "</span>";
		} else {
			var price = app.pricing * 24 * 365;
			if (price == 0 && app.licenseType == 付费) {
				blockHmtl += "<span style='margin-left: 0px; color: #808080; font-size: 12px; height: 20px;'>" + 付费 + "</span>";
			} else {
				var fixNumber = function (number, fractionDigits) {
					with (Math) {
						return round(number * pow(10, fractionDigits)) / pow(10, fractionDigits);
					}
				};
				// if (isPaaSCloud) {
				// 	blockHmtl += "<span style='margin-left: 5px; color: #808080; font-size: 12px; height: 20px;'>" + fixNumber(price, 2) + 元 + "/" + 年 + "</span>";
				// } else {
				// 	blockHmtl += "<span style='margin-left: 0px; color: #808080; font-size: 12px; height: 20px;'>" + app.pdPricing + 元 + "/" + 安装版 + "</span>";
				// }
				// zhanghf 2020-03-26 修改为免费试用
				if (app.state == "newest") {
					blockHmtl += "<span style='margin-left: 0px; color: #808080; font-size: 12px; height: 20px;'>" + 已订阅 + "</span>";
				} else {
					blockHmtl += "<span style='margin-left: 0px; color: #808080; font-size: 12px; height: 20px;'>" + 天试用 + "</span>";
				}
			}
		}
		blockHmtl += "	</div>";
		//试用
		if (app.state == "try") {
			blockHmtl += "<div class='appstore-app-block-btn' id='" + app.productId + "btnContent' appstate='try' >";
			//如果状态处于失败状态，则显示重试按钮
			if (app.loadStatus == "loderr" || app.loadStatus == "insterr" || app.loadStatus == "uperr") {
				blockHmtl += "<span class='button apperror' id='" + app.productId + "btn' style='width:50px;background:#eb5515;border-color:#eb5515;color:#ffffff;' onclick=\"downAppAndOperate('" + app.productId + "','try');\" id='" + app.productId + "btn' title='" + app.loadErrMsg + "'>" + 重试 + "</span>";
				blockHmtl += "<div  class='appstore_progress appstore_probar' id='" + app.productId + "progress'><span  class='bar_span'></span><span  class='bar_span_msg' style='top: -34px;'>1%</span></div><img class='cancelimg' id='" + app.productId + "cancel' src='../apps/_bpm.platform/img/appstore/cancel25x26.png' onclick=\"canceldown('" + app.productId + "')\"  title='" + 取消 + "' />";
			} else {
				//如果处于正在下载的状态，显示进度条，还要启动扫描
				if (app.loadStatus == "loding") {
					//启动扫描
					beginAjaxScanApp();
					blockHmtl += "<div  class='appstore_progress appstore_probar' style='display:block;' id='" + app.productId + "progress'><span  class='bar_span'></span><span  class='bar_span_msg' style='top: -34px;'></span></div><img class='cancelimg' style='display:inline' id='" + app.productId + "cancel' src='../apps/_bpm.platform/img/appstore/cancel25x26.png' onclick=\"canceldown('" + app.productId + "')\" title='" + 取消 + "' />";
					//如果处于正在安装状态
				} else if (app.loadStatus == "insting" || app.loadStatus == "uping") {
					//启动扫描
					beginAjaxScanApp();
					blockHmtl += "<div  class='appstore_progress' style='display:block;'><span  class='bar_span_msg' style='top:-7px;'>" + 正在安装 + "...</span></div>";
				} else {
					blockHmtl += "<span class='button blue' style='width:50px;' onclick=\"downAppAndOperate('" + app.productId + "','try');\" id='" + app.productId + "btn'>" + 安装 + "</span>";
					blockHmtl += "<div  class='appstore_progress appstore_probar'  id='" + app.productId + "progress'><span  class='bar_span'></span><span  class='bar_span_msg' style='top: -34px;'>1%</span></div><img class='cancelimg' id='" + app.productId + "cancel' src='../apps/_bpm.platform/img/appstore/cancel25x26.png' onclick=\"canceldown('" + app.productId + "')\" title='" + 取消 + "'  />";
				}
			}
			//免费
		} else if (app.state == "free") {
			blockHmtl += "<div class='appstore-app-block-btn' id='" + app.productId + "btnContent' appstate='free' >";
			if (app.loadStatus == "loderr" || app.loadStatus == "insterr" || app.loadStatus == "uperr") {
				blockHmtl += "<span class='button apperror' id='" + app.productId + "btn' style='width:50px;background:#eb5515;border-color:#eb5515;color:#ffffff;' onclick=\"downAppAndOperate('" + app.productId + "','free');\" id='" + app.productId + "btn' title='" + app.loadErrMsg + "'>" + 重试 + "</span>";
				blockHmtl += "<div  class='appstore_progress appstore_probar'  id='" + app.productId + "progress'><span  class='bar_span'></span><span  class='bar_span_msg' style='top: -34px;'>1%</span></div><img class='cancelimg' id='" + app.productId + "cancel' src='../apps/_bpm.platform/img/appstore/cancel25x26.png' onclick=\"canceldown('" + app.productId + "')\" title='" + 取消 + "' />";
			} else {
				//如果处于正在下载的状态，显示进度条
				if (app.loadStatus == "loding") {
					//启动扫描
					beginAjaxScanApp();
					blockHmtl += "<div  class='appstore_progress appstore_probar' style='display:block' id='" + app.productId + "progress'><span  class='bar_span'></span><span  class='bar_span_msg' style='top: -34px;'></span></div><img class='cancelimg' style='display:inline' id='" + app.productId + "cancel' src='../apps/_bpm.platform/img/appstore/cancel25x26.png' onclick=\"canceldown('" + app.productId + "')\" title='" + 取消 + "' />";
					//如果处于正在安装状态
				} else if (app.loadStatus == "insting" || app.loadStatus == "uping") {
					//启动扫描
					beginAjaxScanApp();
					blockHmtl += "<div  class='appstore_progress' style='display:block;width:70px;border-right:1px solid #ffffff;'><span  class='bar_span_msg' style='top:-7px;'>" + 正在安装 + "...</span></div>";
				} else {
					blockHmtl += "<span class='button blue' style='width:50px;' onclick=\"downAppAndOperate('" + app.productId + "','free');\" id='" + app.productId + "btn'>" + 安装 + "</span>";
					blockHmtl += "<div  class='appstore_progress appstore_probar'  id='" + app.productId + "progress'><span  class='bar_span'></span><span  class='bar_span_msg' style='top: -34px;'>1%</span></div><img class='cancelimg' id='" + app.productId + "cancel' src='../apps/_bpm.platform/img/appstore/cancel25x26.png' onclick=\"canceldown('" + app.productId + "')\" title='" + 取消 + "' />";
				}
			}
			//已经是最新
		} else if (app.state == "newest") {
			blockHmtl += "<div class='appstore-app-block-btn' id='" + app.productId + "btnContent' appstate='newest' >";
			blockHmtl += "<img style='widht:32px;height:32px;margin-left:30px; margin-right:30px;' src='../apps/_bpm.platform/img/appstore/tick32x32.png' title='" + 已安装 + "'  />";
			//升级
		} else if (app.state == "upgrade") {
			blockHmtl += "<div class='appstore-app-block-btn' id='" + app.productId + "btnContent' appstate='upgrade' >";
			if (app.loadStatus == "loderr" || app.loadStatus == "insterr" || app.loadStatus == "uperr") {
				blockHmtl += "<span class='button apperror' id='" + app.productId + "btn' style='width:50px;background:#eb5515;border-color:#eb5515;color:#ffffff;' onclick=\"downAppAndOperate('" + app.productId + "','upgrade','" + app.appId + "',this);\" id='" + app.productId + "btn' title='" + app.loadErrMsg + "'>" + 重试 + "</span>";
				blockHmtl += "<div  class='appstore_progress appstore_probar' id='" + app.productId + "progress'><span  class='bar_span'></span><span  class='bar_span_msg' style='top: -34px;'>1%</span></div><img class='cancelimg' id='" + app.productId + "cancel' src='../apps/_bpm.platform/img/appstore/cancel25x26.png' onclick=\"canceldown('" + app.productId + "')\" title='" + 取消 + "' />";
			} else {
				//如果处于正在下载的状态，显示进度条
				if (app.loadStatus == "loding") {
					//启动扫描
					beginAjaxScanApp();
					blockHmtl += "<div  class='appstore_progress appstore_probar' style='display:block;' id='" + app.productId + "progress'><span  class='bar_span'></span><span  class='bar_span_msg' style='top: -34px;'></span></div><img class='cancelimg' style='display:inline' id='" + app.productId + "cancel' src='../apps/_bpm.platform/img/appstore/cancel25x26.png' onclick=\"canceldown('" + app.productId + "')\" title='" + 取消 + "' />";
					//如果处于正在安装状态
				} else if (app.loadStatus == "insting" || app.loadStatus == "uping") {
					//启动扫描
					beginAjaxScanApp();
					blockHmtl += "<div  class='appstore_progress' style='display:block;'><span  class='bar_span_msg' style='top:-7px;'>" + 正在安装 + "...</span></div>";
				} else {
					if (app.updateSec == 1) {
						blockHmtl += "<span class='button blue' style='width:50px;background:#fc7400;border-color:#fc7400;' onclick=\"downAppAndOperate('" + app.productId + "','upgrade','" + app.appId + "',this);\" id='" + app.productId + "btn'>" + 升级 + "</span>";
					} else {
						blockHmtl += "<span class='button blue disable' title='" + 没有升级权限 + "' style='width:50px;background:#fc7400;border-color:#fc7400;' id='" + app.productId + "btn'>" + 升级 + "</span>";
					}
					blockHmtl += "<div  class='appstore_progress appstore_probar'  id='" + app.productId + "progress'><span  class='bar_span'></span><span  class='bar_span_msg' style='top: -34px;'>1%</span></div><img class='cancelimg' id='" + app.productId + "cancel' src='../apps/_bpm.platform/img/appstore/cancel25x26.png' onclick=\"canceldown('" + app.productId + "')\" title='" + 取消 + "' />";
				}
			}
		} else if (app.state.indexOf("env") == 0) {
			var msg = app.state.substring(3);
			blockHmtl += "<div class='appstore-app-block-btn' id='" + app.productId + "btnContent' appstate='env' >";
			blockHmtl += "<span class='button apperror' id='" + app.productId + "btn' style='width:50px;border:transparent;color:#ffffff;' id='" + app.productId + "btn'><img src='../commons/img/alert1_64.png' title='" + msg + "' width='16px'/></span>";
		} else {
			blockHmtl += "<div class='appstore-app-block-btn' id='" + app.productId + "btnContent' appstate='other' >";
			blockHmtl += "<div style='width:80px;'></div>";
		}
		blockHmtl += "</div>";
		blockHmtl += "</div>";
		blockHmtl += "</div>";
		blockHmtl += "</div>";
	}
	$("#appsMsgContext").empty().append(blockHmtl);
	if ($.browser.isFirefox) {
		$("#appsMsgContext").find(".cancelimg").css("margin-top", "2px");
	}
}

//限制递归执行次数，最多3次
var totalexecutecount = 0;

//下载并进行安装、更新相关操作
function downAppAndOperate(productId, optType, appId, obj) {
	if (obj) {
		if ($(obj).hasClass("disable")) {
			return;
		}
	}
	var executeOperate = function () {
		if (totalexecutecount > 3) {
			totalexecutecount = 0;
			return;
		}
		var urlstr = "./w?sid=" + sid + "&cmd=CONSOLE_APPSTORE_DOWNAPPANDOPERATE&storeSid=" + appStore_sessionId + "&productId=" + productId + "&optType=" + optType + "&random=" + Math.random();
		awsui.ajax.request({
			type: "GET",
			url: urlstr,
			dataType: "json",
			success: function (remsg) {
				if (remsg.result) {
					//处理状态
					var result = remsg.result;
					if (result == "ok") {
						totalexecutecount = 0;
						$("#" + productId + "btn").remove();
						$("#" + productId + "sp_btn").remove();
						$("#" + productId + "progress").show();
						$("#" + productId + "sp_progress").show();
						$("#" + productId + "cancel").show();
						$("#" + productId + "sp_cancel").show();
						//开始扫描
						beginAjaxScanApp();
						//如果应用处于正在执行的队列当中，则只进行扫描
					} else if (result == "warning" && remsg.msg == "doing") {
						totalexecutecount = 0;
						$("#" + productId + "btn").remove();
						$("#" + productId + "sp_btn").remove();
						$("#" + productId + "progress").show();
						$("#" + productId + "sp_progress").show();
						//开始扫描
						beginAjaxScanApp();
					} else {
						//如果超时，则重新加载session
						if (remsg.msg.startWith("7002")) {
							totalexecutecount++;
							reloadSession();
							//再次执行
							downAppAndOperate(productId, optType);
						} else {
							totalexecutecount = 0;
							$("#" + productId + "btnContent").html("<img style='widht:32px;height:32px;margin-left:30px;' src='../apps/_bpm.platform/img/appstore/errormsg24x24.png' title='" + remsg.msg + "' />");
						}
					}
				} else {
					//提示aws服务器
					showAWSErrorMsg(remsg);
				}
			},
			failure: function (data) {
				if (data.status) {
					jQuery.simpleAlert("BPM Portal" + 向建立连接时失败, "error", 2000);
				}
			},
			error: function (data) {
				jQuery.simpleAlert("BPM Portal" + 向建立连接时失败, "error", 2000);
			}
		});
	}
	if (optType == "upgrade") {
		$("#wizard-dig").find(".button").addClass("disable");
		awsui.ajax.request({
			type: "GET",
			url: "./jd?sid=" + sid + "&cmd=CONSOLE_APPSTORE_GETUPGRADELOGS&appId=" + appId,
			dataType: "json",
			loading: true,
			success: function (ro) {
				$("#wizard-dig").find(".button").removeClass("disable");
				var upgradeLogs = ro.data.upgradeLogs;
				var logHtml = "<div style='max-height:500px;overflow:auto'><table cellspacing=\"0\" >";
				for (var i = 0; i < upgradeLogs.length; i++) {
					var version = upgradeLogs[i].version;
					var logs = upgradeLogs[i].logs;
					var updateDate = logs[logs.length - 1].updateDate;
					logHtml += "<tr>";
					logHtml += "<td valign=\"top\" style='width:80px;border-right:1px solid #E0E0E0;padding-bottom:15px;'>" +
						"<div style='position:relative;'><span>" + version + "</span>" +
						"<div style='position:absolute;right:-7px;top:0px;width:10px;height:10px;border-radius:50%;background-color:#E0E0E0'></div></div>" +
						"<div style='font-size:12px;color:#999'>" + updateDate + "</div>" +
						"</td>";
					logHtml += "<td valign=\"top\" style='padding-bottom:15px;padding-left:20px'>";
					for (var j = 0; j < logs.length; j++) {
						logHtml += "<div>" + logs[j].appMemo + "</div>";
					}
					logHtml += "</td>";
					logHtml += "</tr>";
				}
				logHtml += "</table></div>";
				var options = {
					title: "升级日志",
					content: logHtml,
					onConfirm: function () {
						executeOperate();
					}
				};
				$.confirm(options);
				$(".dlg-button").find(".button.blue").html("升级");
			}
		});
		
	} else {
		executeOperate();
	}
	//executeOperate();
}

//取消下载
function canceldown(productid) {
	var urlstr = "./w?sid=" + sid + "&cmd=CONSOLE_APPSTORE_CANCELAPPLOAD&productId=" + productid + "&random=" + Math.random();
	awsui.ajax.request({
		type: "GET",
		url: urlstr,
		dataType: "json",
		success: function (remsg) {
			var logobj = remsg;
			if (logobj.status) {
				if (logobj.status == "loding" || logobj.status == "cancel" || logobj.status == "uping") {
					$("#" + productid + "btnContent").empty();
					//试用
					if (logobj.operateType == "try") {
						$("#" + productid + "btnContent").html("<span class='button blue' style='width:50px;' onclick=\"downAppAndOperate('" + productid + "','try');\" id='" + productid + "btn'>" + 试用 + "</span>");
						$("#" + productid + "btnContent").append("<div class='appstore_progress appstore_probar'  id='" + productid + "progress'><span  class='bar_span'></span><span  class='bar_span_msg' style='top: -34px'>1%</span></div><img class='cancelimg' id='" + productid + "cancel' src='../apps/_bpm.platform/img/appstore/cancel25x26.png' onclick=\"canceldown('" + productid + "')\" title='" + 取消 + "' />");
						$("#" + productid + "btnContentSp").html("<span id='" + productid + "sp_btn'></span>");
						$("#" + productid + "btnContentSp").append("<div class='appstore_progress appstore_probar'  id='" + productid + "sp_progress'><span  class='bar_span'></span><span  class='bar_span_msg'>1%</span></div>");
					} else if (logobj.operateType == "free") {
						$("#" + productid + "btnContent").html("<span class='button blue' style='width:50px;' onclick=\"downAppAndOperate('" + productid + "','free');\" id='" + productid + "btn'>" + 免费 + "</span>");
						$("#" + productid + "btnContent").append("<div  class='appstore_progress appstore_probar'  id='" + productid + "progress'><span  class='bar_span'></span><span  class='bar_span_msg'>1%</span></div><img class='cancelimg' id='" + productid + "cancel' src='../apps/_bpm.platform/img/appstore/cancel25x26.png' onclick=\"canceldown('" + productid + "')\" title='" + 取消 + "' />");
						$("#" + productid + "btnContentSp").html("<span id='" + productid + "sp_btn'></span>");
						$("#" + productid + "btnContentSp").append("<div  class='appstore_progress appstore_probar'  id='" + productid + "sp_progress'><span class='bar_span'></span><span  class='bar_span_msg'>1%</span></div>");
					} else {
						$("#" + productid + "btnContent").html("<span class='button blue' style='width:50px;background:#fc7400;border-color:#fc7400;' onclick=\"downAppAndOperate('" + productid + "','upgrade');\" id='" + productid + "btn'>" + 升级 + "</span>");
						$("#" + productid + "btnContent").append("<div  class='appstore_progress appstore_probar'  id='" + productid + "progress'><span  class='bar_span'></span><span  class='bar_span_msg'>1%</span></div><img class='cancelimg' id='" + productid + "cancel' src='../apps/_bpm.platform/img/appstore/cancel25x26.png' onclick=\"canceldown('" + productid + "')\" title='" + 取消 + "' />");
						$("#" + productid + "btnContentSp").html("<span id='" + productid + "sp_btn'></span>");
						$("#" + productid + "btnContentSp").append("<div class='appstore_progress appstore_probar' id='" + productid + "sp_progress'><span  class='bar_span'></span><span  class='bar_span_msg'>1%</span></div>");
					}
				}
			} else {
				//提示aws服务器
				showAWSErrorMsg(remsg);
			}
		},
		failure: function (data) {
			if (data.status) {
				jQuery.simpleAlert("BPM Portal" + 向建立连接时失败, "error", 2000);
			}
		},
		error: function (data) {
			jQuery.simpleAlert("BPM Portal" + 向建立连接时失败, "error", 2000);
		}
	});
}

//加载应用分类
function loadAppTypes() {
	var urlstr = "./w?sid=" + sid + "&cmd=CONSOLE_APPSTORE_CATEGORYS&storeSid=" + appStore_sessionId + "&random=" + Math.random();
	$.ajax({
		type: "GET",
		url: urlstr,
		success: function (remsg) {
			//转义json对象
			remsg = awsui.decode(remsg);
			//处理状态
			var result = remsg.result;
			if (result == "ok") {
				//$.simpleAlert('close');
				var categoryList = remsg.data.categoryList;
				var categoryHtml = "";
				for (var i = 0; i < categoryList.length; i++) {
					var categoryItem = categoryList[i];
					categoryHtml += "<div class='appstore-apptype-item' id='" + categoryItem.categoryNo + "' ctype='father'>";
					categoryHtml += categoryItem.categoryName + "(" + categoryItem.appCount + ")";
					categoryHtml += "</div>";
				}
				//添加应用信息到应用分类列表中
				$("#appstore-appcategory-context").empty();
				$("#appstore-appcategory-context").append(categoryHtml);
				//鼠标滑过是，字体变颜色
				$(".appstore-apptype-item").hover(
					function () {
						if ($(this).prop("class").indexOf("appstore-apptype-item-active") < 0) {
							$(this).addClass("appstore-apptype-item-hover");
						}
					},
					function () {
						$(this).removeClass("appstore-apptype-item-hover");
					}
				);
				//单击时添加样式，并
				$(".appstore-apptype-item").click(function () {
					$(".appstore-apptype-item").removeClass("appstore-apptype-item-active");
					$(this).addClass("appstore-apptype-item-active");
					var ctype = $(this).attr("ctype");
					var cid = $(this).attr("id");
					if (ctype == "tag") {
						//当应用Tag被点击时
						whenAppTagClick(cid);
						//隐藏过滤排序
						hideOrShowSortAndSelectPannel("hide");
					} else {
						//当应用类型被点击时
						whenAppCategoryClick(ctype, cid);
						////初始化过滤面板
						$("#appStoreSelectPannel :checkbox").prop("checked", false);
						//显示过滤排序
						hideOrShowSortAndSelectPannel("show");
					}
				});
				//警告信息
			} else if (result == "warning") {
				$.simpleAlert(应用类型加载失败, "warning", 2000);
				//错误信息
			} else {
				$.simpleAlert(应用类型加载异常, "error", 2000);
			}
		}
	});
}

//隐藏或过滤过滤排序
function hideOrShowSortAndSelectPannel(type) {
	if (type == "show") {
		$("#appSortContext").show();
		$("#appSelectContext").show();
	} else {
		$("#appSortContext").hide();
		$("#appSelectContext").hide();
	}
}

//当应用类型被点击时
function whenAppCategoryClick(type, id) {
	//情况搜索的内容
	$("#appstoreKeyword").val("");
	appStore_commonUrl = "./w?sid=" + sid + "&cmd=CONSOLE_APPSTORE_CATEGORYAPP&categoryType=" + type + "&categoryId=" + id + "&isCheckUpdate=" + isCheckUpdate;
	var urlstr = appStore_commonUrl + "&storeSid=" + appStore_sessionId + "&page=1&size=" + appStore_pageSize;
	storeAppendApps(urlstr, true);
}

//当应用Tag被点击时
function whenAppTagClick(tag) {
	//情况搜索的内容
	$("#appstoreKeyword").val("");
	appStore_commonUrl = "./w?sid=" + sid + "&cmd=CONSOLE_APPSTORE_TAGAPP&tag=" + tag + "&isCheckUpdate=" + isCheckUpdate;
	var urlstr = appStore_commonUrl + "&storeSid=" + appStore_sessionId + "&page=1&size=" + appStore_pageSize;
	storeAppendApps(urlstr, true);
}

/**
 *初始化选择和排序事件
 **/
function initSelectAndSortEvent() {
	//当点击应用过滤时，显示应用过滤面板
	$("#appSelectContext").click(function () {
		$("#appStoreSelectPannel").show();
	});
	//隐藏应用过滤面板
	$("#appSelectContext").mouseleave(function () {
		$("#appStoreSelectPannel").hide();
	});
	//当点击应用排序时，显示应用排序面板
	$("#appSortContext").click(function () {
		$("#appStoreSortpannel").show();
	});
	//隐藏应用排序面板
	$("#appSortContext").mouseleave(function () {
		$("#appStoreSortpannel").hide();
	});
	//重置过滤条件
	$("#resetbtn").click(function () {
		$("input[name='clientTypeParam']").prop("checked", false);
		$("input[name='licenceTypeParam']").prop("checked", false);
		//获得url
		var url = appStore_commonUrl;
		//去掉过滤条件&where部分
		url = deleteWhereAndSort(url);
		//将请求url放置 到全局url中
		appStore_commonUrl = url;
		url += "&page=1&size=" + appStore_pageSize;
		storeAppendApps(url, true);
	});
	//提交选择过滤
	$("#applybtn").click(function () {
		//获得过滤参数
		var paramstr = getSelectParams();
		//获得url
		var url = appStore_commonUrl;
		//先删除上次添加的条件
		url = deleteWhereAndSort(url);
		//如果确实添加了条件选择
		if (!isBlank(paramstr)) {
			//参数添加到url中
			url += paramstr;
			//将url放置到全局url中
			appStore_commonUrl = url;
		}
		url += "&page=1&size=" + appStore_pageSize + "&storeSid=" + appStore_sessionId;
		//查询应用信息
		storeAppendApps(url, true);
	});
	//排序操作
	$(".sortitemdiv").click(function () {
		var sortstr = $(this).attr("val");
		//设置asc/desc
		if (sortstr.indexOf("asc") != -1) {
			$(this).attr("val", sortstr.replace("asc", "desc"));
		} else {
			$(this).attr("val", sortstr.replace("desc", "asc"));
		}
		sortstr = "&sort=" + sortstr;
		//获得url
		var url = appStore_commonUrl;
		//先删除上次添加的条件
		url = deleteWhereAndSort(url);
		//获得过滤参数
		var paramstr = getSelectParams();
		if (!isBlank(paramstr)) {
			url += paramstr + sortstr;
			appStore_commonUrl = url;
		} else {
			url += sortstr;
			appStore_commonUrl = url;
		}
		url += "&page=1&size=" + appStore_pageSize + "&storeSid=" + appStore_sessionId;
		//查询应用信息
		storeAppendApps(url, true);
	});
}

//删除过滤、排序条件
function deleteWhereAndSort(url) {
	if (url.indexOf("&where") > 0) {
		url = url.replace(url.substring(url.indexOf("&where")), "");
	}
	if (url.indexOf("&sort") > 0) {
		url = url.replace(url.substring(url.indexOf("&sort")), "");
	}
	return url;
}

/*
 *获得过滤条件字符串
 **/
function getSelectParams() {
	var bl1 = false;
	var paramstr = "";
	//客户端类型
	var clientTypeParams = $("input[name='clientTypeParam']:checked");
	if (clientTypeParams.length > 0) {
		bl1 = true;
		var clientTypeStr = "osType_";
		clientTypeParams.each(function (index) {
			if (index == clientTypeParams.length - 1) {
				clientTypeStr += $(this).val();
			} else {
				clientTypeStr += $(this).val() + ",";
			}
		});
		paramstr += clientTypeStr;
	}
	//许可类型
	var licenceTypeParams = $("input[name='licenceTypeParam']:checked");
	if (licenceTypeParams.length > 0) {
		var licenceTypeStr = "licenseType_";
		licenceTypeParams.each(function (index) {
			if (index == licenceTypeParams.length - 1) {
				licenceTypeStr += $(this).val();
			} else {
				licenceTypeStr += $(this).val() + ",";
			}
		});
		if (bl1) {
			paramstr += "@";
		}
		paramstr += licenceTypeStr;
	}
	if (!isBlank(paramstr)) {
		paramstr = "&where=" + paramstr;
	}
	return paramstr;
}

//设置进度 ,ress进度、整数，id进度条的id
function setAppProgress(ress, id) {
	if (ress) {
		$("#" + id + "progress .bar_span").css("width", String(ress) + "%");
		$("#" + id + "progress .bar_span_msg").html(ress + "%");
		$("#" + id + "sp_btn").remove();
		$("#" + id + "sp_progress .bar_span").parents(".appstore_progress").show();
		$("#" + id + "sp_progress .bar_span").css("width", String(ress) + "%");
		$("#" + id + "sp_progress .bar_span_msg").html(ress + "%");
	}
}

//////////////////////appstore ///////////////////
/******************开启ajax循环扫描，每隔1秒中扫描一下app下载、安装的进度******************/
function beginAjaxScanApp() {
	//如果扫描未开启则开启扫描
	if (!isThreadBegin) {
		isThreadBegin = true;
		//循环执行，每隔1秒执行一次
		sacantimeid = setInterval("ajaxScanApp()", 1000);
	}
}

//如果超过三次没有正在安装/升级ing,正在下载ing，则停止进行扫描，下次用户点击按钮时再启动
var sacnzerotime = 0;

//ajax扫描应用信息
function ajaxScanApp() {
	var urlstr = "./w?sid=" + sid + "&cmd=CONSOLE_APPSTORE_SACNAPPDOWNOPERATE&random=" + Math.random();
	$.ajax({
		type: "GET",
		url: urlstr,
		success: function (remsg) {
			var loglist = eval("(" + remsg + ")");
			handleLogList(loglist);
			//超过3次没有正在进行中的操作，则停止扫描
			if (sacnzerotime > 3) {
				if (sacantimeid) {
					window.clearInterval(sacantimeid);
					//将扫描是否开始改为false
					isThreadBegin = false;
				}
			}
		}
	});
}

function handleLogList(loglist) {
	//判断每次循环请求中有没有正在进行ing的下载、安装、升级操作，如果没有则本次扫描值为false
	var hasdoing = false;
	for (var i = 0; i < loglist.length; i++) {
		var logobj = loglist[i];
		//应用productid
		var productid = logobj.productId;
		var status = logobj.status;
		//如果正在下载
		if (status == "loding") {
			hasdoing = true;
			//应用文件总大小
			var filesize = logobj.filesize;
			//已经下载的大小
			var lodsize = logobj.loadsize;
			//百分比，45即45%
			var preb = Math.round(lodsize / filesize * 100);
			setAppProgress(preb, productid);
			//如果下载完成，显示100%
		} else if (status == "lodover") {
			setAppProgress(100, productid);
			//安装完成或者升级完成，则显示为一个对号
		} else if (status == "instover" || status == "upover") {
			$("#" + productid + "btnContent, #" + productid + "btnContentSp").empty();
			$("#" + productid + "btnContent, #" + productid + "btnContentSp").html("<img style='widht:32px;height:32px;margin-left:30px; margin-right: 30px;' src='../apps/_bpm.platform/img/appstore/tick32x32.png' title='" + 已安装 + "' />");
			//正在安装、升级中
		} else if (status == "insting" || status == "uping") {
			hasdoing = true;
			$("#" + productid + "btnContent, #" + productid + "btnContentSp").empty();
			$("#" + productid + "btnContent").html("<div  class='appstore_progress' style='display:block;'><span  class='bar_span_msg' style='top:-7px;'>" + 正在安装 + "...</span></div>");
			$("#" + productid + "btnContentSp").html("<div  class='appstore_progress' style='display:block;'><span  class='bar_span_msg' style='top:-17px;'>" + 正在安装 + "...</span></div>");
			//已经取消的，不进行任何操作
		} else if (status == "cancel") {
			//donothing
			//其他情况是异常状态，显示重试按钮，并tips显示异常提示
		} else {
			//如果已经有了就不需要重复添加重试
			if ($("#" + productid + "btnContent .apperror").length < 1) {
				var state = $("#" + productid + "btnContent").attr("appstate");
				$("#" + productid + "btnContent").empty();
				$("#" + productid + "btnContent").html("<span class='button apperror' id='" + productid + "btn' style='width:50px;background:#eb5515;border-color:#eb5515;color:#ffffff;' onclick=\"downAppAndOperate('" + productid + "','" + logobj.operateType + "');\" id='" + productid + "btn' title='" + logobj.errorMsg + "'>" + 重试 + "</span>");
				$("#" + productid + "btnContent").append("<div  class='appstore_progress appstore_probar' id='" + productid + "progress'><span  class='bar_span'></span><span  class='bar_span_msg' style='top: -34px;'>1%</span></div><img class='cancelimg' id='" + productid + "cancel' src='../apps/_bpm.platform/img/appstore/cancel25x26.png' onclick=\"canceldown('" + productid + "')\" title='" + 取消 + "' />");
			}
			if ($("#" + productid + "btnContentSp .apperror").length < 1) {
				var state = $("#" + productid + "btnContentSp").attr("appstate");
				$("#" + productid + "btnContentSp").empty();
				$("#" + productid + "btnContentSp").html("<span class='button apperror' id='" + productid + "sp_btn' style='width:50px;background:#eb5515;border-color:#eb5515;color:#ffffff;' onclick=\"downAppAndOperate('" + productid + "','" + logobj.operateType + "');\" id='" + productid + "sp_btn' title='" + logobj.errorMsg + "'>" + 重试 + "</span>");
				$("#" + productid + "btnContentSp").append("<div  class='appstore_progress appstore_probar' id='" + productid + "sp_progress'><span  class='bar_span'></span><span class='bar_span_msg' style='top: -43px;'>1%</span></div>");
			}
		}
	}
	//如果没有进行ing的动作，则计数值加1
	if (!hasdoing) {
		sacnzerotime++;
		//如果有，则记数值清0
	} else {
		sacnzerotime = 0;
	}
}

//如果超时，则重新加载session
function reloadSession() {
	var urlstr = "./w?sid=" + sid + "&cmd=CONSOLE_APPSTORE_LOGIN" + "&uid=" + globaluid + "&pwd=" + globalpwd + "&random=" + Math.random();
	$.ajax({
		type: "GET",
		url: urlstr,
		async: false,//不异步加载
		success: function (remsg) {
			//转义json对象
			remsg = awsui.decode(remsg);
			//处理状态
			var result = remsg.result;
			if (result == "ok") {
				//用户状态
				var userstate = remsg.data.userstate;
				//用户登录成功
				if (userstate == "exists") {
					var user = remsg.data.user;
					//appstore的session id
					appStore_sessionId = remsg.data.jsessionid;
					//是否实施商
					isSolution = user.isSolution;
					//用户名或密码错误
				} else if (userstate == "inexists") {
					$.simpleAlert(用户名或密码错误, "warning", 2000);
				} else if (userstate == "apply") {
					$.simpleAlert(账号正在申请中, "warning", 2000);
				} else {
					$.simpleAlert(此账号无效, "warning", 2000);
				}
				//警告信息
			} else if (result == "warning") {
				var msg = remsg.msg;
				$.simpleAlert(msg, "warning", 2000);
				//错误信息
			} else {
				var msg = remsg.msg;
				$.simpleAlert(msg, "error", 2000);
			}
		}
	});
}

//提示后台服务器错误信息
function showAWSErrorMsg(data) {
	if (typeof (data) == 'string') {
		if (data.indexOf("<!DOCTYPE") == 0 && data.indexOf(检测用户时) > -1) {
			$.simpleAlert(这个用户会话不存在或会话已经断开与服务器的连接将提示您重新登录, "error", 2000);
			setTimeout(function () {
				if (top.actionsoftConsoleMenu == undefined) {
					top.window.location.href = '../';
				} else {
					top.window.location.href = '../console';
				}
			}, 2000);
		} else if (data.indexOf("<!DOCTYPE") == 0 && data.indexOf(可能是服务未启动或网络异常) > -1) {
			$.simpleAlert('Web' + 向服务建立连接时失败可能是服务未启动或网络异常将提示您重新登录, "error", 2000);
			setTimeout(function () {
				if (top.actionsoftConsoleMenu == undefined) {
					top.window.location.href = '../';
				} else {
					top.window.location.href = '../console';
				}
			}, 2000);
		}
	}
}

/*******************cookie操作***********************/
//设置cookie
function setCookie(name, value, seconds, domain, path) {
	var ckstr = name + "=" + escape(value) + ";";
	seconds = seconds || 0;   //seconds有值就直接赋值，没有为0.
	if (seconds != 0) {      //设置cookie生存时间
		var expires = "";
		var date = new Date();
		date.setTime(date.getTime() + (seconds * 1000));
		expires = "expires=" + date.toUTCString() + ";";
		ckstr += expires;
	}
	if (!isBlank(domain)) {
		domain = "domain=" + domain + ";";
		ckstr += domain;
	}
	if (!isBlank(path)) {
		path = "path=" + path + ";";
		ckstr += path;
	}
	document.cookie = ckstr;
}

//获得指定名称的cookie
function getCookie(c_name) {
	if (document.cookie.length > 0) {
		c_start = document.cookie.indexOf(c_name + "=");
		if (c_start != -1) {
			c_start = c_start + c_name.length + 1;
			c_end = document.cookie.indexOf(";", c_start);
			if (c_end == -1) c_end = document.cookie.length;
			return unescape(document.cookie.substring(c_start, c_end));
		}
	}
	return "";
}

//删除指定名称的cookie
function deleteCookie(name) {
	document.cookie = name + "=;expires=" + (new Date(0)).toGMTString();
};
//字符串 endWith方法
String.prototype.endWith = function (s) {
	if (s == null || s == "" || this.length == 0 || s.length > this.length)
		return false;
	if (this.substring(this.length - s.length) == s)
		return true;
	else
		return false;
	return true;
};
//字符串 startWith方法
String.prototype.startWith = function (s) {
	if (s == null || s == "" || this.length == 0 || s.length > this.length)
		return false;
	if (this.substr(0, s.length) == s)
		return true;
	else
		return false;
	return true;
};

//用于外部调用，检查本机有哪些应用需要升级
function appstore_checkUpgrade(apps) {
//	apps = [{"appId":"com.actionsoft.apps.todo","version":"0.5","buildNo":"1"},{"appId":"com.actionsoft.apps.aws52","version":"0.5","buildNo":"1"},{"appId":"com.actionsoft.apps.notepad","version":"0.5","buildNo":"1"},{"appId":"com.actionsoft.apps.contacts","version":"0.5","buildNo":"1"}
//	,{"appId":"com.actionsoft.apps.coe.method.process.epc","version":"0.5","buildNo":"1"}
//	,{"appId":"test.one","version":"0.5","buildNo":"1"}
//	,{"appId":"com.actionsoft.apps.contacts1","version":"0.5","buildNo":"1"}
//	,{"appId":"com.actionsoft.apps.coe.method.process.epc1","version":"0.5","buildNo":"1"}];
	if (typeof apps == "undefined" || apps == null) {
		$.simpleAlert(应用信息不可为空请检查, "info", 2000);
		return;
	}
	//如果是json对象而不是json字符串，则先转为json字符串
	if (typeof apps == 'object') {
		apps = awsui.encode(apps);
	}
	outerCallType = "checkUpgrade";
	outerCallData = apps;
	//弹出窗口
	showAppstoreWindow(true);
}

//用于外部点击显示应用明细页面的跳转
function appstore_showdetail(appid) {
	if (isBlank(appid)) {
		$.simpleAlert(参数不可为空请检查, "info", 2000);
		return;
	}
	//是否支持appstore的服务
	if (isAppstoreSupport) {
		if (!isBlank(appStore_sessionId)) {
			checkSessionIsinvalid();
			var url = appstore_hosturl + "/apps?jsessionid=" + appStore_sessionId + "#type=detail?appId=" + appid;
			//hul适配易鲸云页面，修改打开方式为侧边栏
			//window.open(url, '_blank');
			$.AWSOpen(url, '_blank');
		} else {
			//如果未登录，需要先登录，传参数
			showAppstoreWindow();
			outerCallType = "detail";
			outerCallData = appid;
		}
	} else {
		$.simpleAlert(不支持访问应用商店的服务, "info", 2000);
	}
}

//检查appstore的session是否已经过期,如果过期，重新登录一下，用加载应用类型试一下
function checkSessionIsinvalid() {
	var urlstr = "./w?sid=" + sid + "&cmd=CONSOLE_APPSTORE_CATEGORYS&storeSid=" + appStore_sessionId + "&random=" + Math.random();
	$.ajax({
		type: "GET",
		url: urlstr,
		async: false,
		success: function (remsg) {
			//转义json对象
			remsg = awsui.decode(remsg);
			//处理状态
			var result = remsg.result;
			if (result == "warning") {
				var msg = remsg.msg;
				//超时
				if (msg.startWith("7002")) {
					//重新加载session
					reloadSession();
				}
			}
		}
	});
}

/****************************************************解决方案包*********************************************************/
var spAppList;

//加载所有解决方案包
function loadPackages() {
	$("#packagesMsgContext tbody").empty();
	var packageKeyword = $("#packageKeyword").val();
	var url = "./jd?sid=" + sid + "&cmd=CONSOLE_APPSTORE_SOLUTIONPACKAGE&storeSid=" + appStore_sessionId + "&packageName=" + packageKeyword + "&isSolution=" + isSolution;
	$.ajax({
		type: "GET",
		url: encodeURI(encodeURI(url)),
		success: function (msg) {
			if (msg.result == "ok") {
				var html = "";
				spList = msg.data.data;
				for (var i = 0; i < spList.length; i++) {
					var obj = spList[i];
					html += "<tr id='" + obj.spId + "'>"
						+ "	<td><span class='text-overflow' style='width: 133px; line-height: 32px; border: none;' awsui-qtip='" + obj.spName + "'>" + obj.spName + "</span></td>"
						+ "	<td><span class='text-overflow' style='width: 248px; line-height: 32px; border: none;' awsui-qtip='" + obj.spValue + "'>" + obj.spValue + "</span></td>"
						+ "	<td style='text-align: center; width: 94px;'>" + obj.appSize + "</td>"
						// + "	<td style='text-align: right; white-space: nowrap;'>" + "￥" + obj.price + "</td>"
						+ "	<td style='text-align: right; white-space: nowrap;'>" + 天试用 + "</td>"
						+ "	<td style='text-align: center; width: 114px;'><button type='button' class='button blue' onclick='openInstallPackageDialog(\"" + obj.spId + "\");'>" + 打开 + "</button></td>"
						+ "</tr>";
				}
				$("#packagesMsgContext tbody").html(html);
			} else {
				$.simpleAlert(msg.msg);
			}
		}
	});
}

//打开安装解决方案包dialog
function openInstallPackageDialog(id) {
	var apps;
	var index = -1;
	for (var i = 0; i < spList.length; i++) {
		if (id == spList[i].spId) {
			apps = spList[i].items;
			index = i;
			break;
		}
	}
	$("#packageAppsMsgContext").empty();
	if (apps) {
		$("#totalNum").html(apps.length);
		spAppList = apps;
	}
	//查询方案包中包含的app
	$.ajax({
		type: "POST",
		url: "./jd?sid=" + sid + "&cmd=CONSOLE_APPSTORE_SOLUTIONPACKAGE_GETAPPS",
		data: {
			spId: id,
			appList: json2String(apps),
			isSolution: isSolution
		},
		success: function (msg) {
			var installable = true;
			var installing = false;
			var installed = true;
			var successNum = 0;
			var errNum = 0;
			if (msg.result == "ok") {
				if (msg.data.installingSpId == id) {
					$("#app_list").css({"height": "350px"});
					$("#packageAppsMsgContext").css({"height": "310px"});
					$("#progress").show();
					installing = true;
					beginAjaxScanSp();
				} else {
					$("#app_list").css({"height": "410px"});
					$("#packageAppsMsgContext").css({"height": "370px"});
					$("#progress").hide();
					if (msg.data.installingSpId != "") {
						installable = false;
						updateProgressInfo(0, 0, 0);
					} else {
						updateProgressInfo(0, 0, 0);
					}
				}
				var html = "";
				var appList = msg.data.appList;
				spList[index].items = appList;
				for (var i = 0; i < appList.length; i++) {
					var app = appList[i];
					var blockHmtl = "";
					//安装试用
					if (app.state == "try") {
						installed = false;
						blockHmtl += "<div id='" + app.productId + "btnContentSp' appstate='try' style='display: inline-block; float: left; line-height: 64px; vertical-align: middle; height: 64px;text-align: center;'>";
						//如果状态处于失败状态，则显示重试按钮
						if (app.loadStatus == "loderr" || app.loadStatus == "insterr" || app.loadStatus == "uperr") {
							errNum++;
							blockHmtl += "<span class='button apperror' id='" + app.productId + "sp_btn' style='width:50px;background:#eb5515;border-color:#eb5515;color:#ffffff;' onclick=\"downAppAndOperate('" + app.productId + "','try');\" id='" + app.productId + "sp_btn' title='" + app.loadErrMsg + "'>" + 重试 + "</span>";
							blockHmtl += "<div  class='appstore_progress appstore_probar' id='" + app.productId + "sp_progress'><span  class='bar_span'></span><span  class='bar_span_msg'>1%</span></div>";
						} else {
							if (app.loadStatus == "loding") {
								//启动扫描
								beginAjaxScanApp();
								blockHmtl += "<div  class='appstore_progress appstore_probar' style='display:block;' id='" + app.productId + "sp_progress'><span  class='bar_span'></span><span  class='bar_span_msg' style='top: -43px;'></span></div>";
								//如果处于正在安装状态
							} else if (app.loadStatus == "insting" || app.loadStatus == "uping") {
								//启动扫描
								beginAjaxScanApp();
								blockHmtl += "<div  class='appstore_progress' style='display:block;'><span  class='bar_span_msg' style='top:-17px;'>" + 正在安装 + "...</span></div>";
							} else {
								blockHmtl += "<span id='" + app.productId + "sp_btn'></span>";
								blockHmtl += "<div  class='appstore_progress appstore_probar'  id='" + app.productId + "sp_progress'><span  class='bar_span'></span><span  class='bar_span_msg' style='top: -43px;'>1%</span></div>";
							}
							//如果处于正在下载的状态，显示进度条，还要启动扫描
						}
						//免费
					} else if (app.state == "free") {
						installed = false;
						blockHmtl += "<div id='" + app.productId + "btnContentSp' appstate='free' style='display: inline-block; float: left; line-height: 64px; vertical-align: middle;text-align: center;'>";
						if (app.loadStatus == "loderr" || app.loadStatus == "insterr" || app.loadStatus == "uperr") {
							errNum++;
							blockHmtl += "<span class='button apperror' id='" + app.productId + "sp_btn' style='width:50px;background:#eb5515;border-color:#eb5515;color:#ffffff;' onclick=\"downAppAndOperate('" + app.productId + "','free');\" id='" + app.productId + "sp_btn' title='" + app.loadErrMsg + "'>" + 重试 + "</span>";
							blockHmtl += "<div  class='appstore_progress appstore_probar'  id='" + app.productId + "sp_progress'><span  class='bar_span'></span><span  class='bar_span_msg' style='top: -43px;'>1%</span></div>";
						} else {
							//如果处于正在下载的状态，显示进度条
							if (app.loadStatus == "loding") {
								//启动扫描
								beginAjaxScanApp();
								blockHmtl += "<div  class='appstore_progress appstore_probar' style='display:block' id='" + app.productId + "sp_progress'><span  class='bar_span'></span><span  class='bar_span_msg' style='top: -43px;'></span></div>";
								//如果处于正在安装状态
							} else if (app.loadStatus == "insting" || app.loadStatus == "uping") {
								//启动扫描
								beginAjaxScanApp();
								blockHmtl += "<div  class='appstore_progress' style='display:block;width:70px;border-right:1px solid #ffffff;'><span  class='bar_span_msg' style='top:-17px;'>" + 正在安装 + "...</span></div>";
							} else {
								blockHmtl += "<span id='" + app.productId + "sp_btn'></span>";
								blockHmtl += "<div  class='appstore_progress appstore_probar'  id='" + app.productId + "sp_progress'><span  class='bar_span'></span><span  class='bar_span_msg' style='top: -43px;'>1%</span></div>";
							}
						}
						//已经是最新
					} else if (app.state == "newest") {
						successNum++;
						blockHmtl += "<div id='" + app.productId + "btnContentSp' appstate='newest' style='display: inline-block; float: left; line-height: 64px; vertical-align: middle;text-align: center;'>";
						blockHmtl += "<img style='widht:32px;height:32px;margin-left:30px;' src='../apps/_bpm.platform/img/appstore/tick32x32.png' title='" + 已安装 + "'  />";
						//升级
					} else if (app.state == "upgrade") {
						installed = false;
						blockHmtl += "<div id='" + app.productId + "btnContentSp' appstate='upgrade'  style='display: inline-block; float: left; line-height: 64px; vertical-align: middle;text-align: center;'>";
						if (app.loadStatus == "loderr" || app.loadStatus == "insterr" || app.loadStatus == "uperr") {
							errNum++;
							blockHmtl += "<span class='button apperror' id='" + app.productId + "sp_btn' style='width:50px;background:#eb5515;border-color:#eb5515;color:#ffffff;' onclick=\"downAppAndOperate('" + app.productId + "','upgrade','" + app.appId + "',this);\" id='" + app.productId + "sp_btn' title='" + app.loadErrMsg + "'>" + 重试 + "</span>";
							blockHmtl += "<div  class='appstore_progress' id='" + app.productId + "sp_progress'><span  class='bar_span'></span><span  class='bar_span_msg' style='top: -43px;'>1%</span></div>";
						} else {
							//如果处于正在下载的状态，显示进度条
							if (app.loadStatus == "loding") {
								//启动扫描
								beginAjaxScanApp();
								blockHmtl += "<div  class='appstore_progress appstore_probar' style='display:block;' id='" + app.productId + "sp_progress'><span  class='bar_span'></span><span  class='bar_span_msg' style='top: -43px;'></span></div>";
								//如果处于正在安装状态
							} else if (app.loadStatus == "insting" || app.loadStatus == "uping") {
								//启动扫描
								beginAjaxScanApp();
								blockHmtl += "<div  class='appstore_progress' style='display:block;'><span  class='bar_span_msg' style='top:-17px;'>" + 正在安装 + "...</span></div>";
							} else {
								blockHmtl += "<span id='" + app.productId + "sp_btn'></span>";
								blockHmtl += "<div  class='appstore_progress appstore_probar'  id='" + app.productId + "sp_progress'><span  class='bar_span'></span><span  class='bar_span_msg' style='top: -43px;'>1%</span></div>";
							}
						}
					} else if (app.state.indexOf("env") == 0) {
						var evnErr = app.state.substring(3);
						// blockHmtl += "<div class='appstore-app-block-btn' id='" + app.productId + "btnContent' appstate='env' >";
						// blockHmtl += "<span class='button apperror' id='" + app.productId + "btn' style='width:50px;border:transparent;color:#ffffff;' id='" + app.productId + "btn'><img src='../commons/img/alert1_64.png' title='" + evnErr + "' width='32px'/></span>";
						blockHmtl += "<div id='" + app.productId + "btnContentSp' appstate='newest' style='display: inline-block; float: left; line-height: 64px; vertical-align: middle;text-align: center;'>";
						blockHmtl += "<img style='widht:32px;height:32px;margin-left:30px;' src='../commons/img/alert1_64.png' title='" + evnErr + "'  />";
					} else {
						blockHmtl += "<div id='" + app.productId + "btnContentSp' appstate='other' style='display: inline-block; float: left; line-height: 64px; vertical-align: middle;text-align: center;' >";
						blockHmtl += "<div style='width:80px;'></div>";
					}
					blockHmtl += "</div>";
					//区分app类型为Web、Android或是iOS
					var osTypeIcon = "<div style='width: 15px; height: 15px; float : left; position: relative; top :-10px; left :5px;'>";
					if (app.osType == "Android") {
						osTypeIcon += "<img style='width: 15px;' src='../commons/img/mobile-android.png' class='app-mobile-android' awsui-qtip='Android" + 应用 + "'>";
					} else if (app.osType == "iOS") {
						osTypeIcon += "<img style='width: 15px;' src='../commons/img/mobile-ios.png' class='app-mobile-ios' awsui-qtip='IOS" + 应用 + "'>";
					}
					osTypeIcon += "</div>";
					var price = app.pricing * 24 * 365;
					var yearPrice = "";
					var fixNumber = function (number, fractionDigits) {
						with (Math) {
							return round(number * pow(10, fractionDigits)) / pow(10, fractionDigits);
						}
					};
					if (app.pricing == "0.00") {
						yearPrice = 免费;
					} else {
						// if (msg.data.isPaaSCloud) {
						// 	yearPrice = "￥" + fixNumber(price, 2) + 元 + "/" + 年;
						// } else {
						// 	yearPrice = "￥" + app.pdPricing + 元 + "/" + 安装版;
						// }
						if (app.state == "newest") {
							yearPrice = 已订阅;
						} else {
							yearPrice = 天试用;
						}
					}
					html += "<div class='appstore-app-front' style='width:100%; float: left; padding: 10px 0px; border-bottom: solid 1px rgb(217, 217, 217);'>";
					html += osTypeIcon;
					html += "	<div style=''>";
					html += "		<div style='display: inline-block; float: left; line-height: 64px; vertical-align: middle;text-align: center;'>";
					html += "			<a target='_blank' href='" + appstore_hosturl + "/apps?jsessionid=" + appStore_sessionId + "#type=detail?appId=" + app.appId + "'>";
					if (app.iconFontColor != "" && app.iconFontCode != "") {
						html += "			<div style='background: " + app.iconFontColor + ";width: 50px;height: 50px;border-radius: 50%;text-align: center;margin-top: 10px;'>";
						html += "				<i class='awsui-iconfont' style='font-size: 30px;line-height: 50px;color: #ffffff;'>" + app.iconFontCode + "</i>";
						html += "			</div>";
					} else {
						html += "			<img alt='' style='width: 50px;' src='" + app.banner3 + "' />";
					}
					// html += "				<img alt='' style='width: 50px;' src='" + app.banner3 + "' />";
					html += "			</a>";
					html += "		</div>";
					html += "		<div style='width: 280px; display: inline-block; float: left; padding: 0px 10px;'>";
					html += "			<div alt='" + app.appName + "' style='font-size: 18px; padding-bottom: 5px;'>";
					html += "				<a target='_blank' class='appstore-app-block-title-a' href='" + appstore_hosturl + "/apps?jsessionid=" + appStore_sessionId + "#type=detail?appId=" + app.appId + "'>";
					html += app.appName;
					if (app.mouldType == "1") {
						html += "<span style='background-color: #ffdeb9;color: #feaf52;border-radius: 30px;padding: 0 8px;margin-left: 5px;font-size: 12px;'>模板</span>"
					}
					html += "				</a>";
					html += "			</div>";
					html += "			<div>";
					html += "				<a target='_blank' class='appstore-app-block-intro-a' awsui-qtip='" + app.description + "' href='" + appstore_hosturl + "/apps?jsessionid=" + appStore_sessionId + "#type=detail?appId=" + app.appId + "'>";
					html += app.overView;
					html += "				</a>";
					html += "			</div>";
					html += "		</div>";
					html += "		<div style='width: 100px; float: left; padding: 0px 15px 0px 0px; text-align: right; line-height: 64px; vertical-align: middle;text-align: center;white-space: nowrap;'>" + yearPrice + "</div>";
					html += blockHmtl;
					html += "	</div>";
					html += "</div>";
					;
				}
				$("#packageAppsMsgContext").html(html);
			}
			disableAll("wizard-dig");
			var buttons = [];
			// 如果是非实施商，或者其他包在安装，或者所有app都已经安装，则不显示安装
			if (isSolution == "no" || !installable || installed) {
				buttons = [
					{
						text: 关闭, handler: function () {
							$("#packageContentDialog").dialog("close");
						}
					}
				];
			} else {
				buttons = [
					{
						text: 安装, cls: "blue", handler: function () {
							disableAll("packageContentDialog");
							var cancelButton = "<button id=\"cancelButton\" type=\"button\" class=\"button red\" onclick=\"cancelPackageLoad('" + id + "')\">" + 取消 + "</button>";
							if ($("#packageContentDialog").find("#cancelButton").length == 0) {
								$("#packageContentDialog div.dlg-button").prepend(cancelButton);
							}
							$("#app_list").css({"height": "350px"});
							$("#packageAppsMsgContext").css({"height": "310px"});
							$("#progress").show();
							installSolutionPackage(id, spList[index].items, function (errNum) {
//								var totalNum = parseInt($("#totalNum").html());
//								var successNum = parseInt($("#successNum").html());
//								var errNum = parseInt($("#errNum").html());
								//将扫描是否开始改为false
								isThreadBegin = false;
								enableAll("packageContentDialog");
								if (errNum == 0) {
									$("#packageContentDialog").find("#cancelButton").remove();
									$("#packageContentDialog").find("button.blue").remove();
									$.simpleAlert(安装成功, "ok", {
										callback: function () {
											//$("#packageContentDialog").dialog("close");
										}
									});
								}
							});
						}
					},
					{
						text: 关闭, handler: function () {
							$("#packageContentDialog").dialog("close");
						}
					}
				];
			}
			$("#packageContentDialog").dialog({
				model: false,
				draggable: true,
				buttons: buttons,
				onClose: function () {
					enableAll("wizard-dig");
				}
			});
			if (installing) {
				disableAll("packageContentDialog");
				var cancelButton = "<button id=\"cancelButton\" type=\"button\" class=\"button red\" onclick=\"cancelPackageLoad('" + id + "')\">" + 取消 + "</button>";
				$("#packageContentDialog div.dlg-button").prepend(cancelButton);
			}
		}
	});
}

//安装app解决方案包
function installSolutionPackage(spId, apps, callback) {
	beginAjaxScanSp();
	$.ajax({
		type: "POST",
		url: "./jd?sid=" + sid + "&cmd=CONSOLE_APPSTORE_SOLUTIONPACKAGE_INSTALL",
		data: {
			storeSid: appStore_sessionId,
			spId: spId,
			appList: json2String(apps)
		},
		success: function (msg) {
			if (msg.result == "ok") {
				if (callback) {
					setTimeout(callback(msg.data.errNum), 2000);
				}
			} else {
				enableAll("packageContentDialog");
				$("#packageContentDialog #cancelButton").remove();
			}
		}
	});
}

function beginAjaxScanSp() {
	sacnzerotime = 0;
	//如果扫描未开启则开启扫描
	if (!isThreadBegin) {
		isThreadBegin = true;
		//updateProgressInfo(0, 0, 0);
		//循环执行，每隔1秒执行一次
		sacantimeid = setInterval("ajaxScanSp()", 1000);
	}
}

function ajaxScanSp() {
	var urlstr = "./jd?sid=" + sid + "&cmd=CONSOLE_APPSTORE_SACNSPDOWNOPERATE&random=" + Math.random();
	$.ajax({
		type: "GET",
		url: urlstr,
		success: function (msg) {
			var installSpId = msg.data.spId;
			var spPersent = msg.data.spPersent;
			var successNum = msg.data.successNum;
			var errNum = msg.data.errNum;
			var loglist = msg.data.appLog;
			handleLogList(loglist);
			updateProgressInfo(spPersent, successNum, errNum);
			//超过3次没有正在进行中的操作，则停止扫描
			if (sacnzerotime > 3) {
				if (sacantimeid) {
					window.clearInterval(sacantimeid);
					//将扫描是否开始改为false
					isThreadBegin = false;
				}
			}
		}
	});
}

function json2String(obj) {
	var THIS = this;
	switch (typeof (obj)) {
		case 'string':
			return '"' + obj.replace(/(["\\])/g, '\\$1') + '"';
		case 'array':
			return '[' + obj.map(THIS.json2String).join(',') + ']';
		case 'object':
			if (obj instanceof Array || Object.prototype.toString.call(obj) === '[object Array]') {
				var strArr = [];
				var len = obj.length;
				for (var i = 0; i < len; i++) {
					strArr.push(THIS.json2String(obj[i]));
				}
				return '[' + strArr.join(',') + ']';
			} else if (obj == null) {
				return 'null';
			} else {
				var string = [];
				for (var property in obj) string.push(THIS.json2String(property) + ':' + THIS.json2String(obj[property]));
				return '{' + string.join(',') + '}';
			}
		case 'number':
			return obj;
		case false:
			return obj;
		case 'function':
			return obj.toString();
	}
}

//更新安装进度条
function updateProgressInfo(percent, successNum, errNum) {
	if (percent == -1) {
		percent = 0;
	}
	$("#progress_percent").attr("awsui-qtip", percent + "%");
	$("#successNum").html(successNum);
	$("#errNum").html(errNum);
	var $targetElem = $("#progress_bar");
	$targetElem.removeClass("has-transition");
	var barWidth = 0;
	if (percent > 0) {
		$targetElem.addClass("has-transition");
		if ($targetElem.parent().width() > 0) {
			barWidth = $targetElem.parent().width() * percent / 100;
		} else {
			barWidth = 600 * percent / 100;
		}
	}
	$targetElem.css('width', barWidth + "px");
	setTimeout(function () {
		$targetElem.width();
	}, 500);
	if (percent == 100) {
		enableAll("packageContentDialog");
		//停止扫描
		window.clearInterval(sacantimeid);
	}
}

function cancelPackageLoad(spId) {
	$.ajax({
		type: "POST",
		url: "./jd?sid=" + sid + "&cmd=CONSOLE_APPSTORE_CANCELPACKAGELOAD",
		data: {
			spId: spId,
			appList: json2String(spAppList)
		},
		success: function (msg) {
			if (msg.result == "ok") {
				enableAll("packageContentDialog");
				$("#packageContentDialog #cancelButton").remove();
				var logs = msg.data.logs;
				for (var i = 0; i < logs.length; i++) {
					var logobj = logs[i];
					if (logobj.status == "loding" || logobj.status == "cancel" || logobj.status == "uping") {
						var productid = logobj.productId;
						$("#" + productid + "btnContent").empty();
						//试用
						if (logobj.operateType == "try") {
							$("#" + productid + "btnContent").html("<span class='button blue' style='width:50px;' onclick=\"downAppAndOperate('" + productid + "','try');\" id='" + productid + "btn'>" + 试用 + "</span>");
							$("#" + productid + "btnContent").append("<div class='appstore_progress appstore_probar'  id='" + productid + "progress'><span  class='bar_span'></span><span  class='bar_span_msg' style='top: -43px;'>1%</span></div><img class='cancelimg' id='" + productid + "cancel' src='../apps/_bpm.platform/img/appstore/cancel25x26.png' onclick=\"canceldown('" + productid + "')\" title='" + 取消 + "' />");
							$("#" + productid + "btnContentSp").html("<span id='" + productid + "sp_btn'></span>");
							$("#" + productid + "btnContentSp").append("<div class='appstore_progress appstore_probar'  id='" + productid + "sp_progress'><span  class='bar_span'></span><span  class='bar_span_msg' style='top: -43px;'>1%</span></div>");
						} else if (logobj.operateType == "free") {
							$("#" + productid + "btnContent").html("<span class='button blue' style='width:50px;' onclick=\"downAppAndOperate('" + productid + "','free');\" id='" + productid + "btn'>" + 免费 + "</span>");
							$("#" + productid + "btnContent").append("<div  class='appstore_progress appstore_probar'  id='" + productid + "progress'><span  class='bar_span'></span><span  class='bar_span_msg' style='top: -43px;'>1%</span></div><img class='cancelimg' id='" + productid + "cancel' src='../apps/_bpm.platform/img/appstore/cancel25x26.png' onclick=\"canceldown('" + productid + "')\" title='" + 取消 + "' />");
							$("#" + productid + "btnContentSp").html("<span id='" + productid + "sp_btn'></span>");
							$("#" + productid + "btnContentSp").append("<div  class='appstore_progress appstore_probar'  id='" + productid + "sp_progress'><span class='bar_span'></span><span  class='bar_span_msg' style='top: -43px;'>1%</span></div>");
						} else {
							$("#" + productid + "btnContent").html("<span class='button blue' style='width:50px;background:#fc7400;border-color:#fc7400;' onclick=\"downAppAndOperate('" + productid + "','upgrade');\" id='" + productid + "btn'>" + 升级 + "</span>");
							$("#" + productid + "btnContent").append("<div  class='appstore_progress appstore_probar'  id='" + productid + "progress'><span  class='bar_span'></span><span  class='bar_span_msg' style='top: -43px;'>1%</span></div><img class='cancelimg' id='" + productid + "cancel' src='../apps/_bpm.platform/img/appstore/cancel25x26.png' onclick=\"canceldown('" + productid + "')\" title='" + 取消 + "' />");
							$("#" + productid + "btnContentSp").html("<span id='" + productid + "sp_btn'></span>");
							$("#" + productid + "btnContentSp").append("<div class='appstore_progress appstore_probar' id='" + productid + "sp_progress'><span  class='bar_span'></span><span  class='bar_span_msg' style='top: -43px;'>1%</span></div>");
						}
					}
				}
			} else {
				enableAll("packageContentDialog");
			}
		}
	});
}
