$(document).ready(function () {
	try {
		$('select.awsui-select2[name!=groupName]').select2();
		$('select.awsui-select2[name=groupName]').select2({
			tags: true
		});
	} catch (e) {
	}
	document.onkeydown = function (e) {
		var ev = document.all ? window.event : e;
		if (ev.keyCode == 27) {
			parent.$("#addModel-dialog").dialog("close");
		}
	}
	// $("#viewtype").focus();
	// fixedSelect($("select[name='groupName']").eq(0), owidth);
	// fixedSelect($("#flowgroup"), owidth);
	// fixedSelect($("#viewtype"), owidth);
	// fixedSelect($("#dwReportType"), owidth);
	// if ($("#selbut").width() == 58) {
	// $("#selbut").width(52);
	// }
	// if(isIE()){
	// owidth -= 1;
	// }
	var owidth = $("#title").outerWidth();
	$("#bindReportName").width(owidth - 90 - 14);
	selectCard.init();
	initC();
});
var selectCard = {
	init: function () {
		var that = this;
		var dom = this.dom = $("#viewtypeCard");
		dom.find(".card").on("click", function () {
			dom.find(".card").removeClass("select");
			$(this).addClass("select");
			initC();
			$("#viewtype").val(that.getVal());
		});
	},
	getVal: function () {
		return this.dom.find(".card.select").attr("value");
	}
}

function openForms(obj) {
	var buttons = [];
	buttons
		.push({
			text: 确定,
			cls: "blue",
			handler: function () {
				var node = document.getElementById("formLibraryFrame").contentWindow.tree
					.getSelectedNode();
				if (!node || !node.formId) {
					$.simpleAlert("[" + 关联表单 + "]" + 不允许为空, "info", 2000);
					return false;
				}
				$('#bindReportName').val(node.name);
				$('#formModelId').val(node.formId);
				$('#selbut').val(编辑表单);
				$('#formLibraryDialog').dialog("close");
			}
		});
	if ($("#bindReportName").val() != "") {
		buttons.push({
			text: 清空,
			cls: "red",
			handler: function () {
				$('#bindReportName').val("");
				$('#formModelId').val("");
				$('#selbut').val(绑定表单);
				$('#formLibraryDialog').dialog("close");
			}
		});
	}
	$('#formLibraryDialog').dialog({
		height: 260,
		buttons: buttons
	});
	frmMain.cmd.value = 'CONSOLE_M_PROCESS_USERTASK_ACTIVEAPP_SELECTFORM_OPEN';
	frmMain.target = "formLibraryFrame";
	frmMain.submit();
}

function selectFrom(processDefId, elementId) {
	var node = document.getElementById("formLibraryFrame").contentWindow.tree
		.getSelectedNode();
	if (!node || !node.formId) {
		$.simpleAlert("[" + 关联表单 + "]" + 不允许为空, "info", 2000);
		return false;
	}
	$('#bindReportName').val(node.name);
	$('#formModelId').val(node.formId);
	$('#selbut').val(编辑表单);
	$('#formLibraryDialog').dialog("close");
}

function initC() {
	var viewtype = selectCard.getVal();
	// 默认为 流程模型
	if (viewtype == 1) {// 数据应用视图 仅存储
		$("#flow").hide();
		$("#scheme").show();
		$("#formApply").show();
		$("#model1").show();
		$("#reportType").hide();
		if ($("#selbut").width() == 58) {
			$("#selbut").width(52);
		}
	} else if (viewtype == 2) {// 数据应用视图 报表
		$("#model1").show();
		$("#scheme").hide();
		$("#formApply").hide();
		$("#flow").hide();
		$("#reportType").show();
	} else {
		$("#model1").show();
		$("#scheme").hide();
		$("#formApply").hide();
		$("#flow").show();
		$("#reportType").hide();
	}
}

function fixedSelect(selobj, width) {
	var lew = 0;
	if (isIE()) {
		iew = -2;
	}
	selobj.width(width - 12 + lew);
	selobj.prev().width(width - 19 + lew);
	selobj.parent().width(width - 10 + lew);
}
