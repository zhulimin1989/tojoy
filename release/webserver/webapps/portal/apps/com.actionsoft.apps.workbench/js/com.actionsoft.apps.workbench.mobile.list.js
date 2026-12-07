var count = 10;
mui.init({
	pullRefresh : {
		container : '#dataList',
		up : {
			contentrefresh : '正在加载...',
			callback : pullupRefresh
		}
	}
});
$(document).ready(function() {
	$("#search-title").css('width', $(window).width() - 102);
	$("#home-icon").off('click').on('click', function() {
		window.location.href = window.location.href;
	});
	$("#search-icon").off('click').on('click', function() {
		searchTaskList($("#search-title").val());
		if ($("#search-title").val() != '') {
			//$("#search-icon").hide();
			//$("#cancel-icon").show();
		}
	});
	$("#cancel-icon").off('click').on('click', function() {
		$("#search-title").val("");
		searchTaskList("");
		$("#search-icon").show();
		$("#cancel-icon").hide();
	});
	$("#delete-icon").off('click').on('click', function() {
		var selectList = getCheckTaskList();
		$.ajax({
			type : "post", //使用get方法访问后台
			dataType : "json", //返回json格式的数据
			url : "../r/jd", //要访问的后台地址
			data : "cmd=com.actionsoft.apps.workbench_task_remove&sid=" + $("#sid").val() + "&ids=" + selectList, //要发送的数据
			success : function(msg) {//msg为返回的数据，在这里做数据绑定
				$("#delete-icon").hide();
				$("#search-icon").show();
				$("#cancel-icon").hide();
				$("#search-input").show();
				searchTaskList($("#search-title").val());
			}
		});
	});
	$(".task-head-photo").each(function(i, v) {
		$(v).off('tap').on('tap', function() {
			var taskInstId = $(this).attr("taskInstId");
			chooseDeleteTask(taskInstId);
		});
	});
	$(".mui-media-body").each(function(i, v) {
		$(v).off('tap').on('tap', function() {
			openMobileTask($(this).attr("url"));
		});
	});
});

function getCheckTaskList() {
	var x = "";
	$("input[name='taskids']").each(function(i, v) {
		if (v.checked) {
			x = (x + " " + v.value);
		}
	});
	if (x != '') {
		var arr = x.split(' ');
		arr.shift();
		// 去除第一个空格
		x = arr.join(' ');
	}
	return x;
}

/**
 * 上拉加载具体业务实现
 */
function pullupRefresh() {
	searchTaskList($("#search-title").val(), 'up');
}

function searchTaskList(title, up) {
	if (up == undefined) {
		count = 0;
	}
	$.ajax({
		type : "post", //使用get方法访问后台
		dataType : "json", //返回json格式的数据
		url : "../r/jd", //要访问的后台地址
		data : "cmd=com.actionsoft.apps.workbench_mobile_listdata&sid=" + $("#sid").val() + "&title=" + title + "&start=" + count + "&listType=" + $("#listType").val(), //要发送的数据
		//complete :function(){$("#load").hide();},//AJAX请求完成时隐藏loading提示
		success : function(msg) {//msg为返回的数据，在这里做数据绑定
			if (up) {
				count = count + 10;
				mui('#dataList').pullRefresh().endPullupToRefresh((msg.data.isEnd));
				//参数为true代表没有更多数据了。
				$(".mui-table-view").append(msg.data.taskListHtml);
			} else {
				count = 10;
				mui('#dataList').pullRefresh().endPullupToRefresh(false);
				if (msg.data.taskListHtml == '') {
					$(".mui-table-view").html("<div class='mui-pull-caption mui-pull-caption-nomore' style='height:40px;line-height:40px;text-align:center;width:100%;' >没有更多数据了</div>");
				} else {
					$(".mui-table-view").html(msg.data.taskListHtml);
				}
			}
			$(".task-head-photo").each(function(i, v) {
				$(v).off('tap').on('tap', function() {
					var taskInstId = $(this).attr("taskInstId");
					chooseDeleteTask(taskInstId);
				});
			});
			$(".mui-media-body").each(function(i, v) {
				$(v).off('tap').on('tap', function() {
					openMobileTask($(this).attr("url"));
				});
			});
		}
	});
}

function chooseDeleteTask(taskInstId) {
	if ($("#listType").val() != 'draft') {
		return false;
	}
	var obj = $("input[value='" + taskInstId + "']");
	if (obj.hasClass("is-delete")) {
		if (obj.prop("checked")) {
			$("#" + taskInstId + "_img").show();
			$("#" + taskInstId + "_choose").hide();
			obj.prop("checked", false);
		} else {
			obj.prop("checked", true);
			$("#" + taskInstId + "_img").hide();
			$("#" + taskInstId + "_choose").show();
		}
	}
	if ($("input[name='taskids']:checked").length > 0) {
		$("#delete-icon").show();
		$("#search-icon").hide();
		$("#cancel-icon").hide();
		$("#search-input").hide();
	} else {
		$("#delete-icon").hide();
		$("#search-icon").show();
		$("#cancel-icon").hide();
		$("#search-input").show();
	}
	return false;
}

function openMobileTask(url) {
	setCookie("mobile-weixin-list-mobile", $("#listType").val());
	window.location.href = url;
}
/**
 * 设置Cookie
 */
function setCookie(cookieName, cookieValue, expires, path, domain, secure) {
	var Days = 30;
	var exp = new Date();
	exp.setTime(exp.getTime() + Days * 24 * 60 * 60 * 1000);
	document.cookie = cookieName + "=" + escape(cookieValue) + ";expires=" + exp.toGMTString();
}

/**
 * 获取Cookie
 * @param {Object} cookieName
 */
function getCookie(cookieName) {
	if (document.cookie != '') {
		var cookieNames = document.cookie.split(';');
		for ( i = 0; i < cookieNames.length; i++) {
			if (cookieNames[i].indexOf(cookieName) > -1) {
				return unescape(cookieNames[i].split('=')[1]);
			}
		}
	}
}