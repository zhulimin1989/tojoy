$(document).ready(function () {
	$("#saveBtn").bind("click", function () {
		saveHandel();
	});
	if (isReadOnlyAppAuth) {
		$("#saveBtn").remove();
	}
	parent.getDesignViewList($('#ccId').val());
	parent.urltool.init({
		dwViewId: $("#ccId").val(),
		button: $("#urlBtn")
	});
	initDwJavaScript({
		width: $(".jtitle").width() - 4,
		height: $(window).height() - 55,
		showInfo: showInfo,
		title: 引入外部的文件或文件
	});
	document.onkeydown = function (event) {
		if (event.ctrlKey == true && event.keyCode == 83) {//Ctrl+S
			if (!$("#saveBtn").hasClass("disable")) {
				saveHandel();
			}
			event.preventDefault();
			return false;
		}
	};
});

function saveHandel() {
	var processGroupName = $('#processGroupName').val();
	var processGroupId = $('#processGroupId').val();
	var eventscript = javascriptEditor.getValue();
	$("#saveBtn").attr("disabled", true);
	$("#saveBtn").addClass("disable");
	var params = {};
	params['cmd'] = 'CONSOLE_M_DW_DESIGN_JS_EXTEND_SAVE';
	params['processGroupId'] = processGroupId;
	params['appId'] = $("#appId").val();
	params['dwViewId'] = $("#dwViewId").val();
	params['sid'] = $("#sid").val();
	params['jsExtend'] = escape(eventscript);
	console.log(params);
	awsui.ajax.request({
		url: './jd',
		type: 'POST',
		dataType: "json",
		alert: false,
		data: params,
		success: function (ro) {
			$("#saveBtn").removeAttr("disabled");
			$("#saveBtn").removeClass("disable");
			if (ro.result == 'ok') {
				$.simpleAlert(保存成功, "ok", 2000);
			} else {
				var msg = ro.msg;
				if (ro.data && ro.data.desc) {
					msg += "\n" + ro.data.desc;
				}
				$.simpleAlert(msg, "error", 2000);
				setTimeout(function () {
					parent.errorAfertRefresh(msg, window);
				}, 2000);
			}
		}
	});
}
