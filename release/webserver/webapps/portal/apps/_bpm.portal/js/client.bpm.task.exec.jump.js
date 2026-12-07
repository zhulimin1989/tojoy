if (parent.$("#isMobile").val() == 'true') {
	document.write("<script type='text/javascript' src='../commons/plug-in/mui/js/mui.all.min.js'><\/script>");
	document.write("<link rel='stylesheet' type='text/css' href='../commons/plug-in/mui/css/mui.all.min.css'/>");
	document.write("<link rel='stylesheet' type='text/css' href='../apps/_bpm.portal/css/client.bpm.form.mobile.common.css'/>");
	// parent.$.mask();
	parent.$(".window-mask").css("height", screen.height + "px");
	parent.$("#dialog_toolbar_extend_btn_action_page_frame_mobile").height(0);
}
$(document).ready(function () {
	parent.enableAll();
	if (parent.$("#isMobile").val() != 'true') {
		$("#mobile-div").remove();
		parent.$.simpleAlert("close");
		parent.$.mask();
		parent.$("#dialog_toolbar_action").show();
		parent.$("#BTN_Default_Action").text(下一步);
	} else {
		$("#pc-div").remove();
		parent.$("#send_nav").show();
		$("#next-step-button").off("tap").on("tap", function () {
			send();
		});
		parent.$.simpleAlert("close");
		parent.$.mask();
		parent.$("#dialog_toolbar_extend_btn_action_page_frame_mobile").height(200);
		var height = screen.height - 200;
		parent.$(".window-mask").css("height", height + "px");
	}
	var opt = {
		width : '100%',
		data : taskSelectItem
	};
	$("#nextActivityDefId").select2(opt);
	if (parent.jumpOpt != null) {
		var name = parent.$("input[name=commentOption]:checked").val();
		var ids = parent.jumpOpt[name];
		if (ids != null) {
			$("#nextActivityDefId option").each(function () {
				if (!ids[$(this).attr("value")]) {
					$(this).attr("remove", "true");
				}
			});
			$("#nextActivityDefId option[remove=true]").remove();
		}
	}
});

function send() {
	parent.disableAll();
	disableAll();
	parent.awsui.MessageBox.confirm(提示, 确定要跳转到该节点吗, function () {
		if (parent.$("#isMobile").val() != "true") {
			frmMain.cmd.value = 'CLIENT_BPM_TASK_SPECIFY_STEP';
			frmMain.submit();
		} else {
			var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_TASK_SPECIFY_STEP&processInstId=" + $("#processInstId").val() + "&taskInstId=" + $("#taskInstId").val() + "&nextActivityDefId=" + $("#nextActivityDefId").val();
			parent.$("#dialog_toolbar_extend_btn_action_page_frame_mobile").attr("src", url);
		}
	}, function () {
		parent.enableAll();
		enableAll();
	}, function () {
		parent.enableAll();
		enableAll();
	});
	return false;
}

function cancelExecute() {
	parent.$("#form_nav").show();
	parent.$("#dialog_toolbar_extend_btn_action_page_frame_mobile").attr("src", "");
	parent.$("#send_nav").hide();
	parent.$.mask("close");
	// parent.$(".window-mask").css("height", "0px");
	parent.$("#dialog_toolbar_extend_btn_action_page_frame_mobile").height(0);
}