$(document).ready(function () {
	initReportPage();
	if (isMobile) {
		DWMobile.resize();
	} else {
		resizeDwGrid();
	}
	if (isPrint) {
		initPrint();
	}
	try {
		$.each(urlCondition, function (i, cond) {
			if (cond.fd && cond.cv) {
				$("#" + $.escapeSelector(cond.fd)).val(cond.cv);
			}
		});
	} catch (e) {
	}
});

function refresh() { // 刷新
	crossBuilder.queryReportDatas(getReportCondition(), true);
}

var crossBuilder = { // 查询器
	queryReportDatas: function (condition, isClickScope) {
		$.simpleAlert("正在加载数据", "loading");
		var param = {
			url: './jd',
			type: 'POST',
			dataType: "json",
			data: {
				cmd: "CLIENT_DW_TABLE_CROSS",
				appId: $("#appId").val(),
				sid: $("#sid").val(),
				dwViewId: dwViewId,
				processGroupId: processGroupId,
				condition: condition
			},
			success: function (r) {
				$.simpleAlert("close");
				if (r.result == "ok") {
					$("#table_div")[0].scrollTop = 0;
					$("#table_div")[0].scrollLeft = 0;
					$("#center_Table").html(r.data.html);
					if (!isClickScope) {
						$("#toolbar").replaceWith($(r.data.toolBar));
					}
					reportData = r.data.reportData;
					initReportPage();
					if (window.isMobile) {
						DWMobile.resize();
						popWin.close();
					} else {
						resizeDwGrid();
					}
				}
			}
		}
		awsui.ajax.request(param);
	}
};