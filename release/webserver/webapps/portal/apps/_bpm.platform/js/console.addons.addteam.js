$(document).ready(function () {
// 全选功能
	$("#selectAll").off("click").on("click", function () {
		if ($("#tableList input:not(:checked):visible").length > 0) {
			$("#tableList input:checkbox:visible").check("option", "checked", true);
		} else {
			$("#tableList input:checkbox:visible").check("option", "checked", false);
		}
		
	});
	if (!$("#teamSearcher").hasClass("awsui-buttonedit")) {
		$("#teamSearcher").buttonedit({
			onClick: searchApp
		});
	}
	$("#teamSearcher").on("keydown", function (event) {
		var event = event || window.event;
		if (event.keyCode == 13) {
			searchApp();
		}
	});
});
function searchApp() {
	var val = $.trim($("#teamSearcher").val());
	var objs = $("#innerTable tr");
	if (val != "") {
		objs.each(function () {
			var text = $(this).find(".team_name").attr("teamName");
			text = text ? text : $(this).find(".team_name").attr("awsui-qtip");
			if (text.toLowerCase().indexOf(val.toLowerCase()) > -1) {
				$(this).show();
				if ($("#tableList").is(":hidden")) {
					$("#no_search_page").hide();
					$("#tableList").show();
				}
			} else {
				$(this).hide();
			}
		});
	} else {
		objs.each(function () {
			$(this).show();
			if ($("#tableList").is(":hidden")) {
				$("#no_search_page").hide();
				$("#tableList").show();
			}
		});
	}
	if ($("#tableList tr:visible").length == 0) {
		$("#tableList").hide();
		$("#no_search_page").show();
	}
}