jQuery(document).ready(function(){
	parent.$("#dialog_toolbar_action").show();
	parent.$("#BTN_Default_Action").text(下一步);
	parent.$("#BTN_Default_Action").off("click").on("click", function () {
		try {
			parent.window.frames['dialog_toolbar_action_page_frame'].saveCommentInfo();
		} catch (e) {
			parent.window.frames['dialog_toolbar_action_page_frame'].contentWindow.saveCommentInfo();
		}
		return false;
	});
	// 计算高度
	var textareaobj = $("textarea#msg");
	if (textareaobj.length > 0) {
		var fileHeight = $("#opinionFile").length ? $("#opinionFile").height() : 0;
		var firstTrHeight = textareaobj.parent().parent().parent().parent().find("tr:first").height();
		textareaobj.height($(window).height() - fileHeight - firstTrHeight - 82);
	}
	if ($(".commentLibOp").length > 0) {
		parent.$("#dialog_toolbar_action #dialog_toolbar_action_area").height(297);
	}
});

function saveCommentInfo() {
	if (checkCommentInfo()) {
		var commentInfo = getCommentInfo("#Comment_Exec_Window");
		parent.disableAll();
		commentInfo["setComments"] = $("#setCommon").prop("checked");
		commentInfo["isTransact"] = true;
		awsui.ajax.request({
			url: './jd',
			type: 'POST',
			dataType: 'json',
			alert: false,
			data: {
				sid: $("#sid").val(),
				cmd: 'CLIENT_BPM_FORM_PAGE_SAVE_COMMENT',
				processInstId: $("#processInstId").val(),
				taskInstId: $("#taskInstId").val(),
				commentInfo: awsui.encode(commentInfo)
			},
			ok: function (r) {
				var isValidateForm = true;
				$("input[name='commentOption']").each(function (index, element) {
					if ($(element).prop("checked") == true) {
						commentOption = $(element).val();
						isSelected = true;
						isValidateForm = $(element).attr("isValidateForm") == "true" ? true : false;
					}
				});
				if(isValidateForm) {
					parent.$("#isSaveRequired").val("true");
				}else{
					parent.$("#isSaveRequired").val("false");
				}
				if(parent.AWSForm.saveFormData(false)){
					parent.$("#dialog_toolbar_action_page_frame").attr("src", "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_TASK_GOTO_EXEC_PAGE&processInstId=" + $("#processInstId").val() + "&taskInstId=" + $("#taskInstId").val());
				}
			},
			err: function (r) {
				parent.enableAll();
				//错误情况处理
				$.simpleAlert(r.msg, r.result);
			}
		});
	}
}