$(document).ready(function () {
	resizeFun();
	$(window).off("resize.main").on("resize.main", function () {
		resizeFun();
	});
	var winWidth = window.innerWidth||document.documentElement.clientWidth;
	var spanW = winWidth - 90;
	$(".groupNode li span").css("width", spanW + 'px');
	$(".groupTitle .title").css("width", (spanW - 30) + 'px');
	$('#keyWord').keyup(function (event) {
		if (event.keyCode == 13) {
			workbenchCreateProcess.todoProcListSearch("keyWord");
		} else if (event.keyCode == 8) {
			if ($('#keyWord').val() == '') {
				$('.process_list li').show();
				$('.process_list .groupNode').show();
				$('.itemnum').show();
				$('.sernum').hide();
			}
		}
	});
	$.simpleAlert("loading...", "loading", 1500);
	if (isShowByDialog) {//弹出dialog展示
		$("#proListDialog").hide();
		initHtml($("#proContent"));
		$("#dialogPanel").dialog({
			title: 新建流程,
			height: 500,
			width: 500,
			closable: false
		});
		$.simpleAlert("close");
		$("#keyWord").css('width', "466px");
		$("#mainBody").css("background-color", "#fff");
	} else {//当前页面展示
		$("#proListDialog").show();
		initHtml($("#panelContent"));
		var widw = window.innerWidth||document.documentElement.clientWidth||document.body.clientWidth;
		var winH = window.innerHeight||document.documentElement.clientHeight||document.body.clientHeight;
		$("#keyWord").css("width", (widw - 30) + 'px');
		$.simpleAlert("close");
	}
});

function initHtml(panelObj) {
	var serspan = $("<span style='z-index:100;display: inline-block;height: 35px;width: 487px;position: fixed;padding-top: 8px;background-color:#f3f3f3 '></span>");
	var search = $("<div style=\"position: relative;margin-bottom: 5px;text-align: center\"> </div>");
	var search_input = $("<input type=\"text\" placeholder=\""+请输入关键字+"\" class=\"txt\" id=\"dlgkeyWord\" style='width: 452px'>");
	var search_icon = $(" <span style=\"position: absolute;right: 16px;\" onclick=\"workbenchCreateProcess.todoProcListSearch();\" class=\"awsui-buttonedit-search\"></span>");
	search.append(search_input).append(search_icon);
	serspan.append(search)
	panelObj.append(serspan);
	var process_ul = $("<div class=\"process_list\" style=\"width: 100%;margin-top: 45px;\"></div>");
	for (var i = 0; i < allProcessArr.length; i++) {
		var groupObj = allProcessArr[i];
		var g_title = groupObj["title"];
		var itemNum = groupObj["itemNum"];
		var group_node = $("<div class='groupNode'></div>");
		var displayType = groupObj["displayType"];
		var displayStyle = "";
		var displayImg = $("<img src='../apps/com.actionsoft.apps.workbench/img/close_16.png' class='open_list up'>");
		if ("close" == displayType) {
			displayImg = $("<img src='../apps/com.actionsoft.apps.workbench/img/open_16.png' class='open_list down'>");
			displayStyle = "display:none";
		}
		var group_title = $("<div class='groupTitle'></div>");
		var title_htm = $("<span>" + g_title + "（" + itemNum + "）" + "</span>");
		group_title.append(title_htm).append(displayImg);
		var task_ul = $("<ul class='mui-table-view mui-table-view-chevron' style='" + displayStyle + "'></ul>");
		var listData = groupObj["datas"];
		for (var m = 0; m < listData.length; m++) {
			var item = listData[m];
				var icon = item["icon"];
			var groupId = item["groupId"];
			var processDefId = item["processDefId"];
			var openTaskType = item["openTaskType"];
			var processNameOfVersion = item["processNameOfVersion"];
			var proName = item["procName"];
			var task_li = $("<li procName='" + proName + "' onclick='createProcessFun(\"" + groupId + "\",\"" + processDefId + "\",\"" + openTaskType + "\");return false;' ><img src='" + icon + "'>").append("<span class='title_name' title='" + item["procName"] + "'>" + processNameOfVersion + "</span>").append("<img src='../commons/img/forward_16.png' class=\"goimg\"></li>");
				task_ul.append(task_li);
		}
		group_node.append(group_title).append(task_ul);
		process_ul.append(group_node);
	}
	panelObj.append(process_ul);
	titleFun();
	resizeFun();
	$('#dlgkeyWord').keyup(function (event) {
		if (event.keyCode == 13) {
			workbenchCreateProcess.todoProcListSearch("dlgkeyWord");
		} else if (event.keyCode == 8) {
			if ($('#dlgkeyWord').val() == '') {
				$('.process_list li').show();
				$('.process_list .groupNode').show();
			}
		}
	});
}

function resizeFun() {
	var widw = window.innerWidth||document.documentElement.clientWidth||document.body.clientWidth;
	var winH = window.innerHeight||document.documentElement.clientHeight||document.body.clientHeight;
	$("#mainBody").css("height", winH + 'px');
	if (!isShowByDialog) {
		$("#keyWord").css("width", (widw - 20) + 'px');
		$(".pro_list_panel li span").css("max-width", (widw - 90) + "px");
		$(".groupTitle .title").css("max-width", (widw - 80) + 'px');
	}
	
}

var workbenchCreateProcess = {
	todoProcListSearch: function (obj) {
		var keyWord = $.trim($('#' + obj).val());
		$(".groupNode ul").show();
		$(".open_list").attr('src', "../apps/com.actionsoft.apps.workbench/img/close_16.png");
		$(".open_list.down").removeClass("down").addClass("up");
		if (keyWord != '') {
			var totalNum = 0;
			$('.process_list .groupNode').each(function () {
				var flag = false;
				var nodeNum = 0;
				$(this).find("li").each(function () {
					var name = $(this).attr('procName');
					if (name.indexOf(keyWord) < 0) {
						$(this).hide();
					} else {
						$(this).show();
						nodeNum++;
						totalNum++;
						flag = true;
					}
				});
				if (flag) {
					$(this).show();
					$($(this).find(".itemnum")[0]).hide();
					$($(this).find(".sernum")[0]).show();
					$(this).find('.sernum')[0].innerText = "（" + nodeNum + "）";
				} else {
					$(this).hide();
				}
			});
			if (totalNum > 0) {
				$("#no_content").hide();
			} else {
				$("#no_content").show();
			}
		} else {
			$("#no_content").hide();
			$('.process_list li').show();
			$('.process_list .groupNode').show();
			$('.itemnum').show();
			$('.sernum').hide();
		}
	}
}

//创建流程 s
function createProcessFun(groupId, processDefId, target) {
	var url = "./w?cmd=com.actionsoft.apps.workbench_mobile_process_start&groupId=" + groupId + "&processDefId=" + processDefId + "&sid=" + $("#sid").val();
	awsui.ajax.request({
		type: "POST",
		url: "./w",
		async: false,
		data: {
			cmd: "CLIENT_BPM_WORKLIST_PROCESSINST_CREATE_AJAX_PREPAGE",
			sid: $("#sid").val(),
			processGroupId: groupId,
			processDefId: processDefId
		},
		success: function (r) {
			if (r.indexOf("<!DOCTYPE html>") == -1) {
				url = r;
			}
		}
	});
	var isDialog = true;//是否是在工作台中以dialog展示
	if ($("#dataFrame", parent.document).length == 0) {
		isDialog = false;
	}
	if ("_blank" == target) {
		if (isDialog) {
			window.parent.open(encodeURI(url));
		} else {
			window.open(encodeURI(url));
		}
	} else {
		if (isDialog) {
			$("#dataFrame", parent.document).contents().find("#dataList").hide();
			$("#dataFrame", parent.document).contents().find("#dataForm").show();
			$("#dataFrame", parent.document).contents().find("#formFrame").attr('src', encodeURI(url));
			$('#toolbar.awsui-toolbar', parent.document).hide();
		} else {
			var winH = window.innerHeight||document.documentElement.clientHeight||document.body.clientHeight;
			var frameh = winH - 8;
			$("#proListDialog").hide();
			var iframeHtm = "<iframe class='workbench-createproc-iframe' src='" + encodeURI(url) + "' style='width: 100%;height: " + frameh + "px;'></iframe>";
			$("#proListDialog").after(iframeHtm);
		}
	}
	if (isDialog) {
		window.parent.FrmDialog.close();
	}
	if (isShowByDialog) {
		$("#dialogPanel").dialog("close");
	}
}

function titleFun() {
	$(".groupTitle").off('click').on('click', function () {
		var imgObj = $(this).find("img");
		if (imgObj.hasClass("up")) {
			imgObj.attr('src', "../apps/com.actionsoft.apps.workbench/img/open_16.png");
			imgObj.removeClass("up").addClass("down");
			$($(this)[0].nextSibling).slideUp(100)
		} else {
			imgObj.attr('src', "../apps/com.actionsoft.apps.workbench/img/close_16.png");
			imgObj.removeClass("down").addClass("up");
			$($(this)[0].nextSibling).slideDown(100)
		}
	});
}
