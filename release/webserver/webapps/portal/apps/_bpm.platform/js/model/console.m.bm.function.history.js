var rowCount = 4;//显示的行数
var columnCount = 4;//每行显示几列
var blockWidth = 200 + 50;//每块的高度
var blockHeight = 180 + 30;//每块的高度
var pageSize = 16;
$(document).ready(function () {
	initCount();
	$("#history_panel").show();
	initHistoryPanel();
	// After resize events
	var id;
	$(window).resize(function () {
		initHistoryPanel();
		clearTimeout(id);
		id = setTimeout(doneResizing, 100);
	});
	function doneResizing() {
		getPageHtml(1);
	}

	$("#navLeft").find("img").off("click").on("click", function () {
		var pageNow = parseInt($("#pageNow").val()) - 1;
		if (pageNow <= 0) {
			return;
		}
		getPageHtml(pageNow);
	});
	$("#navRight").find("img").off("click").on("click", function () {
		var pageNow = parseInt($("#pageNow").val()) + 1;
		getPageHtml(pageNow);
	});
	getPageHtml(1);
});
function initCount() {
	// console.log(columnCount, rowCount);
	// if (window.screen.width <= 1280) {
	// 	rowCount = 3;
	// 	columnCount = 4;
	// }
	// if (window.screen.width > 2000) {
	// 	rowCount = 4;
	// 	columnCount = 5;
	// }
	// if (window.screen.height <= 960) {
	// 	rowCount = 3;
	// 	columnCount = 3;
	// }
	columnCount = parseInt(($(window).width() - 80 ) / blockWidth);//80是两个nav的宽度
	if (columnCount > 6) {
		columnCount = 6;
	}
	rowCount = parseInt(($(window).height() ) / blockHeight);
	pageSize = columnCount * rowCount;
	if (pageSize == 0) {
		pageSize = 1;
	}
}
function initHistoryPanel() {
	initCount();
	var h = $(window).height() - 5;
	$(".nav").css({"height": h + "px", "line-height": h + "px"});//处理两个导航的高度\
	if ($("#totalSize").val() > pageSize) {//大于每页个数的时候显示分页
		$("#navRight").show();//先显示下一页
	}
	var w = $(window).width() - 80;
	if (w < 600) {
		// w = 600;
	}
	$("#history_panel").width(w);
	var eachW = w / columnCount;
	$(".item").each(function () {
		$(this).css("width", eachW + "px");
		var appDiv = $(this).find(".app").find("div");
		if (appDiv.length > 0) {
			appDiv.css({"max-width": "180px"});
		}
	});
	$("#history_panel").height((blockHeight) * rowCount);
	if ($(window).height() > $("#history_panel").height()) {
		var top = ($(window).height() - $("#history_panel").height()) / 2 + 15;//15是最下面一行的高度的一半
		$("#history_panel").css({"margin-top": top + "px"});
	}
}
function getPageHtml(pageNow) {
	awsui.ajax.request({
		url: "./jd",
		method: "POST",
		data: {
			"cmd": "CONSOLE_FUNCTION_HISTORY_PAGEHTML",
			"sid": $("#sid").val(),
			"category": "1",
			"filter": "BM",
			"pageNow": pageNow,
			"pageSize": pageSize
		},
		ok: function (r) {
			if ($.trim(r.data.html)) {
				$("#pageNow").val(pageNow);
				$("#history_panel").html(r.data.html);
				initHistoryPanel();
				if ($.trim($("#history_panel").html()) == "") {
					$("#history_panel").append('<div class="apps-no-record"><p style="line-height:normal;padding-top:80px;">暂无最近访问记录</p></div>');
					$(".nav").hide();
				}
				$("#navLeft").show();//翻页之后显示上一页
				if (r.data.nextPage == false) {
					$("#navRight").hide();//没有数据了隐藏下一页
				}
				if (pageNow == 1) {
					$("#navLeft").hide();//翻页之后显示上一页
				}
			}
		},
		err: function (r) {
		}
	});
}