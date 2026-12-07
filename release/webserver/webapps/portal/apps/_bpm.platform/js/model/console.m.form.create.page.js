$(document).ready(function () {
	var xmlNameWidth = 0, selectListHeight = 90;
	//创建流程页面
	if (window.processDefGroupNames) {
		xmlNameWidth = 690;
		$("#processGroupNameText").width(xmlNameWidth - 2);
		selectListHeight = 120;
		initCombox(processDefGroupNames);
	} else {
		//字典页面
		xmlNameWidth = $("#xmlName").parent().parent().width();
		//$("#createType").width(xmlNameWidth);
	}
	$("#groupName").select2({
		tags: true,
		width: xmlNameWidth,
		selectListHeight: selectListHeight
	});
});
$(function () {
	window.defaultInput = true;
	$("#processName").on("input", function () {
		// if(window.defaultInput){
		setSelect2Val($("#processGroupNameText"), $(this).val());
		// }
	});
	$("#processGroupNameText").on("change", function (e, k) {
		if (!k) {
			window.defaultInput = false;
		}
	})
	
	function setSelect2Val(obj, values) {
		if (values == null) {
			return;
		}
		var valArray = values;
		if (typeof values == "string") {
			valArray = values.split(",");
		}
		var isTags = obj.data("select2").options.options.tags;
		if (isTags == "true" || isTags === true) {
			var html = "";
			for (var i = 0, size = valArray.length; i < size; i++) {
				var val = valArray[i];
				if (val == null || val == "") {
					continue;
				}
				if (obj.find("option[value=\"" + val + "\"]").length == 0) {
					html += "<option  data-select2-tag=\"true\" value=\"" + val + "\">" + val + "</option>";
				}
			}
			obj.append(html);
		}
		obj.val(valArray).trigger("change");
	}
});

function modifyProcessGroupName(obj) {
	var categoryName = $(obj).val();
	var params = {};
	params.sid = sessionId;
	params.cmd = "CONSOLE_M_PROCESS_DEF_CATEGORY_JSON";
	params.appId = appId;
	params.categoryName = categoryName;
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		dataType: 'json',
		data: params,
		success: function (response, options) {
			var json = response.data.categoryName;
			var array = [];
			for (var key in json) {
				array.push(key);
			}
			initCombox(array);
		}
	});
}

function initCombox(source) {
	try {
		var ss = [];
		for (var i = 0, size_i = source.length; i < size_i; i++) {
			var sourceElement = source[i];
			ss.push({id: sourceElement, text: sourceElement});
		}
		var sel = $("#processGroupNameText");
		//defaultPgName
		if (sel.hasClass("select2-hidden-accessible")) {
			sel.select2('destroy');
			sel.find("option").remove();
		}
		sel.select2({
			data: ss,
			width: 690,
			placeholder: 建议和流程名称一致,
			tags: true,
			selectListHeight: 90
		});
		sel.val("").trigger("change");
	} catch (e) {
	}
}
