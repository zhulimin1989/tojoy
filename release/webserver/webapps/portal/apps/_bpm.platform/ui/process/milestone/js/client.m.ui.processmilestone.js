// 初始化参数
function initProcessMilestoneScript(inputName, configJson, readonly) {
	var currentId = $('#' + inputName).val();
	var p = $("#" + inputName).parent();
	if (p.is("span")) {
		p = p.parent();
	}
	var width = p.width()-2;
	var options = {
		width: width,
		showMaxNum: configJson.showMaxNum || 4,
		defaultColor: {
			1: '#' + configJson.overCol,
			2: '#' + configJson.curCol,
			3: '#' + configJson.notStartCol,
			4: '#' + configJson.overFontCol,
			5: '#' + configJson.curFontCol,
			6: '#' + configJson.notStartFontCol
		},
		data: configJson.data,
		readonly: true
	};
	$("#" + inputName).milestone(options);
	if (window.onMilestoneClickEvent) {
		$("#" + inputName).parent().find(".mile-item").each(function (i, li) {
			$(li).on("click", function () {
				onMilestoneClickEvent(inputName, $(li).attr("value"), $(li).find("span").html());
			});
		});
	}
}

//给出错误信息
function showErrorMsg(inputName, msg) {
	var span = $("<span>" + msg + "</span>");
	$("#" + inputName).after(span);
}





