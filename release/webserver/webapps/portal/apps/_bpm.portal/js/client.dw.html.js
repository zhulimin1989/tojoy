$(document).ready(function () {
	if ($("textarea").length > 0) {
		var clientHeight = document.documentElement.clientHeight - 29;
		var clientWidth = document.documentElement.clientWidth - 22;
		$("textarea").css({
			height: clientHeight,
			width: clientWidth
		});
		$("div[name$=_Readonly]").css({
			height: clientHeight,
			width: clientWidth
		});
	}
});

function initHTML(boItemName, config) {
	// html排版
	if ($("#" + boItemName).attr("type") == 'hidden') {
		return;
	}
	var clientWidth = document.documentElement.clientWidth - 14;
	if (!config.isAdvance) {
		var clientHeight = document.documentElement.clientHeight - 50;
		$("#" + boItemName).css({
			height: clientHeight,
			width: clientWidth
		});
	} else {
		var clientHeight = document.documentElement.clientHeight - 84;
		$("#" + boItemName).css({
			height: clientHeight,
			width: clientWidth
		});
	}
	var boDefId = config.boDefId;
	var isPasteplain = config.isPasteplain;
	var isMobile = $("#isMobile").val() == "true";
	//window.UEDITOR_HOME_URL = "/portal/commons/plug-in/ueditor/";
	var toolbar;
	if (isMobile) {
		toolbar = window.mobileToolbar;
	} else {
		if (!config.isAdvance) {
			toolbar = window.baseToolbar;
		} else {// 高级排版
			toolbar = window.advancedToolbar;
		}
	}
	if (config.isSupportUpFile === false) {
		toolbar.isSupportUpFile = false;
	}
	if (config.isSupportUpImg === false) {
		toolbar.isSupportUpImg = false;
	}
	try {
		if (toolbar != undefined) {
			var um = UE.getEditor(boItemName, toolbar);
			if (isPasteplain) {
				um.commands.pasteplain.execCommand();//开启纯文本粘贴
			}
			AddBtnFunc(um, boItemName, boDefId, false, config.isWaterMark, config.isCompress);
			um.addListener('ready', function () {
				setNewEditorValueToOldFormData(um, boItemName);
			});
		}
	} catch (e) {
	}
	var htmlRead = $("#" + boItemName + "_htmlRead");
	if (htmlRead.length == 1) { // 只读
		$(window).on("resize", function () {
			htmlRead.width(htmlRead.parent().width() - 24);
		});
	}
}

function saveHTMLCallBack(boItemName) {
	var html = UE.getEditor(boItemName).getContent()
	parent.updateRuleSpecialSave(html, null, boItemName, rowIndx, true);
}

function saveTEXTAREACallBack(boItemName) {
	var value = $("#" + boItemName).val();
	parent.updateRuleSpecialSave(value, null, boItemName, rowIndx, true);
}
