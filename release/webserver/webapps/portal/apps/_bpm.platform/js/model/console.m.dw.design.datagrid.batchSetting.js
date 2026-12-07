$(document).ready(function() {
	try {
		parent.$("#id-awsui-win-frm-2013-frmbatchSettingByDialog").css("height", "99%");
	} catch (e) {
	}
	$(".finfos").height($(window).height() - 215);
	checkOne();
	checkAll();
});

function checkOne() {
	var checkObjs = $("input[name=fields]");
	checkObjs.each(function(i) {
			$(this).on("ifChecked", function() {
				var length = checkObjs.length - 1;
				if (length == -1)
					return;
				$("#datagrid_selectAll").prop("checked", true);
				$("#datagrid_selectAll").check("update");
				checkObjs.each(function(i) {
					if (!$(this).prop("checked")) {
						$("#datagrid_selectAll").prop("checked", false);
						$("#datagrid_selectAll").check("update");
					}
				});
			});
			$(this).on("ifUnchecked", function() {
				var length = checkObjs.length - 1;
				if (length == -1)
					return;
				$("#datagrid_selectAll").prop("checked", false);
				$("#datagrid_selectAll").check("update");
			});
	});
}

function checkAll() {
	var checkObjs = $("input[name=fields]");
	$("#datagrid_selectAll").on("ifChecked", function() {
		checkObjs.each(function(i) {
				$(this).prop("checked", true);
				$(this).check("update");
		});
	});
	$("#datagrid_selectAll").on("ifUnchecked", function() {
		checkObjs.each(function(i) {
				$(this).prop("checked", false);
				$(this).check("update");
		});
	});
}

function saveSetting() {
	var isDQ = $("#datagrid_dq").prop("checked");
	var isWG = $("#datagrid_wg").prop("checked");
	var selectfields = $("input[name=fields]:checked");
	if(selectfields.length == 0){
		$.simpleAlert(请至少选择一个字段,"info",2000);
		return false;
	}
	if(!isDQ && !isWG){
		$.simpleAlert(请至少选择一种配置,"info",2000);
		return false;
	}
	var dqSet = "";
	var wgSet = "";
	if (isDQ) {
		dqSet = $("#datagrid_dq_value").val();
	}
	if (isWG) {
		wgSet = $("#datagrid_wg_value").val();
	}
	var grid = parent.grid;
	var datas = grid.awsGrid("option").dataModel.data;
	selectfields.each(function() {
		var v = $(this).attr("id");
		for (var i = 0, j = datas.length; i < j; i++) {
			var data = datas[i];
			if (data["COLUMN_FIELD"] == v) {
				if (isDQ) {
					data["COLUMN_ALIGN"] = dqSet;
				}
				if (isWG) {
					data["COLUMN_FONTCOLOR"] = wgSet;
				}
				grid.awsGrid("setEditData", data);
			}
		}
	});
	grid.awsGrid( "refreshColumn", {colIndx:grid.awsGrid("getColIndxFromDataIndx", "COLUMN_ALIGN")} );
	grid.awsGrid( "refreshColumn", {colIndx:grid.awsGrid("getColIndxFromDataIndx", "COLUMN_FONTCOLOR")} );
	return true;
}

function dwg(){
	parent.openFontColorConfigDialog($("#datagrid_wg_value").val(), null, null,true);
}
