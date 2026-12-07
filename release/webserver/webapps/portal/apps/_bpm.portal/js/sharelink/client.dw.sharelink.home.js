/**
 * 表单外链JS
 */
var sharelink_tabs;
$(document).ready(function() {
	sharelink_tabs = awsui.tabs.init($("#sharelink_tabs"), {
		height:40,
		contentPanel : $("#sharelink_tabs_content")
	});
	var tabs=[{index:"ShareLink_Page_0",title:"外链填单",isClose:false},
		{index:"ShareLink_Page_1",title:"外链查询",isClose:false},
		{index:"ShareLink_Page_2",title:"外链分享",isClose:false}
	];
	appendTab(tabs);
	initTabClickEvent();
	
	$("div[index='ShareLink_Page_0']").click();
});
function appendTab(data) {
	var len = data.length;
	for (var i=0;i<len;i++) {
		var index = data[i].index;
		var title = data[i].title;
		var isClose = data[i].isClose;
		sharelink_tabs.addTab({
			item : {
				index : index,
				title : title
			},
			close : isClose
		});
	}
}
function initTabClickEvent() {
	$(".awsui-tabs-items").click(function(e) {
		var index = $(this).attr("index");
		if (index == 'ShareLink_Page_0') {
			ShareLink_Page_0.location = "./w?sid="+sid+"&cmd=CLIENT_DW_SHARE_LINK_SUBMITDATA&processGroupId="+processGroupId+"&processDefId="+processDefId+ "&appId=" + appId;
		} else if (index == 'ShareLink_Page_1') {
			ShareLink_Page_1.location ="./w?sid="+sid+"&cmd=CLIENT_DW_SHARE_LINK_QUERYDATA&processGroupId="+processGroupId+"&processDefId="+processDefId+ "&appId=" + appId;
		} else{
			ShareLink_Page_2.location ="./w?sid="+sid+"&cmd=CLIENT_DW_SHARE_LINK_FORMDATA&processGroupId="+processGroupId+"&processDefId="+processDefId+ "&appId=" + appId;
		}
	});
}
