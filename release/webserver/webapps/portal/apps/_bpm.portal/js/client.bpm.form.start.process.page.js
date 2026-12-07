//飞书
if (navigator.userAgent.indexOf("Lark") > -1) {
	document.write('<script type="text/javascript" src="https://s0.pstatp.com/ee/lark/js_sdk/h5-js-sdk-1.4.5.js"></script>');
	$(function () {
		try {
			//隐藏右上角按钮
			window.h5sdk.ready(function () {
				window.h5sdk.biz.navigation.setRight({
					show: false
				});
			})
		} catch (e) {
		}
	})
}

function execMyCommand() {
	if ($("#isAjax").val() == "true") {
        var transferPriority = "1";
        if ($('input[name=transferPriorityUI]:checked').length > 0) {
            transferPriority = $('input[name=transferPriorityUI]:checked').val();
        }else{
            transferPriority = $("#mobile_div input[name='transferPriorityUI']").val();
        }
		awsui.ajax.request({
			type: "POST",
			url: "./w",
			async: false,
			data: {
				cmd: "CLIENT_BPM_WORKLIST_PROCESSINST_CREATE_AJAX",
				sid: $("#sid").val(),
				processGroupId: $("input[name='processGroupId']").val(),
				processDefId: $("input[name='processDefId']").val(),
				title: $("input[name='title']").val(),
				createUserLocation: $("#createUserLocation").val(),
				startEventId: $("#startEventId").val(),
				transferPriority: transferPriority
			},
			success: function (url) {
				// window.location = url;
				window.location.replace(url)
			}
		});
	} else {
		disableAll();
		var url = "./w?sid=" + $("input[name='sid']").val() + "&cmd=CLIENT_BPM_WORKLIST_PROCESSINST_CREATE";
		url += "&processDefId=" + $("input[name='processDefId']").val();
		url += "&processGroupId=" + $("input[name='processGroupId']").val();
		if (!$.browser.isDingtalk) {
			url += "&title=" + encodeURIComponent($("input[name='title']").val());
		}
		if ($("#createUserLocation").length > 0) {
			url += "&createUserLocation=" + $("#createUserLocation").val();
		}
		url += "&startEventId=" + $("#startEventId").val();
		if ($('input[name=transferPriorityUI]:checked').length > 0) {
			url += "&transferPriority=" + $('input[name=transferPriorityUI]:checked').val();
		}else{
            url += "&transferPriority=" + $("#mobile_div input[name='transferPriorityUI']").val();
        }
		// window.location = url;
		window.location.replace(url)
	}
	try {
		window.opener.WorkbenchContentEvent.contentEvent.refreshTask();
	} catch (e) {
	}
	try {
		window.opener.WorklistContentEvent.contentEvent.refreshTask();
	} catch (e) {
	}
	try {
		window.parent['newWorklistApproveBack'](true);
	} catch (e) {
	}
	return false;
}

function cancelCommand() {
	try {
		if (parent.parent.$("#nav").find("li.active").attr("boxname") == "startUp") {
			//流程中心发起流程页面任务办理后关闭
			//parent.location.reload();
			parent.returnPage.returnStartupPage();
		} else {
			parent.parent.WorklistContentEvent.contentEvent.returnTaskListPage();
		}
	} catch (e) {
	}
	try {
		window.close();
	} catch (e) {
	}
	try {
		window.parent['newWorkListPageClose']("");
	} catch (e) {
	}
	//数据视图关闭窗口
	try {
		var frame = parent;
		if (frame.isSingleRecord != null) {
			if (frame.navtab != null) {
				var cur = frame.navtab.getCurrentTab();
				var index = cur.attr("index");
				if (index != "firstmainid") {
					//tab
					frame.navtab.closeTab(index);
				} else if (parent.openInnerHeight != -1) {
					//ifram
					parent.iframeToClose();
				} else if (opener == null) {
					parent.FrmDialog.close();
				}
			} else if (parent.$("#side_dw_m_page:visible").length > 0) {
				parent.$("#side_dw_m_page").find(".aws-form-side-operate").click();
			} else {
				if (parent.openInnerHeight != -1) {
					//ifram
					parent.iframeToClose();
				} else if (opener == null) {
					parent.FrmDialog.close();
				}
			}
		}
	} catch (e) {
	}
	//  由iframe发起的的流程   工作台  新建流程页面
	try {
		if (parent.workbenchCreateProcess != undefined) {
			parent.location.reload();
			return;
		}
	} catch (e) {
	}
}

function setTitle(form) {
	showTitle.innerText = form.title.value;
}

function checkValue(str, info, isNumber) {
	if (isNumber) {
		if (isNaN(str)) {
			alert(不是一个数值);
			return false;
		}
	}
	if (checkSymbols(str)) {
		alertInfo(info);
		return false;
	}
	return true;
}

function alertInfo(info) {
	if (info) {
		$.simpleAlert(info, "info", 2000);
	}
}
