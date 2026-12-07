$(document).ready(function () {
	parent.$.simpleAlert("close");
	var mobile = $("#mobile").val();
	if (mobile == "true") {
		$("#copyPcClient").remove();
		$(".groupNodes").height($(window).height() - $("#topbtn").height() - 2 - $(".mui-bar-tab").height() - 4);
		$(".mui-scroll").height($(window).height() - $("#topbtn").height() - 2 - $(".mui-bar-tab").height() - 4);
	}
	else {
		$("#copyMobileClient").remove();
		$("#content_list").height($(window).height() - 65);
	}
	$(".tmpSelectDef").check();
	$("#condition").buttonedit({
		onClick: click
	});
	$("#condition").keydown(function (event) {
		if (event.keyCode == 13) {
			click();
		}
	});
	$("#condition").width($("#select_body").width() - 51);
	$("#condition").parent().width($("#select_body").width() - 43);
	$("#search-input-pc .awsui-iconfont-buttonedit-search").css("top", "15px");
	//获取选中的模板
	var firstFrm = $("#copyIframe", parent.window.document);
	$(firstFrm).contents().find("#fixbackcontent").children('div').find('input').each(function () {
		var backid = $(this).attr("id");
		var name = $(this).attr("name");
		$("#contentDiv").children('div').each(function () {
			var id = $(this).find('input').attr("id");
			if (id == backid) {
				$(this).children().check("option", "checked", true);
			}
		})
	});
	//手机端搜索
	$("#search-icon").on("click", function () {
		mobileClick();
	});
	$("#search-condition").on("keypress", function (e) {
		mobileClick();
		if (e.which == 13) {
			mobileClick();
			$(this).blur();
			e.preventDefault();
		}
	});
	$("#search-condition").on("keyup", function (e) {
		mobileClick();
	});
	$(".mobile_selected").off("click").on("click", function (e) {
		$(this).check("option", "checked", true);
	});
	//加载没有数据
	if ($("#total").val() == 0) {
		if ($("#mobile").val() == "true") {
			$("#no_data_mobile").show();
			$("#no_data_mobile").css('padding-top', $("#content_list").height() / 2 - ($("#no_data_mobile").height() / 2));
		}
		else {
			$("#no_data").show();
			$("#no_data").css('padding-top', $("#content_list").height() / 2 - ($("#no_data").height() / 2));
		}
	}
	
});

function click() {
	var condition = $("#condition").val().trim();
	searcher(1, condition, consoleType);
}

function mobileClick() {
	var condition = $("#search-condition").val().trim();
	searcher(1, condition, consoleType);
}

function searcher(pageNum, condition, consoleType) {
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		data: {
			sid: $("#sid").val(),
			cmd: "CLIENT_COMMON_FORM_COPY_PAGE",
			tmpType: $("#fixCopyTmp").val(),
			processInstId: $("#processInstDefId").val(),
			userTaskModelVersionId: $("#userTaskModelVersionId").val(),
			userTaskProcessActivityId: $("#userTaskProcessActivityId").val(),
			consoleType: consoleType,
			condition: condition,
			pageIndex: pageNum
		},
		success: function (r) {
			var selectTmpPage = r.data.selectTmp.toString();
			if (r.data.mobile) {
				if (r.data.total == 0) {
					selectTmpPage = "<div id='no_data' class='nodata' style='text-align: center;height: 100%;width: 100%;padding-top:80px;background-color:#ffffff'>" +
						"<span style='display: inline-block;width: 100%;text-align: center;margin-bottom: 10px; padding-left: 15px'><img src='../commons/js/jquery/themes/default/ui/images/messagePage/no_content.png'></span>" +
						"<span style='display: inline-block;width: 100%;text-align: center;color: #999'>暂无可用模板</span>" + "</div>";
				}
				$(".data-list").html(selectTmpPage);
			}
			else {
				if (r.data.total == 0) {
					selectTmpPage = "<div id='no_data' class='content' style='display:block;width: 100%;height: 100%;text-align: center;'>" +
						"<span class='icon' message-type='no_content' style='width: 100%'><img style='width: 100px;height: 100px;' src='../commons/js/jquery/themes/default/ui/images/messagePage/no_content.png'></span>" +
						"<span class='title' style='display: inline-block;width: 100%'>暂无可用模板</span></div>";
					$("#contentDiv").html(selectTmpPage);
					$("#no_data").css('padding-top', $("#content_list").height() / 2 - ($("#no_data").height() / 2));
				}
				else {
					$("#fixCopyTmp").val(r.data.fixCopyTmp.toString());
					$("#contentDiv").html(selectTmpPage);
				}
			}
			$(".tmpSelectDef").check();
			$("input").on("blur", function () {
				$(this).parent().parent().find('input').attr("tasktitle", $(this).val());
			});
		}
	});
}
