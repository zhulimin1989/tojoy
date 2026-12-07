var tabs_start;
$(document).ready(function() {
	//初始化tab
	initTab();
	var tabs = [{index: "Start_Process_Page_0", title: 发起, isClose: false},
		{index: "Start_Process_Page_1", title: 草稿, isClose: false}
		//,{index:"Start_Process_Page_2",title:"分组管理",isClose:false}
	];
	if (isShowDraftTab){
	}else{
		tabs=[{index:"Start_Process_Page_0",title:发起,isClose:false}];
	}
	appendTab(tabs);
	initTabClickEvent();
	$("div[index='Start_Process_Page_0']").click();
	$(window).resize(function () {
		$("#start_tabs_content").height($(window).height() - 41);
		var winW = $(window).width();
		$("#start_tabs").width(winW-263);
	});
	$(window).trigger('resize');
	$("#startup_searchkey").keypress(function (e) {
		if (e.which == 13) {
			appendSearchResultTab();
		}
	});
});
/**
 * 操作草稿页签的任务，比如点击作废、提交或者返回建议返回到草稿页签
 在分类下发起的流程，点击放弃、作废、提交或者返回建议返回到对应的分类页签下
 * @type {{returnStartupPage: returnPage.returnStartupPage}}
 */
var returnPage={
	returnStartupPage:function () {
		$("#formFrame").attr("src", "");
		$("#dataForm").height(0);
		$("#startPanel").show();
		//刷新列表
		try {
			if (typeof (parent.WorkbenchContentEvent) == "undefined") {
				parent.parent.WorkbenchContentEvent.contentEvent.refreshTask();
			} else {
				parent.WorkbenchContentEvent.contentEvent.refreshTask();
			}
		} catch (e) {
		}
	}
};
function initTab() {
	tabs_start = awsui.tabs.init($("#start_tabs"), {
		height:40,
		contentPanel : $("#start_tabs_content")
	});
}
function appendTab(data) {
	var len = data.length;
	for (var i=0;i<len;i++) {
		var index = data[i].index;
		var title = data[i].title;
		var isClose = data[i].isClose;
		tabs_start.addTab({
			item : {
				index : index,
				title : title
			},
			close : isClose
		});
	}
}

/**
 *
 */
function initTabClickEvent() {
	console.log("initTabClickEvent");
	console.log($(".awsui-tabs-items").length);
	$(".awsui-tabs-items").click(function (e) {
		console.log("awsui-tabs-items");
		var index = $(this).attr("index");
		console.log(index);
		if (index == 'Start_Process_Page_0') {
			$(".startup_search").show();
			try {
				window.frames["Start_Process_Page_0"].contentWindow.location = "./w?sid=" + sid + "&cmd=com.actionsoft.apps.workbench_startup_start_tab";
			} catch (e) {
				console.log(e);
				try {
					Start_Process_Page_0.contentWindow.location = "./w?sid=" + sid + "&cmd=com.actionsoft.apps.workbench_startup_start_tab";
				} catch (e) {
					try {
						Start_Process_Page_0.location = "./w?sid=" + sid + "&cmd=com.actionsoft.apps.workbench_startup_start_tab";
					} catch (e) {
						document.getElementsByName("Start_Process_Page_0")[0].contentWindow.location = "./w?sid=" + sid + "&cmd=com.actionsoft.apps.workbench_startup_start_tab";
						$("#start_tabs_content").height(document.body.clientHeight - 40)
					}
				}
			}
		} else if (index == 'Start_Process_Page_1') {
			try {
				window.frames["Start_Process_Page_1"].contentWindow.location = "./w?sid=" + sid + "&cmd=com.actionsoft.apps.workbench_task&boxType=1&boxName=draft&menuID=&start=&taskInstId=";
			} catch (e) {
				console.log(1);
				console.log(e);
				try {
					Start_Process_Page_1.contentWindow.location = "./w?sid=" + sid + "&cmd=com.actionsoft.apps.workbench_task&boxType=1&boxName=draft&menuID=&start=&taskInstId=";
				} catch (e) {
					console.log(2);
					console.log(e);
					try {
						Start_Process_Page_1.location = "./w?sid=" + sid + "&cmd=com.actionsoft.apps.workbench_task&boxType=1&boxName=draft&menuID=&start=&taskInstId=";
					} catch (e) {
						document.getElementsByName("Start_Process_Page_1")[0].contentWindow.location = "./w?sid=" + sid + "&cmd=com.actionsoft.apps.workbench_task&boxType=1&boxName=draft&menuID=&start=&taskInstId=";
						console.log(3);
						console.log(e);
					}
				}
			}
			//Start_Process_Page_1.location ="./w?sid="+sid+"&cmd=com.actionsoft.apps.workbench_startup_draft_tab";
		}
		/*else if (index == 'Start_Process_Page_2') {
			$(".startup_search").hide();
			Start_Process_Page_2.location = "./w?sid="+sid+"&cmd=com.actionsoft.apps.workbench_startup_manage_tab";
		}*/
	});
}


/**
 * 追加搜索结果TAB
 * @param index
 * @param groupName
 */
function appendSearchResultTab() {
	var index = "searchresult_tab";
	var title = 搜索结果;
	var searchKey = $("#startup_searchkey").val();
	var url = "./w?sid="+sid+"&cmd=com.actionsoft.apps.workbench_startup_search&searchkey="+encodeURIComponent(searchKey);
	if(!tabs_start.existsTab(index)) {
		appendTab([{
			index: index, title: title, isClose: true, onCloseTab: function () {
				$(".startup_search").val("");
				$(".startup_search").show();
			}
		}]);
		$("#start_tabs_content").append($("<iframe id='" + index + "' name='" + index + "' index='" + index + "' class='awsui-layout-iframe' frameborder=0 src='" + url + "'></iframe>"));
	}else{
		$("#searchresult_tab").attr("src",url);
	}
	var obj = tabs_start.getTabLast().trigger("click");
	tabs_start.focusTab(obj);
}
