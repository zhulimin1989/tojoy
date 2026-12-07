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
		title: 视图加载后事件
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
	var ccId = document.getElementById('ccId').value;
	var processGroupName = document.getElementById('processGroupName').value;
	var processGroupId = document.getElementById('processGroupId').value;
	var eventscript = javascriptEditor.getValue();
	$("#saveBtn").attr("disabled", true);
	$("#saveBtn").addClass("disable");
	awsui.ajax.request({
		url: './jd',
		type: 'POST',
		dataType: "json",
		alert: false,
		data: {
			sid: document.getElementById('sid').value,
			cmd: 'CONSOLE_M_DW_VIEW_JSEVENT_SAVE',
			ccId: ccId,
			script: escape(eventscript),
			processGroupName: processGroupName,
			appId: $("#appId").val(),
			processGroupId: processGroupId
		},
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
