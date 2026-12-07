$(function () {
	var eventName = "tap";
	if ($("#listType").val() == "start") {
		eventName = "click";
	}
	$(".mui-tab-item").each(function () {
		var a = $(this);
		var listType = a.attr("id");
		a.off(eventName).on(eventName, function () {
			gotoPage(listType);
		});
	});
	$(".mui-tab-item").removeClass("mui-active");
	$("#" + $("#listType").val()).addClass("mui-active");
});

function gotoPage(pageType) {
	var cmd = "com.actionsoft.apps.workbench_mobile_list_page";
	if (pageType == "start") {
		cmd = "com.actionsoft.apps.workbench_mobile_start_grouping_list_page";
	}
	var show = "hide";
	if (displayNav) {
		show = "show";
	}
	window.location = "./w?sid=" + $("#sid").val() + "&cmd=" + cmd + "&listType=" + pageType + "&displayNav=" + show;
}