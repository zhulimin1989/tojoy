var total; // 总条数
var pageSize; // 每页条数限制
var sortField = "";
$(document).ready(function () {
	total = dwPageInfo.total;
	pageSize = dwPageInfo.pageSize;
	initReportPage();
	if (isMobile) {
		DWMobile.resize();
	} else {
		resizeDwGrid();
	}
	if (isPrint) {
		initPrint();
	} else {
		initPage(total, pageSize);
		reportSortHandler.init();
	}
	try {
		var isSet = false;
		$.each(urlCondition, function (i, cond) {
			if (cond.fd && cond.cv) {
				$("#" + $.escapeSelector(cond.fd)).val(cond.cv).trigger("change");
				isSet = true;
			}
		});
		if (isSet && dsearch == 0) {
			if (window.advancedSearchSubmitFunction != null) {
				advancedSearchSubmitFunction();
			}
		}
	} catch (e) {
	}
	if (window.reportRefresh) {
		window.reportRefresh({
			$table: $("#center_Table"),
			reportData: reportData
		});
	}
});
var $asc = $("<span class='asc'></span>");
var $desc = $("<span class='desc'></span>");
var reportSortHandler = {
	sortType: "local",
	//初始化排序
	init: function () {
		var sortTh = $(".sort");
		var that = this;
		sortTh.each(function () {
			var fieldName = $(this).attr("name"); //排序的列名
			if(that.sortType == "remote" && headOrder !=null && fieldName == headOrder[0].sortIndx){
				$(".asc").remove();
				$(".desc").remove();
				var oldSort = $(".inSort");
				var oldSortName = oldSort.attr("name");
				if ($(".inSort").length == 1) {
					oldSort.removeClass("inSort");
				}
				$(this).append( headOrder[0].sortDir == "asc" ? $asc : $desc);
				$(this).addClass("inSort");
			}
			$(this).click(function () {//给当前表头th增加点击事件
				if (that.sortType == "local") {
					that.localSort.apply(this, [fieldName]);
				} else {
					that.remoteSort.apply(this, [fieldName]);
				}
			});
		});
	},
	remoteSort: function (fieldName) {
			headOrder = [{
				sortIndx: fieldName,
				sortDir: $(this).find(".asc").length == 1 ? "desc" : "asc"
			}];
		refresh();
	},
	localSort: function (fieldName) {
		var sumTr_1, sumTr_2;
		if ($("#table_3 .sum").length > 0) { // 先把总计拿出来
			sumTr_1 = $("#table_3 .sum").parent();
		}
		if ($("#table_4 .sum").length > 0) {
			sumTr_2 = $("#table_4 .sum").parent();
		}
		if ($(this).find("span").length == 1) {
			$(this).find("span").replaceWith($(this).find(".asc").length == 1 ? $desc : $asc);
		} else {
			$(".asc").remove();
			$(".desc").remove();
			var oldSort = $(".inSort");
			var oldSortName = oldSort.attr("name");
			if ($(".inSort").length == 1) {
				oldSort.removeClass("inSort");
			}
			$(this).append($asc);
			$(this).addClass("inSort");
		}
		var dataType = $(this).attr("type");//点击时获取当前th的type属性值
		checkColumnValue(fieldName, dataType);
		if (sumTr_1) {
			$("#table_3 tbody").append(sumTr_1);
		}
		if (sumTr_2) {
			$("#table_4 tbody").append(sumTr_2);
		}
	}
}

//对表格排序
function checkColumnValue(fieldName, type) {
	var trsValue = new Array();
	var tds = $("td[name='" + fieldName + "']");
	tds.each(function () {
		var rowId = $(this).parent().attr("rowId");
		var val = $(this).html() || $(this).find("span").html();
		trsValue.push(type + "^" + val + "^" + rowId);
	});
	var len = trsValue.length;
	if (fieldName == sortField) {
		//如果已经排序了则直接倒序
		trsValue.reverse();
	} else {
		for (var i = 0; i < len; i++) {
			//获取每行分割后数组的第一个值,即此列的数组类型,定义了字符串\数字
			type = trsValue[i].split("^")[0];
			for (var j = i + 1; j < len; j++) {
				//获取每行分割后数组的第二个值,即文本值
				value1 = trsValue[i].split("^")[1];
				//获取下一行分割后数组的第二个值,即文本值
				value2 = trsValue[j].split("^")[1];
				//接下来是数字\字符串等的比较
				if (type == "NUMBER") {
					value1 = value1 === "undefined" ? 0 : value1;
					value2 = value2 === "undefined" ? 0 : value2;
					// console.log(value1)
					// console.log(value2)
					if (parseFloat(value1) > parseFloat(value2)) {
						var temp = trsValue[j];
						trsValue[j] = trsValue[i];
						trsValue[i] = temp;
					}
				} else {
					value1 = value1 === "undefined" ? "0" : value1;
					value2 = value2 === "undefined" ? "0" : value2;
					if (value1.localeCompare(value2) > 0) {
						var temp = trsValue[j];
						trsValue[j] = trsValue[i];
						trsValue[i] = temp;
					}
				}
			}
		}
	}
	if ($("#table_3 td").length > 1) {
		reLoadTable("table_3", trsValue);
	}
	if ($("#table_4 td").length > 1) {
		reLoadTable("table_4", trsValue);
	}
	sortField = fieldName;
	var i = 0;
	$(".index").each(function () {
		var str = $(this).html();
		if ($.isNumeric(str)) {
			$(this).html(++i);
		}
	});
}

function reLoadTable(tableId, trsValue) { // 排序后重置table
	$("#" + tableId).find("tr");
	var len = trsValue.length;
	for (var i = 0; i < len; i++) {
		var rowId = trsValue[i].split("^")[2];
		var tr = $("#" + tableId).find("tr[rowId='" + rowId + "']");
		$("#" + tableId).find("tbody").append(tr);
	}
}

function initPage(total, pageSize) {
	$("#Pagination").pagination(total, {// 分页
		pageLimit: pageSize,
		showItem: 6,
		ellipseCount: 1,
		showIfSinglePage: true,
		loadFirstPage: false,
		callback: function (pageNum, dom) {
			$.simpleAlert('正在加载数据...', 'loading');
			dwPageInfo.pageNow = pageNum;
			awsui.ajax.request({
				url: './jd',
				method: 'POST',
				data: {
					sid: $("#sid").val(),
					cmd: 'CLIENT_DW_TABLE_PAGE',
					appId: $('#appId').val(),
					pageNow: pageNum,
					dwViewId: dwViewId,
					processGroupId: processGroupId,
					condition: getReportCondition()
				},
				success: function (r) {
					$("#table_div")[0].scrollTop = 0;
					$("#table_div")[0].scrollLeft = 0;
					$("#center_Table").html(r.data.html);
					reportData = r.data.reportData;
					$.simpleAlert("close");
					if (window.reportRefresh) {
						window.reportRefresh({
							$table: $("#center_Table"),
							reportData: reportData
						});
					}
					initReportPage();
					if (isMobile) {
						DWMobile.resize();
					} else {
						resizeDwGrid();
					}
					reportSortHandler.init();
				}
			});
		}
	});
}

function refresh() { // 刷新
	tableBuilder.queryReportDatas(getReportCondition(), true);
}

var tableBuilder = { // 查询器
	queryReportDatas: function (condition, isClickScope) {
		$.simpleAlert("正在加载数据", "loading");
		var param = {
			url: './jd',
			type: 'POST',
			dataType: "json",
			data: {
				cmd: "CLIENT_DW_TABLE_PAGE",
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
						var selectid = $("#toolbar [name=DW_toobar_searcher].dw-sbtn-select").attr("id");
						$("#toolbar").replaceWith($(r.data.toolBar));
						if(selectid){
							setBtnState(selectid);
						}
					}
					reportData = r.data.reportData;
					if (window.reportRefresh) {
						window.reportRefresh({
							$table: $("#center_Table"),
							reportData: reportData
						});
					}
					initPage(r.data.total, pageSize);
					initReportPage();
					if (window.isMobile) {
						DWMobile.resize();
						popWin.close();
					} else {
						resizeDwGrid();
					}
					reportSortHandler.init();
				}
			}
		}
		awsui.ajax.request(param);
	}
};
