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
function getAllBatchHS(type){
	if(type == "show"){
		$("#get-all-batch").show();
		$("#mobile_search").css('margin-left','0px');
	}else{
		$("#get-all-batch").hide();
		$("#mobile_search").css('margin-left','68px');
	}
}
$(document).ready(function () {
	var todoNum = 0;
	if ($("#dataList .mui-scroll ul").length > 0) {
		todoNum = $("#dataList ul li").length;
	}
	// $("#todo .mui-tab-label").html("待办任务(" + todoNum + ")");
	var listType = $("#listType").val();
	if (listType == "todo") {
		getAllBatchHS("show");
	} else {
		getAllBatchHS("hide");
	}
	if (isNullData) {
		$(".nodata").show();
	}
	$("#home-icon").off('click').on('click', function () {
		//window.location.href = window.location.href;
		window.location.replace("./w?sid=" + $("#sid").val() + "&cmd=com.actionsoft.apps.workbench_mobile_h5_home_page");
	});
	$("#search-icon").off('click').on('click', function () {
		searchTaskList($("#search-title").val());
		if ($("#search-title").val() != '') {
			//$("#search-icon").hide();
			//$("#cancel-icon").show();
		}
	});
	$("#search-title").on('keydown', function (e) {
		if(e.which == 13){
			searchTaskList($("#search-title").val());
			$(this).blur();
			e.preventDefault();
		}
	});

	$(".task-head-photo").each(function(i, v) {
		$(v).off('tap').on('tap', function() {
			var taskInstId = $(this).attr("taskInstId");
			chooseDeleteTask(taskInstId);
		});
	});
	$(".mui-media-body").each(function (i, v) {
		$(v).off('tap').on('tap', function () {
			openMobileTask($(this).attr("url"), $(this).attr("processInstId"));
			if ($("#listType").val() == "unreadNotice") {
				$(v).parent().parent().remove();
			}
		});
	});
	deleteItem();
	//点击提交办理
	batchComplete();
	//点击批量办理
	$("#get-all-batch").off('click').on('click', function () {
		var batchCompleteCount = 0;
		$(".mui-table-view-chevron li.mui-media input[name='taskids']").each(function(){
			if ($(this).hasClass("is-batchComplete")) {
				batchCompleteCount++;
				//.prop("checked")
				$(this).prop("checked", true);
				var taskInstId =  $(this).val();
				$("#" + taskInstId + "_img").hide();
				$("#" + taskInstId + "_choose").show();
			}
		})
		if(batchCompleteCount > 1){
			getAllBatchHS("hide")
			$("#search-icon").hide();
			$("#cancel-icon").hide();
			$("#search-input").hide();
			$(".isBatchToolBar").show();
			$(".ischeckedcount").show();
			$(".ischeckedcount").text(batchCompleteCount);
		}else if(batchCompleteCount<=1) {
			$.simpleAlert(batchCompleteCount==1 ? "请选择2条以上的任务办理" : "当前列表无可批量办理数据");
		}
		batchComplete();

	});

	//全选
	$(".isBatchToolBar").off('click').on('click', function () {
		//暂时不支持反选
		var  ischeckedcount = 0;
		var length = $(".mui-table-view-chevron li.mui-media input[name='taskids']").length - 1;
		var checkState = $("#isBatchCheckAll").attr("selectTag");
		if(checkState=="true"){
			$(".mui-table-view-chevron li.mui-media input[name='taskids']").each(function(){
				var state =$(this).prop("checked");
				if ($(this).hasClass("is-batchComplete")) {
					$(this).prop("checked", false);
					var taskInstId =  $(this).val();
					$("#" + taskInstId + "_img").show();
					$("#" + taskInstId + "_choose").hide();
				}
				$(".ischeckedcount").hide();
			})
			$("#isBatchCheckAll").attr("selectTag","false");
		}
		else {
			$(".mui-table-view-chevron li.mui-media input[name='taskids']").each(function(){
				var state =$(this).prop("checked");
				if($(this).hasClass("is-batchComplete")) {
					ischeckedcount++;
					$(this).prop("checked", true);
					var taskInstId =  $(this).val();
					$("#" + taskInstId + "_img").hide();
					$("#" + taskInstId + "_choose").show();
				}
				if(ischeckedcount>0){
					$(".ischeckedcount").show();
					$(".ischeckedcount").text(ischeckedcount);
				}else {
					$(".ischeckedcount").hide();
				}
			})
			$("#isBatchCheckAll").attr("selectTag","true");
		}

	})
	/*$("#delete-icon").off('click').on('click', function () {
		var btnArray = ["取消", "确认"];
		mui.confirm('确认删除所选流程？', '', btnArray, function (e) {
			if (e.index == 1) {
				var selectList = getCheckTaskList();
				$.ajax({
					type: "post", //使用get方法访问后台
					dataType: "json", //返回json格式的数据
					url: "../r/jd", //要访问的后台地址
					data: "cmd=com.actionsoft.apps.workbench_task_remove&sid=" + $("#sid").val() + "&ids=" + selectList, //要发送的数据
					success: function (msg) {//msg为返回的数据，在这里做数据绑定
					}
				});
			} else {
				$('.task-head-photo .headicon').show();
				$('.task-head-photo .is-choose').hide();
			}
			$("#delete-icon").hide();
			$("#search-icon").show();
			$("#cancel-icon").hide();
			$("#search-input").show();
			searchTaskList($("#search-title").val());
		});
	});*/
});
function deleteItem() {
	$("#delete-icon").off('click').on('click', function () {
		var btnArray = ["取消", "确认"];
		mui.confirm('确认删除所选流程？', '', btnArray, function (e) {
			if (e.index == 1) {
				var selectList = getCheckTaskList();
				$.ajax({
					type: "post", //使用get方法访问后台
					dataType: "json", //返回json格式的数据
					url: "../r/jd", //要访问的后台地址
					data: "cmd=com.actionsoft.apps.workbench_task_remove&sid=" + $("#sid").val() + "&ids=" + selectList, //要发送的数据
					success: function (msg) {//msg为返回的数据，在这里做数据绑定
						 //todo reload
						var cmd = "com.actionsoft.apps.workbench_mobile_h5_list_page";
						window.location.href = "./w?sid="+$("#sid").val()+"&cmd="+cmd+"&listType=todo&displayNav=show";
					}
				});
			} else {
				$('.task-head-photo .headicon').show();
				$('.task-head-photo .is-choose').hide();
			}
			$("#delete-icon").hide();
			$("#search-icon").show();
			$("#cancel-icon").hide();
			$("#search-input").show();
			searchTaskList($("#search-title").val());
		});
	});
}
function batchComplete(){
	//点击提交办理
	$("#isBatchComplete").off('click').on('click', function () {
		var taskIds = [];
		var taskIdstr = "";
		var batchCompleteCount = 0;
		$("input[name='taskids']:checked").each(function () {
			var taskid = $(this).val();
			if ($(this).is(":checked")) {
				batchCompleteCount++;
				taskIdstr = taskIdstr+ ","+taskid;
				taskIds.push(taskid);
			}
		});
		if(batchCompleteCount>0){
			if (taskIdstr != '') {
				var arr = taskIdstr.split(',');
				arr.shift();
				// 去除第一个空格
				taskIdstr = arr.join(',');
			}
			batchCompletePage(taskIdstr);
		}else {

			$.simpleAlert("无可批量处理任务", "warning",10);
			return false;
			//$.simpleAlert("无可批量处理任务", "warning",10);
		}
	});
}
function batchCompletePage(taskIds) {
	var  cmd="com.actionsoft.apps.workbench_mobile_h5_batch";
	window.location = "./w?sid="+$("#sid").val()+"&cmd="+cmd+"&taskIds="+taskIds;
}
function getCheckTaskList() {
	var x = "";
	$("input[name='taskids']").each(function (i, v) {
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

function pulldownRefresh() {
	searchTaskList($("#search-title").val());
	//mui('#dataList').pullRefresh().endPulldownToRefresh(); //refresh completed
}

/**
 * 上拉加载具体业务实现
 */
function pullupRefresh() {
	searchTaskList($("#search-title").val(), 'up');
}

function searchTaskList(title, up) {
	$(".nodata").hide();
	//阻止下拉刷新
	$(".nodata").off("touchstart touchmove scroll scrollstart tap").on("touchstart touchmove scroll scrollstart tap",function(e){return false;})
	if (up == undefined) {
		count = 0;
	}
	$.ajax({
		type : "post", //使用get方法访问后台
		dataType : "json", //返回json格式的数据
		url : "../r/jd", //要访问的后台地址
		data : "cmd=com.actionsoft.apps.workbench_mobile_h5_listdata&sid=" + $("#sid").val() + "&title=" + title + "&start=" + count + "&listType=" + $("#listType").val()+"&PCmenuID="+PCmenuID, //要发送的数据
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
					//$(".mui-table-view").html("<div class='mui-pull-caption mui-pull-caption-nomore' style='height:40px;line-height:40px;text-align:center;width:100%;' >没有更多数据了</div>");
					$(".nodata").show();
				} else {
					$(".mui-table-view").html(msg.data.taskListHtml);
				}
			}
			var todoNum = 0;
			if ($("#dataList .mui-scroll ul").length > 0) {
				todoNum = $("#dataList ul li").length;
			}
			// $("#todo .mui-tab-label").html("待办任务(" + todoNum + ")");
			$(".task-head-photo").each(function (i, v) {
				$(v).off('tap').on('tap', function () {
					var taskInstId = $(this).attr("taskInstId");
					chooseDeleteTask(taskInstId);
				});
			});
			$(".mui-media-body").each(function (i, v) {
				$(v).off('tap').on('tap', function () {
					openMobileTask($(this).attr("url"), $(this).attr("processInstId"));
				});
			});
		}
	});
}

function chooseDeleteTask(taskInstId) {
	var obj = $("input[value='" + taskInstId + "']");
	var listType = $("#listType").val();
	if(listType=="todo"){
		var length = $(".mui-table-view-chevron li.mui-media input[name='taskids']").length - 1;
		if (length == -1)
			return;

		var obj = $("input[value='" + taskInstId + "']");
		var state = obj.prop("checked");
		if (obj.hasClass("is-delete")) {
			if (state) {
				$("#" + taskInstId + "_img").show();
				$("#" + taskInstId + "_choose").hide();
				obj.prop("checked", false);
			} else {
				obj.prop("checked", true);
				$("#" + taskInstId + "_img").hide();
				$("#" + taskInstId + "_choose").show();
			}
		}
		if (obj.hasClass("is-batchComplete")) {
			if (state) {
				$("#" + taskInstId + "_img").show();
				$("#" + taskInstId + "_choose").hide();
				obj.prop("checked", false);
			} else {
				obj.prop("checked", true);
				$("#" + taskInstId + "_img").hide();
				$("#" + taskInstId + "_choose").show();
			}
		}
		var checks = $(".mui-table-view-chevron li.mui-media input[name='taskids']:checked").length;
		if(checks>0){

			var deleteCount = 0;
			var batchCount = 0;
			$(".mui-table-view-chevron li.mui-media input[name='taskids']:checked").each(function(i,item){

				if($(item).hasClass("is-delete")){
					deleteCount++;
				}
				if($(item).hasClass("is-batchComplete")){
					batchCount ++;
				}
			})

			if(deleteCount == checks){
				$("#delete-icon").show();
				$("#search-icon").hide();
				$("#cancel-icon").hide();
				$("#search-input").hide();
				deleteItem();
			}
			else {
				$("#delete-icon").hide();
				$("#search-icon").show();
				$("#cancel-icon").hide();
				$("#search-input").show();
			}

			if(batchCount == checks&&batchCount>=2){//展示批量办理
				getAllBatchHS("hide")
				$("#search-icon").hide();
				$("#cancel-icon").hide();
				$("#search-input").hide();
				$("#delete-icon").hide();
				$(".isBatchToolBar").show();
				$(".ischeckedcount").show();
				$(".ischeckedcount").text(batchCount);
				batchComplete();
			}
			else {
				getAllBatchHS("hide")
				$("#search-icon").hide();
				$("#cancel-icon").hide();
				$("#search-input").hide();
				$(".isBatchToolBar").hide();
			}
			if(batchCount != checks&&deleteCount != checks){

				getAllBatchHS("hide")
				$("#search-icon").hide();
				$("#cancel-icon").hide();
				$("#search-input").hide();
				$(".isBatchToolBar").hide();
				$("#delete-icon").hide();
				$("#cancel-icon").hide();
				$("#search-input").hide();
				$("#search-icon").hide();
			}
		}
		else {
			getAllBatchHS("show")
			$("#delete-icon").hide();
			$("#search-icon").show();
			$("#cancel-icon").hide();
			$("#search-input").show();
		}
	}else {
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
	}
	/*if (obj.hasClass("is-delete")) {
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
	}*/
	return false;
}

function openMobileTask(url, processInstId) {
	var ua = navigator.userAgent.toLowerCase();
	if (url != "") {
		setCookie("mobile-weixin-list-mobile", $("#listType").val());
		if (ua.indexOf("awsmobileportal") != -1) {
			awsWebview.openWebview(url);
		} else if (ua.indexOf("dingtalk") != -1 && ua.indexOf("mobile") > 0 && (window.dd || window.dingtalk)) {
			if (dd.postMessage) {
				//钉钉小程序接口，小程序必须实现对此监听的对接！
				dd.postMessage({
					type: 'openFormPage',// 这里和之前子表打开机制一样，传递一个状态，小程序必须监听
					url: url
				});
			} else {
				dd.biz.util.openLink({
					url: url,//要打开链接的地址
					onSuccess: function (result) {
						/**/
					},
					onFail: function (err) {
					}
				});
			}
		} else if (ua.indexOf("minxingmessenger") != -1) {
			try {
				MXCommon.openUrlPage(url, function () {
				});
			} catch (e) {
			}
		} else {
			window.location = url;
		}
	} else {
		openTrackTask(processInstId);
	}
}

function openTrackTask(processInstId){
	 $.ajax({
			type : "post", //使用get方法访问后台
			dataType : "json", //返回json格式的数据
			url : "../r/jd", //要访问的后台地址
			data : "cmd=CLIENT_BPM_WORKLIST_TASK_GET_TASKINSTID&sid=" + $("#sid").val() + "&processInstId=" + processInstId, //要发送的数据
			//complete :function(){$("#load").hide();},//AJAX请求完成时隐藏loading提示
			success : function(msg) {//msg为返回的数据，在这里做数据绑定
				var taskInstId = msg.data.taskInstId;
				var bpmPortalHost = msg.data.bpmPortalHost;
	             if (taskInstId != "") {
	            	 var url = bpmPortalHost + "?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_FORM_MAIN_PAGE_OPEN" + "&processInstId=" + processInstId + "&taskInstId=" + taskInstId + "&openState=" + 2;
	            	 openMobileTask(url, "");
	             } else {
	                 $.simpleAlert("任务实例不存在");
	             }
			}
		});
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