$(document).ready(function () {
	window.isReadonly = true;
	if (window.needReadonlyScheme === true) {
		//只读方案配置，不需要执行ready，只调用changeFormToReadonly
		window.isReadonly = false;
	}
	if (window.isReadonly) {
		changeFormToReadonly($(document));
	}
});

function changeFormToReadonly($dom) {
	$dom = $dom == null ? $(document) : $dom;
	//流程列表
	$dom.find(".item_row .aws_i18n_setting_holder,#applyToSub").remove();
	//人工任务属性
	$dom.find(".awsui-user-profile").removeAttr("userid").removeAttr("userid");
	$dom.find(".if_skin_all_check,.removeAll,.awsui-address-del,.awsui-item-,#SettingRouteRefDialog button.blue,#fixbackcontent i").remove();
	//工商查询
	$dom.find("tbody#dataMapping tr td:last-child").remove();
	$dom.find("#frmMain button.awsui-btn").each(function () {
		if ($(this).attr("onclick") && $(this).attr("onclick").indexOf("addMapping") > -1) {
			$(this).remove();
		}
	});
	//流程里程碑
	$dom.find("#taskTbody .icon img").remove();
	$dom.find("#tab td img[onclick^=addRow]").remove();
	//电子印章
	$dom.find("#frmMain td a").each(function () {
		if ($(this).attr("onclick") && $(this).attr("onclick").indexOf("openCachetSetting") > 0) {
			$(this).parent().parent().remove();
		}
	});
	//滑竿颜色
	if ($dom.find("#unitColor").length > 0) {
		$dom.find("#unitColor").after("<input style='width: 93%' disabled value='" + $dom.find("#unitColor").val() + "' class='txt'>");
		$dom.find("#unitColor").remove();
	}
	if ($dom.find("#penColor").length > 0) {
		$dom.find("#penColor").after("<input style='width: 93%' disabled value='" + $dom.find("#penColor").val() + "' class='txt'>");
		$dom.find("#penColor").remove();
	}
	setTimeout(function () {
		$dom.find("select").next().find('.select2-selection').unbind("keydown");
	}, 500);
	setTimeout(function () {
		//pal树组件
		$("input[id^=_awsui_combobox_]").attr("disabled", "disabled").width($("input[id^=_awsui_combobox_]").parent().width());
		$("input[id^=_awsui_combobox_]").parent().attr("disabled", "disabled");
		$("input[id^=_awsui_combobox_]").parent().find(".aws-combobox-icons").remove();
	}, 100);
	setTimeout(function () {
		//dw日历
		var ff = false;
		if ($("#pc_timer_field").length > 0) {
			var vv = $("#pc_timer_field option:selected").html();
			if (!vv) {
				ff = true;
			}
			$("#pc_timer_field").prev().html(vv);
		}
		if ($("#pc_calendar_field").length > 0) {
			var cc = $("#pc_calendar_field option:selected").html();
			if (!cc) {
				ff = true;
			}
			$("#pc_calendar_field").prev().html(cc);
		}
		if (ff) {
			setTimeout(function () {
				var vv = $("#pc_timer_field option:selected").html();
				$("#pc_timer_field").prev().html(vv);
				var cc = $("#pc_calendar_field option:selected").html();
				$("#pc_calendar_field").prev().html(cc);
			}, 300);
		}
	}, 200);
	$dom.find(".editmailicon,#td_cc_service .awsui-iconfont").remove();
	$dom.find(".viewmailicon").css("padding-right", "0px");
	$dom.find(".helpclshidden,.processEventNameCls .delButton,.remove-item-op,#addContions").remove();
	$dom.find(".awsui-container-menu-btn,.icon-address ").addClass("disable").removeClass("active");
	$dom.find('.console-item,.icon-address,input,#defaultBtn').unbind('click');
	$dom.find(".console-menu-btn").each(function () {
		if ($(this).find('.awsui-iconfont').length > 0 && $(this).attr('id') != 'skip_if_btn') {
			$(this).off("hover");
			$(this).off("click");
			$(this).unbind("mouseover");
			$(this).css("cursor", "default");
		}
	});
	$dom.find(".console-item,#defaultBtn,#singleTmpBtn,#fixCopyTmpBtn,#greenBallImg,#yellowBallImg,#grayBallHref").css("cursor", "default");
	$dom.find(".forms-icon.up,.forms-icon.down,.test_run").remove();
	$dom.find(".awsui-numberbox-arrow ").addClass('disable').height(24);
	$dom.find(".console-menu-btn-active").removeClass('console-menu-btn-active');
	$dom.find(".txt").addClass("disable").attr("readonly", "readonly").attr("disabled", "disabled");
	$dom.find(".awsui-input,.awsui-textbox,.awsui-at").addClass("disable").attr("disabled", "disabled");
	$dom.find(".aws-i18n-icon").hide();
	$dom.find(".aws_i18n_setting_holder").unbind("click");
	$dom.find(".aws_i18n_setting_holder").attr("awsui-qtip", "");
	$dom.find(".aws_i18n_setting_holder").attr("title", "");
	$dom.find(".aws_i18n_setting_holder").addClass("aws_i18n_setting_holder_readonly");
	$dom.find("select,.awsui-item").attr("disabled", "disabled").addClass("disable");
	$dom.find(".awsui-select").parent().addClass("disable");
	$dom.find(".awsui-select").prev().addClass("disable");
	$dom.find("textarea").addClass("disable").attr("disabled", "disabled");
	$dom.find(".switchery").css("cursor", "default");
	$dom.find(".required").removeClass("required");
	$dom.find("input[type=checkbox],input[id^=_awsui_combobox],input[type=radio],#dictionryName_Tip").attr("disabled", 'disabled').addClass("disable");
	$dom.find(".iradio_minimal-grey").addClass("disable");
	$dom.find("input[type=radio]").parent().addClass("disable");
	$dom.find("input[type=radio]").attr("disabled", "disabled");
	$dom.find("select").next().find('.select2-selection').unbind("keydown");
	$dom.find("select").next().find('.select2-selection').unbind("click");
	$dom.find("#awsui-address-createUser_addr").unbind("click");
	$dom.find("#awsui-address-createUser_addr").unbind("dblclick");
	$dom.find("#awsui-address-createUser_addr .select2-search__field").remove();
	$dom.find("#dictionryName_Tip .aws-combobox-icons").remove();
	$dom.find("textarea").each(function () {
		if ($(this).attr("codemirror") == "codemirror") {
			$(this).next().addClass("disabled");
			$(this).next().find(".rightDiv").remove();
			window[$(this).attr("id") + "_Codemirror"].setOption("readOnly", "nocursor");
		}
	});
	$dom.find("input").each(function () {
		if ($(this).attr("codemirror") == "codemirror") {
			$(this).next().addClass("disabled");
			$(this).next().find(".rightDiv").remove();
			window[$(this).attr("id") + "_Codemirror"].setOption("readOnly", "nocursor");
		}
		if ($(this).attr("data-switchery") == "true") {//开关
			var switchButton = eval($(this).attr("id") + "SwBtn");
			switchButton.disable();
		}
		if ($(this).hasClass("select2-hidden-accessible")) {//select2
			$(this).prop("disabled", true);
			$(this).next().find(".select2-selection").off("keydown");
		}
		if ($(this).hasClass("awsui-combobox")) {
			$(this).prev().attr("readonly", "readonly");
			$(this).prev().addClass("disable");
		}
		if ($(this).parent().hasClass('icheckbox_minimal-grey')) {
			$(this).parent().addClass("disable");
		}
	});
	$dom.find('.readonlyHide').remove();
	if ($dom.find("#parent_address").length > 0) {
		$dom.find("#parent_address").find('.awsui-container-menu i').removeAttr('onclick').unbind('click');
		$dom.find('.awsui-container-menu .active').removeClass('active');
	}
	//dw 数据导入配置
	$("#addform,.deletebtn,#addbotab,button#addBtn,div.flopName buttons.red,#saveBtn").remove();
}

