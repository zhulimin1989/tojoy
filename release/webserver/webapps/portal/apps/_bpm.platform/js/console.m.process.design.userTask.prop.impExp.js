$(document).ready(function () {
	if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
		$("#createButton1,#impExpListTable td[nowrap],#impExpListTable th[nowrap]").remove();
	}
	$('#source').on('change', function () {
		var val = $('#source').val();
		if (val == 'mainform') {
			$('#action').val('exportPDF');
			$("#action").prop("disabled", true);
			$('#dataType').val('PDF');
			$("#dataType").prop("disabled", true);
			for (var i = 0; i < actionList.popbox.dataList.length; i++) {
				var data = actionList.popbox.dataList[i];
				data.active = false;
				if (data.id != 'exportPDF') {
					data.disabled = true;
				} else {
					data.disabled = false;
					data.active = true;
					$("#actionBtn").find(".console-menu-btn-txt").text(data.name);
					$("#actionBtn").find(".console-menu-btn-txt").attr("id", data.id);
				}
			}
			$("#dataTypeBtn").find(".console-menu-btn-txt").text($('#dataType option:selected').html());
		} else {
			$('#action').val('');
			for (var i = 0; i < actionList.popbox.dataList.length; i++) {
				var data = actionList.popbox.dataList[i];
				data.active = false;
				if (data.id == 'exportPDF') {
					data.disabled = true;
				} else {
					data.disabled = false;
				}
			}
			$("#actionBtn").find(".console-menu-btn-txt").text("请选择动作");
			$("#actionBtn").find(".console-menu-btn-txt").attr("id", "");
			$('#dataType').val('Excel');
			$("#action").prop("disabled", false);
			$("#dataType").prop("disabled", false);
			$("#dataTypeBtn").find(".console-menu-btn-txt").text($('#dataType option:selected').html());
		}
	});
	$('#action').on('change', function () {
		var val = $('#action').val();
		if (val == 'Copy') {
			$('#dataType').val('Record');
			$("#dataType").prop("disabled", true);
		} else if (val == 'exportPDF') {
			$('#source').val('mainform');
			$('#dataType').val('PDF');
			$("#dataType").prop("disabled", true);
		} else if (val == '') {
			$("#dataType").prop("disabled", false);
		} else {
			$('#dataType').val('Excel');
			$("#dataType").prop("disabled", true);
		}
	});
	$('#dataType').on('change', function () {
		var val = $('#dataType').val();
		if (val == 'Record') {
			$('#action').val('Copy');
		} else if (val == 'PDF') {
			$('#source').val('mainform');
			$('#action').val('exportPDF');
			$("#dataType").prop("disabled", true);
			$("#action").prop("disabled", true);
		} else {
			$('#source').val('');
			$('#action').val('');
		}
	});
});

function doAdd(frmMain) {
	if (frmMain.source.value == "") {
		$.simpleAlert("[" + 数据模型 + "]" + 不允许为空, "info", 2000);
		return false;
	}
	if (frmMain.action.value == "") {
		$.simpleAlert("[" + 动作 + "]" + 不允许为空, "info", 2000);
		return false;
	}
	if (frmMain.dataType.value == "") {
		$.simpleAlert("[" + 数据格式 + "]" + 不允许为空, "info", 2000);
		return false;
	}
	var srcId = frmMain.source.value;
	var act = frmMain.action.value;
	var dt = frmMain.dataType.value;
	var mutflag = false;
	var nowFormId = $("#nowFormId").val();
	$('#impExpListTable tr[formid="' + nowFormId + '"] input[name="sourceId"]').each(function () {
		var action = $(this).parent().parent().find('input[name="actionType"]').val();
		if (act == action && action == "exportPDF") {
			mutflag = true;
			return false;
		} else {
			if ($(this).val() == srcId && act == action) {
				mutflag = true;
				return false;
			}
		}
	});
	if (mutflag) {
		$.simpleAlert(表单模型已存在, "info", 2000);
		return false;
	}
	if (act == "Copy" && srcId == 0) {
		$.simpleAlert(选择 + "“" + 允许用户复制该记录 + "”" + 动作时 + "，" + 请在 + "“" + 数据模型 + "”" + 中选择一个子表, "info", 2000);
		return false;
	}
	if (act == "Copy" && dt != "Record") {
		$.simpleAlert(选择 + "“" + 允许用户复制该记录 + "”" + 动作时 + "，" + 请在 + "“" + 数据格式 + "”" + 中选择 + "“" + 数据记录 + "”", "info", 2000);
		return false;
	}
	if (act != "Copy" && dt == "Record") {
		$.simpleAlert(选择 + "“" + 数据记录 + "”" + 数据格式时 + "，" + 请在 + "“" + 动作 + "”" + 中选择 + "“" + 允许用户复制该记录 + "”", "info", 2000);
		return false;
	}
	var listHtml = '';
	var label = jQuery('#source option:selected').parent().attr('label');
	listHtml += "<tr class='newAdd' formname='" + label + "' formid='" + nowFormId + "'>";
	listImpExpTRMaxNum++;
	var dataModel = jQuery('#source option:selected').text();
	var index = dataModel.indexOf(存储);
	if (index > -1 && dataModel.length > 5) {
		dataModel = 子表 + ':' + dataModel.substring(5, index - 1);
	}
	var sourceId = jQuery('#source option:selected').val();
	if (sourceId == "mainform") {
		//如果选择主表单 sourceid存储表单的id
		sourceId = $("#nowFormId").val();
	}
	listHtml += ("<td ><input type='hidden' name='iaeId' value=''/><img src='../commons/img/model/biz/form16.png' width='16' style='margin-top:-4px'>" + 表单 + "：") + label + ("</td>");
	if (srcId == "mainform" && act == "exportPDF") {
		listHtml += ("<td ><input type='hidden' name='sourceId' value='" + sourceId + "'/><img src='../commons/img/model/biz/bo16.png' width='16' style='margin-top:-4px'>") + 主表 + ("</td>");
	} else {
		listHtml += ("<td ><input type='hidden' name='sourceId' value='" + sourceId + "'/><img src='../commons/img/model/biz/bo16.png' width='16' style='margin-top:-4px'>") + dataModel + ("</td>");
	}
	listHtml += ("<td ><input type='hidden' name='actionType' value='" + frmMain.action.value + "'/>") + frmMain.action.value + ("</td>");
	listHtml += ("<td ><input type='hidden' name='exchangeType' value='" + dt + "'/>");
	if (dt == "Excel") {
		listHtml += ("<img src='../commons/img/fileSuffix/xls.png' width='16px' align='absmiddle' style='margin-top:-4px'> Excel" + 文件 + "</td>");
	} else if (dt == "PDF") {
		listHtml += ("<img src='../commons/img/fileSuffix/pdf.png' width='16px' align='absmiddle' style='margin-top:-4px'> PDF" + 文件 + "</td>");
	} else if (dt == "Record") {
		listHtml += (数据记录 + "</td>");
	}
	listHtml += ("<td  align='center' nowrap>" + getRemoveButton() + "</td>");
	listHtml += ("</tr>");
	jQuery('#impExpListTable tbody').append(listHtml);
	//重新渲染一下checkbox	
	jQuery("#impExpListTable :checkbox").each(function () {
		if ($(this).is(":visible") == true) {
			$(this).check();
		}
	});
}

function setDataType(obj) {
	var dataType = $('dataType');
	if (obj.options[obj.selectedIndex].value == 'Copy') {
		if (!dataType.options[1]) {
			dataType.options[1] = new Option(数据记录, 'Record');
		}
	} else if (dataType.options[1]) {
		dataType.remove(1);
	}
}

function initImpExp() {
	var impExpAttrArray = new Array();
	jQuery('#impExpListTable tbody tr').each(function (index, element) {
		impExpAttrArray.push('{"id":"' + jQuery(this).find(':input[name=iaeId]').val() + '","actionType":"' + jQuery(this).find(':input[name=actionType]').val() + '","exchangeType":"' + jQuery(this).find(':input[name=exchangeType]').val() + '","sourceId":"' + jQuery(this).find(':input[name=sourceId]').val() + '"}');
	});
	jQuery('#formImpExps').val('[' + impExpAttrArray.toString() + ']');
}
