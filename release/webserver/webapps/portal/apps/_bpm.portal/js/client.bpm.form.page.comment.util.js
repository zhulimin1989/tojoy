/*!
 * =====================================================
 * AWS表单审核菜单公共库文件，用于校验审核菜单以及获取审核菜单信息
 * v1.0 (http://www.actionsoft.com.cn)
 * 发布后文件名：client.bpm.form.page.comment.util.js
 * =====================================================
 */
$(function () {
	if ($("#isMobile").val() != 'true') {
		//移动端在AWSFormUI.initMobileUI中处理
		commentOptionCustom.customCommentHide();
	}
	var originRequired = $("#msg").parent().hasClass("required");
	$("#msg").data("originRequired",originRequired);
	function commentChangeEvent(win, $commentObj) {
		try {
			win.auditMenuChange($commentObj);
		} catch (e) {
		}
	}

	//审核菜单change事件
	if (window.auditMenuChange && typeof (window.auditMenuChange) == "function") {
		if ($('input[name=commentOption]').length > 0) {//radiobutton形式(表单内)
			if ($('input.awsui-radio[name=commentOption]').length > 0) {//pc端
				$('input[name=commentOption]').on("ifChanged", function () {
					commentChangeEvent(window, $(this));
				});
			} else {//移动端
				// $('input[name=commentOption]').on("change", function () {
				// 	commentChangeEvent(window, $(this));
				// });
				$('input[name=commentOption]').on("click.radioCheck", function () {
					commentChangeEvent(window, $(this));
				});
			}
			$('input[name=commentOption]').each(function (i) {
				if ($(this).prop("checked")) {
					commentChangeEvent(window, $(this));
					return false;
				}
			});
		} else if ($('select[name=commentOption]').length > 0) {//select形式(工具栏)
			$('select[name=commentOption]').on('change', function () {
				commentChangeEvent(window, $(this));
			});
		}
	} else {
		if ($("#commentPositionType").val() == "1") {
			if (window.parent.auditMenuChange && typeof (window.parent.auditMenuChange) == "function") {//办理窗口
				if ($('input[name=commentOption]').length > 0) {//radiobutton形式
					$('input[name=commentOption]').on("ifChanged", function () {
						commentChangeEvent(window.parent, $(this));
					});
					$('input[name=commentOption]').each(function (i) {
						if ($(this).prop("checked")) {
							commentChangeEvent(window.parent, $(this));
							return false;
						}
					});
				}
			}else{
				if ($("#isMobile").val() != 'true') {
					commentMsgRequiredPC();
					$('input[name=commentOption]').on("ifChanged", function () {
						commentMsgRequiredPC();
					});
				}
			}
		}else{
			if ($("#isMobile").val() != 'true') {
				commentMsgRequiredPC();
				$('input[name=commentOption]').on("ifChanged", function () {
					commentMsgRequiredPC();
				});
			}
		}
	}
	if ($("#isMobile").val() == "true") {
		//解决部分机型点击审核留言键盘遮挡留言
		$(window).on("resize.keyBoard", function () {
			if ($("#msg").is(":focus")) {
				$(window).scrollTop($("form").height());
			}
		});
	}
});
function commentMsgRequiredMobile($commentObj){
	var msgRequired = $commentObj.attr("msgRequired");
	if(msgRequired == -1){//不控制
		var originRequired = $("#DlgCommentZone #msg").data("originRequired");
		if(originRequired){
			msgRequired = 1;
		}else{
			msgRequired = 0;
		}
	}
	var item = $("#DlgCommentZone #msg");
	if (msgRequired==1) {//添加必填星号
		//普通文本框
		var span = $("<span class='required'></span>");
		if ($.browser.isFirefox) { //
			span.css("display", "block");
		}
		if (item.parent().hasClass("norequired")) {
			item.parent().removeClass("norequired").addClass("required");
		} else {
			if (!item.parent().is("span")) {
				item.after(span);
				span.append(item);
			}
		}
	} else {//需要隐藏必填星号
		if (item.parent().hasClass("required")) {
			item.parent().removeClass("required").addClass("norequired");
		}
	}
}
function commentMsgRequiredPC(){
	var msgRequired = $('input[name=commentOption]:checked').attr("msgRequired");
	if(msgRequired == -1){//不控制
		var originRequired = $("#ActionsoftCommentZone #msg").data("originRequired");
		if(originRequired){
			msgRequired = 1;
		}else{
			msgRequired = 0;
		}
	}
	var item = $("#ActionsoftCommentZone #msg");
	if (msgRequired==1) {//添加必填星号
		//普通文本框
		var span = $("<span class='required'></span>");
		if ($.browser.isFirefox) { //
			span.css("display", "block");
		}
		if (item.parent().hasClass("norequired")) {
			item.parent().removeClass("norequired").addClass("required");
		} else {
			if (!item.parent().is("span")) {
				item.after(span);
				span.append(item);
			}
		}
	} else {//需要隐藏必填星号
		if (item.parent().hasClass("required")) {
			item.parent().removeClass("required").addClass("norequired");
		}
	}
}
//审核菜单在工具栏上时留言意见
function commentMsgRequiredToolbar($commentObj){
	var msgRequired = $commentObj.attr("msgRequired");
	if(msgRequired == -1){//不控制
		var originRequired = $("#cmt_msg").data("originRequired");
		if(originRequired){
			msgRequired = 1;
		}else{
			msgRequired = 0;
		}
	}
	var cmtitem = $("#cmt_msg");
	var item = $("#ActionsoftFormToolbarCommentZone #msg");
	if (msgRequired==1) {//添加必填星号
		//普通文本框
		var span = $("<span class='required'></span>");
		if ($.browser.isFirefox) { //
			span.css("display", "block");
		}
		if (item.parent().hasClass("norequired")) {
			item.parent().removeClass("norequired").addClass("required");
		} else {
			if (!item.parent().is("span")) {
				item.after(span);
				span.append(item);
			}else{
				item.parent().addClass("required");
			}
		}
		if (cmtitem.parent().hasClass("norequired")) {
			cmtitem.parent().removeClass("norequired").addClass("required");
		} else {
			if (!cmtitem.parent().is("span")) {
				cmtitem.after(span);
				span.append(cmtitem);
			}
		}
	} else {//需要隐藏必填星号
		if (item.parent().hasClass("required")) {
			item.parent().removeClass("required").addClass("norequired");
		}
		if (cmtitem.parent().hasClass("required")) {
			cmtitem.parent().removeClass("required").addClass("norequired");
		}
	}
}
/**
 * 校验审核菜单
 */
function checkCommentInfo(type) {
	var gotoCommentZone = function (isMsg) {
		try {
			var pos = $("#ActionsoftCommentZone").offset().top;
			$("html,body").animate({
				scrollTop: pos
			}, 500);
			if (isMsg) {
				$("#msg").focus();
			}
		} catch (e) {
		}
	};
	if (!type && window.AWSFormMainUtil && !AWSFormMainUtil.checkSaveAndTransactBtn() && ($("#openState").val() != "11")) {
		return true;
	}
	if ($("#openState").val() == "11" && $("#commentPositionType").val() == "2") {
		return true;
	}
	var commentIdVal;
	var commentChecked;
	var commentOption;
	var opinionOptionRequired;
	var msg;
	var opinionFileRequired;
	var files;
	var checkCommentFn = function (commentChecked, commentOption, opinionOptionRequired, msg, opinionFileRequired, files) {
		if ((commentChecked != undefined && commentChecked == false) || commentOption == "") {
			$.simpleAlert("close");
			if (typeof (WebOffice2015) == "function") {
				$.simpleAlert(请选择审核菜单, "info", {
					model: true,
					callback: gotoCommentZone
				});
			} else {
				$.simpleAlert(请选择审核菜单, "info", {
					callback: gotoCommentZone
				});
			}
			return false;
		}
		msg = $.trim(msg);
		if (opinionOptionRequired == true && msg != undefined && msg.length == 0) {
			$.simpleAlert("close");
			if (typeof (WebOffice2015) == "function") {
				$("#msg").focus();
				$.simpleAlert(意见留言不允许为空, "info", {model: true});
			} else {
				$("#msg").focus();
				$.simpleAlert(意见留言不允许为空, "info");
			}
			if ($("#commentPositionType").val() == "2") {
				$("#commentMsg").trigger("click");
			}
			return false;
		}
		if (msg != undefined && msg.length > 0 && msg.length > formRuntimeParam.commentMaxLength) {
			$.simpleAlert("close");
			if (typeof (WebOffice2015) == "function") {
				$.simpleAlert(意见留言不允许超过 + formRuntimeParam.commentMaxLength + 字, "info", {model: true});
			} else {
				$.simpleAlert(意见留言不允许超过 + formRuntimeParam.commentMaxLength + 字, "info");
			}
			return false;
		}
		if (opinionFileRequired == true && files != undefined && files.length == 0) {
			$.simpleAlert("close");
			if (typeof (WebOffice2015) == "function") {
				$.simpleAlert(请为审核意见上传附件, "info", {model: true});
			} else {
				$.simpleAlert(请为审核意见上传附件, "info");
			}
			if ($("#commentPositionType").val() == "2") {
				//$("#ActionsoftFormToolbarCommentFilesBtn").trigger("click");
			}
			return false;
		}
		return true;
	};
	var commentSize = parseInt($("#commentSize").val());
	var checked = false;
	jQuery("input[name='commentOption']").each(function (index, element) {
		if ($(element).prop("checked") == true) {
			checked = true;
		}
	});
	if ($("#isMobile").val() == 'true') {
		var commentZoneId = "#ActionsoftCommentZone";
		var optionLength = $(commentZoneId + " input[name='commentOption']").length;
		$(commentZoneId + " input[name='commentOption']").each(function (index, element) {
			if ($(element).prop("checked") == true) {
				commentOption = $(element).val();
				checked = true;
			}
		});
		commentIdVal = $("#commentId").val();
		if (commentIdVal != undefined) {
			if ($("#transactSingleTap").val() == 'true' && $("#mobileCommentOpenDialog").val() == '2' && $("#DlgCommentZone").length > 0
			) {
				opinionOptionRequired = $("#DlgCommentZone textarea[name='msg']").parent().hasClass("required");
				msg = $("#DlgCommentZone textarea[name='msg']").val();
			} else {
				opinionOptionRequired = $(commentZoneId + " textarea[name='msg']").parent().hasClass("requiredMobile");
				msg = $(commentZoneId + " textarea[name='msg']").val();
			}
			if (optionLength > 0) {
				commentChecked = checked;
			}
			try {
				opinionFileRequired = parent.$("#commentFilesBtn").parent().parent().hasClass("requiredMobile");
			} catch (e) {
			}
			files = $("#commentFiles").val();
			return checkCommentFn(commentChecked, commentOption, opinionOptionRequired, msg, opinionFileRequired, files);
		}
	} else {
		if (commentSize == 0) {//没有审核菜单，或者审核菜单在执行窗口
			var container = '';
			if ($("#commentPositionType").val() == "2") {
				container = parent;
			}
			opinionOptionRequired = $("#msg").parent().hasClass("required");
			msg = $("#msg").val();
			opinionFileRequired = $("#commentFilesBtn").parent().hasClass("required");
			files = $("#commentFiles").val();
			return checkCommentFn(commentChecked, commentOption, opinionOptionRequired, msg, opinionFileRequired, files);
		} else {
			commentIdVal = $("#commentId").val();
			if (commentIdVal != undefined) {
				if ($("#commentPositionType").val() == "0" || $("#commentPositionType").val() == "1") {//表单内
					commentChecked = checked;
					if ($("#ActionsoftCommentZone").find("#commentList").html() == "") {//特殊情况，审核菜单没有显示，跳转等待的特殊情况
						commentChecked = true;
					}
					opinionOptionRequired = $("#msg").parent().hasClass("required");
					msg = $("#msg").val();
					opinionFileRequired = $("#commentFilesBtn").parent().hasClass("required");
					files = $("#commentFiles").val();
					if ($("#commentPositionType").val() == "2") {
						var flag = checkCommentFn(commentChecked, commentOption, opinionOptionRequired, msg, opinionFileRequired, files);
						if (!flag && $("#dialog-comment").css("display") == 'none') {
							if ($("#dialog-comment").parents().hasClass("awsui-popbox")) {
								$("#dialog-comment").appendTo("body");
							}
							$("#dialog-comment").dialog({
								height: 330,
							});
						}
						return flag;
					} else {
						return checkCommentFn(commentChecked, commentOption, opinionOptionRequired, msg, opinionFileRequired, files);
					}
				} else if ($("#commentPositionType").val() == "2") {//工具栏
					commentOption = $("#commentOption option:selected").val();
					opinionOptionRequired = $("#msg").parent().hasClass("required");
					msg = $("#msg").val();
					opinionFileRequired = $("#dialog-comment").find("#commentFilesBtn").parent().hasClass("required");
					if (window.formRuntimeParam.toolbarPosition === "bottom") {
						opinionFileRequired = $("#commentFilesBtn").parent().hasClass("required");
					}
					files = $("#commentFiles").val();
					var flag = checkCommentFn(commentChecked, commentOption, opinionOptionRequired, msg, opinionFileRequired, files);
					if (!flag && $("#dialog-comment").css("display") == 'none') {
						if ($("#dialog-comment").parents().hasClass("awsui-popbox")) {
							$("#dialog-comment").appendTo("body");
						}
						$("#dialog-comment").dialog({
							height: 330,
						});
					}
					return flag;
				}
			}
		}
	}
	return true;
}

/**
 * 获取审核菜单的信息
 * @param {Object} commentZoneId
 */
function getCommentInfo(commentZoneId) {
	if (commentZoneId == undefined) {
		commentZoneId = "";
		if ($("#commentPositionType").val() == "0") {//表单内
			commentZoneId = '#ActionsoftCommentZone';
		} else if ($("#commentPositionType").val() == "2") {//工具栏
			commentZoneId = '#ActionsoftFormToolbarCommentZone';
		}
	}
	var commentInfo = {};
	var isSelected = false;
	var isValidateForm = true;
	var commentOption = "";
	var msg = "";
	var commentIdVal = "";
	var isCommentCreate = true;
	var hasFiles = false;//是否有附件
	//非保存，办理操作时，只处理审核意见，不处理审核菜单
	//但是，扩展的保存时，不处理审核意见
	if ($("#commentPositionType").val() != "1") {
		if (AWSFormMainUtil.checkExtendBtn()) {
			return commentInfo;
		}
	}
	if ($("#isMobile").val() == 'true') {
		commentZoneId = "#ActionsoftCommentZone";
		msg = $(commentZoneId + " textarea[name='msg']").val();
		if ($("#transactSingleTap").val() == 'true' && $("#mobileCommentOpenDialog").val() == '2' && $("#DlgCommentZone").length > 0) {
			msg = $("#DlgCommentZone textarea[name='msg']").val();
		}
		$(commentZoneId + " input[name='commentOption']").each(function (index, element) {
			if ($(element).prop("checked") == true) {
				commentOption = $(element).val();
				isSelected = true;
				isValidateForm = $(element).attr("isValidateForm") == "true" ? true : false;
			}
		});
		commentIdVal = $("#commentId").val();
		isCommentCreate = $("#isCommentCreate").val();
		hasFiles = $("#DOM_AWS_OPINION_MSG_FilesTable .comment_file_item").length > 0;
	} else {
		if ($("#commentPositionType").val() == "0" || $("#commentPositionType").val() == "1") {//表单内或者执行窗口
			msg = jQuery(commentZoneId + " textarea[name='msg']").val();
			jQuery(commentZoneId + " input[name='commentOption']").each(function (index, element) {
				if ($(element).prop("checked") == true) {
					commentOption = $(element).val();
					isSelected = true;
					isValidateForm = $(element).attr("isValidateForm") == "true" ? true : false;
				}
			});
			commentIdVal = $("#commentId").val();
			isCommentCreate = $("#isCommentCreate").val();
			hasFiles = $("#DOM_AWS_OPINION_MSG_FilesTable .comment_file_item").length > 0;
			if ($("#commentPositionType").val() == "1") {
				hasFiles = true;
			}
		} else if ($("#commentPositionType").val() == "2" || $("#commentPositionType").val() == "3") {//工具栏
			msg = $(commentZoneId + " textarea[name='msg']").val();
			commentOption = $(commentZoneId + " #commentOption option:selected").val();
			if (commentOption == undefined) {
				commentOption = "";
			}
			isValidateForm = $(commentZoneId + " #commentOption option:selected").attr("isValidateForm") == "true" ? true : false;
			if (commentOption.length > 0) {
				isSelected = true;
			}
			commentIdVal = $("#commentId").val();
			isCommentCreate = $("#isCommentCreate").val();
			hasFiles = $("#DOM_AWS_OPINION_MSG_FilesTable .comment_file_item").length > 0;
		}
	}
    commentInfo["msg"] = msg ? msg.replace(/\%/g, "%25") : "";
	commentInfo["isSelected"] = isSelected;
	commentInfo["isValidateForm"] = isValidateForm;
	commentInfo["commentOption"] = commentOption;
	commentInfo["commentId"] = commentIdVal == undefined ? "" : commentIdVal;
	commentInfo["isCommentCreate"] = (isCommentCreate == true || isCommentCreate == "true") ? true : false;
	commentInfo["hasFiles"] = hasFiles;
	if (window.isMobile) {
		commentInfo["setComments"] = $("#setCommentsBtn #setCommen:checked").length > 0 ? true : false;
	} else {
		commentInfo["setComments"] = $("#setCommon").prop("checked");
	}
	commentInfo["processDefId"] = $("#processDefId").val();
	//添加属性设置是否为常用审核菜单
	return commentInfo;
}

/**
 * 获取审批意见库dialog
 * @param callback 点击某一条审批意见的回调函数（封装回填审批留言和审核菜单的逻辑）
 */
function getCommentsLib(taskInstId, callback) {
	var dialogHeight = 400;
	if ($("#commentPositionType").val() == 1) {
		dialogHeight = 220;
	}
	var contentHeight = dialogHeight - 80;
	$(document.body).append('<div title="' + 请选择审核菜单 + '" style="width:600px;height:' + dialogHeight + 'px;display:none;" id="commentsLibDialog"></div>');
	awsui.ajax.request({
		url: './jd',
		type: 'POST',
		alert: false,
		data: {
			sid: $('#sid').val(),
			cmd: "CLIENT_BPM_FORM_COMMENTS_LIB_JSON",
			taskInstId: taskInstId,
			type: "oldComments"
		},
		success: function (r) {
			if (r.result == 'ok') {//构建页面
				var html = '<div class="dialog-wrap dlg-content" style="overflow-y:auto;overflow-x:hidden;height:' + contentHeight + 'px;">';
				html += '<div style="padding-top: 5px;padding-left: 10px;"><input id="commentsLibSearchInput" type="text" placeholder="输入关键词模糊搜索..." class="awsui-input" style="width:562px;"/></div>';
				var commentsLibJA = r.data;
				for (var key in commentsLibJA) {
					var commentsLibJO = commentsLibJA[key];
					html += "<fieldset><legend style='font-size:18px;padding:3px 5px;margin: 5px 8px;'>" + commentsLibJO.name + "</legend>";
					html += "<table style='table-layout: fixed;font-size:14px;width:100%;' class='awsui-ux table-hover'><tbody>";
//					<th width='80%'>意见留言</th><th width='20%'>审核菜单</th>
					var lib = commentsLibJO.lib;
					for (var i = 0; i < lib.length; i++) {
						html += "<tr style='cursor:pointer;' onclick=\"javascript:" + callback + "('" + escape(lib[i].msg) + "','" + escape(lib[i].menus) + "')\">";
						html += "<td style='padding-left: 15px;padding-bottom:5px;border-bottom:1px solid #efebeb;white-space: normal;'>" + lib[i].menus + "</td>";
						html += "<td style='word-wrap: break-word;white-space: normal;width:80%;padding-bottom:5px;border-bottom:1px solid #efebeb;'>" + lib[i].msg + "</td>";
						html += "</tr>";
					}
					html += "</tbody></table></fieldset>";
				}
				html += "</div>";
				$("#commentsLibDialog .dlg-title").after(html);
				$("#commentsLibSearchInput").buttonedit({
					isClearData: true,
					onClick: commentsLibSearch,
					onLiveSearch: commentsLibSearch
				});
				$("#commentsLibSearchInput").css("width", "562px");
				$("#commentsLibSearchInput").off('keypress').on('keypress', function (e) {
					if (e.which === 13) {
						commentsLibSearch();
					}
				});
				$("#commentsLibSearchInput").parent().find('span.removeAll').on('click.commentLib', function () {
					$("#commentsLibSearchInput").val('');
					commentsLibSearch();
				});
			} else {
				$.simpleAlert(r.msg, r.result, 1500);
			}
		}
	});
	$("#commentsLibDialog").dialog({
		scrollDiv: '#commentsLibDialog > .dlg-content',
		onClose: function () {
			$("#commentsLibDialog").remove();
		},
		buttons: [{
			text: 关闭, handler: function () {
				$("#commentsLibDialog").dialog("close");
			}
		}]
	});
}

/**
 * 常用审批意见过滤
 */
function commentsLibSearch() {
	var fieldsets = $('#commentsLibDialog fieldset');
	var keywords = $('#commentsLibSearchInput').val();
	if (keywords === '') {
		$('#commentsLibDialog fieldset').show();
		$('#commentsLibDialog tr').show();
	} else {
		fieldsets.each(function () {
			var fieldset = $(this);
			fieldset.hide();
			fieldset.find('tr').each(function () {
				var tr = $(this);
				tr.hide();
				if (tr.find('td:first').text().indexOf(keywords) >= 0) {
					tr.show();
					fieldset.show();
				} else if (tr.find('td:last').text().indexOf(keywords) >= 0) {
					tr.show();
					fieldset.show();
				}
			});
		});
	}
}

var commentOptionCustom = {
	customCommentHide: function () {
		var win = $("#Comment_Exec_Window").length > 0 ? parent : window;
		if (!win.customCommentHide) {
			return;
		}
		this.isMobile = $("#isMobile").val() == 'true';
		//窗口内
		var optionComments = [];
		if (this.isMobile) {
			$("#ActionsoftCommentZone input[name=commentOption]").each(function () {
				optionComments.push({
					text: $(this).val(),
					id: $(this).attr("id"),
					$dom: $(this)
				})
			});
		} else {
			var checkRadios = $("input[name=commentOption]");
			checkRadios.each(function () {
				optionComments.push({
					text: $(this).val(),
					id: $(this).attr("id"),
					$dom: $(this)
				})
			});
			if (checkRadios.length == 0) {
				var btns = $("button[actionname]");
				if (btns.length > 0) {
					btns.each(function () {
						optionComments.push({
							text: $(this).attr("actionname"),
							id: $(this).attr("id"),
							$dom: $(this)
						})
					});
				}
			}
		}
		this.doCommentHide(optionComments);
	},
	doCommentHide: function (optionComments) {
		var win = $("#Comment_Exec_Window").length > 0 ? parent : window;
		for (var i = 0, size_i = optionComments.length; i < size_i; i++) {
			var optionComment = optionComments[i];
			if (win.customCommentHide(optionComment)) {
				if (this.isMobile) {
					optionComment.$dom.attr("name", "commentOption_hide");
				} else {
					if (optionComment.$dom.is("input")) {
						optionComment.$dom.parent().hide();
						optionComment.$dom.parent().next().hide();
					} else {
						optionComment.$dom.hide();
					}
				}
			}
		}
	}
}

var mobileAddressUI = {//列表组件由原来的覆盖整页的样式改为actionsheet样式
	configs: {},//存储数据，能够js赋值
	init: function (boItemName, config) {
		// if (!this.configs[boItemName]) {
		// 	this.configs[boItemName] = config;
		// }
		// let st = `<style>
		// .aws-addressUI-title{
		// 	    padding: 10px 12px;
		// 		border-bottom: 1px solid #eaeaea;
		// 		background: #f7f7f7;
		// 		font-size: 14px;
		// 		display: flex;
		// 		align-items: center;
		// }
		// .aws-addressUI-title .mui-icon-search{
		// 	    margin-left: auto;
		// }
		// .aws-addressUI-select{
		// color:#3f88e8;
		// }
		// .aws-addressUI-path{
		// 	overflow: auto;
		// 	width:calc(100% - 5px);
		// }
		// .aws-addressUI-spe{
		// 	margin: 0 4px;
		// }
		// 	#addressActionSheetContent.mui-table-view{
		// 			 color:#000;
		// 			text-align: left;
		// 			font-size: 14px;
		// 	}
		// 	.aws-addressUI-cell-pinyin{
		// 			font-size: 12px;
		// 			color: #bcbcbc;
		// 			margin-right: 8px;
		// 			width: 8px;
		// 			height: 10px;
		// 			display: inline-block;
		// 	}
		// 	.aws-addressUI-cell{
		// 		padding: 8px 15px;
		// 	}
		// 	.aws-addressUI-cell-select{
		// 		color:#3f88e8;
		// 		background-color: #eaf4ff;
		// 	}
		// 	.aws-addressUI-cell.aws-addressUI-group{
		// 		font-size: 12px;
		// 		padding: 0px 4px;
		// 		margin: 0 9px;
		// 		background-color: lightgrey;
		// 		height: 20px;
		// 	}
		// </style>`;
		// $("body").append(st);
		// mui($('#' + boItemName + '_mobileopen').parent().parent()).off('tap', '.mui-icon-div').on('tap', '.mui-icon-div', function (e) {
		// 	$(this).blur();
		// 	mobileAddressUI.openActionSheet(boItemName, config, null, {isBlur: false});
		// 	e.stopPropagation();
		// });
	},
	buildPath: function (config) {
		var html = [];
		html.push("<div class=\"aws-addressUI-title\">");
		html.push("<div class='aws-addressUI-path'>");
		html.push("<span class='aws-addressUI-select'>北京</span>");
		html.push("<span class='aws-addressUI-spe'>/</span>");
		html.push("<span>海淀区</span>");
		html.push("<span class='aws-addressUI-spe'>/</span>");
		html.push("<span>西二旗</span>");
		html.push("</div>");
		html.push("<span class=\"mui-icon mui-icon-search\" style=\"position: relative;\"></span></span></span>");
		html.push("</div>");
		return html.join("");
	},
	buildItems: function (boItemName, config, data, selVal) {
		var html = [];
		for (var i = 0; i < data.length; i++) {
			var obj = data[i];
			var name = obj.name;
			var value = obj.value;
			var checked = "";
			var checkedAttr = "";
			if (value == selVal) {
				checked = "background-color: #e9e9e9;";
			}
			var p = "Y";
			var pinyin = "<div class='aws-addressUI-cell-pinyin'>" + p + "</div>";
			//	html.push("<li list=\"true\" class=\"aws-addressUI-cell aws-addressUI-group\" value=\"",value,"\">","省","</li>");
			html.push("<li list=\"true\" class=\"aws-addressUI-cell", value == selVal ? " aws-addressUI-cell-select" : "", "\" value=\"", value, "\">", pinyin, name, "</li>");
		}
		return html.join("");
	},
	getRemoteData:function(){

	},
	openActionSheet: function (boItemName, config, boId, params) {
		var values = "";
		if (boId) {
			values = $("#" + boId).find("input[name='" + boItemName + "']").val();
		} else {
			values = $("#" + boItemName).val();
		}
		var addressActionSheetHeight = $(window).height() * 0.7;
		var resultsSearch = true;
		var html = '';
		var data = [
			{name: "北京市", value: 4561, s: 33},
			{name: "天津市", value: 451, s: 33},
			{name: "上海市", value: 456, s: 33},
			{name: "重庆市", value: 561, s: 33},
			{name: "吉林省", value: 456, s: 33},
			{name: "河北省", value: 461, s: 33},
			{name: "山东省", value: 456, s: 33},
			{name: "江苏省", value: 461, s: 33},
			{name: "安徽省", value: 456, s: 33},
			{name: "浙江省", value: 461, s: 33},
			{name: "福建省", value: 46, s: 33}];
		html += '<div id="addressActionSheet" class="mui-popover mui-popover-bottom mui-popover-action mui-picture" style="height: ' + addressActionSheetHeight + 'px;">';
		html += '<div id="address-mui-scroll-wrapper" class="mui-scroll-wrapper" style="height: calc(100% - 68px);background: #f7f7f7; border-radius: 2px;">';
		html += '<div class="mui-scroll">';
		html += this.buildPath(boItemName, config);
		html += '	<ul id="addressActionSheetContent" class="mui-table-view" style="margin-left:0;margin-right:0;margin-top: 0;">';
		html += '		<li id="noCondItem" class="mui-table-view-cell" style="display: none;"><a href="#">没有符合条件的记录</a></li>';
		html += this.buildItems(boItemName, config, data, 4561);
		html += '	</ul>';
		html += '</div>';
		html += '</div>';
		<!-- 取消菜单 -->
		html += '<ul class="mui-table-view" style="margin-left:0;margin-right:0;position: fixed;left:0;bottom:0;width:100%">';
		html += '	<li class="mui-table-view-cell">';
		html += '		<a href="#addressActionSheet"><b>取消</b></a>';
		html += '	</li>';
		html += '</ul>';
		html += '</div>';
		//如果已经存在则删除
		var $addressActionSheet = $('#addressActionSheet');
		if ($addressActionSheet.length > 0) {
			$addressActionSheet.remove()
		}
		$(document.body).append(html);
		//绑定item的click事件
		$("#addressActionSheet li.mui-table-view-cell").off("click").on("click", function () {
			mobileAddressUI.checkItem($(this), boItemName, config, boId);
		});
		mui('#addressActionSheet').popover('show');
		var muiScroll = mui('#address-mui-scroll-wrapper').scroll();
		var win = window;
		try {
			if (parent.DWcustomSet == null && parent.$("#boItemNameSearch_div").length > 0) {
				win = parent;
			}
		} catch (e) {
		}

		function search() {
			$("#addressActionSheet li.mui-table-view-cell[list=false]").remove();
			var keyWord = win.$("#addressSearcher").val().trim().toLowerCase();
			$('#addressActionSheetContent li[id!=noCondItem]').each(function () {
				var key = $(this).attr('value').toLowerCase();
				var value = $(this).children('a').text().toLowerCase();
				if (key.indexOf(keyWord) >= 0 || value.indexOf(keyWord) >= 0) {
					$(this).show();
				} else {
					$(this).hide();
				}
			});
			if ($('#addressActionSheetContent li[id!=noCondItem]:visible').length == 0) {//没搜索到
				if (config.editable == "false" || config.isAdvance == 'false') {
					$('#noCondItem').show();
				} else {//把当前搜索的值拼成item
					var html = '<li list="false" class="mui-table-view-cell value="' + keyWord + '"><a href="#">' + keyWord + '</a></li>';
					$('#addressActionSheetContent').append(html);
					$("#addressActionSheet li.mui-table-view-cell[list=false]").off("click").on("click", function () {
						mobileAddressUI.checkItem($(this), boItemName, config, boId);
					});
				}
			} else {
				$('#noCondItem').hide();
			}
		}

		win.$("#addressSearcher").next().off("tap").on("tap", function () {
			search()
		});
		win.$("#addressSearcher").on("keyup", function (e) {
			if (e.keyCode == 13) {
				search()
			}
		});
		//滚动到选中位置
		var $checked = $('.mui-table-view-cell[checked=true]');
		if ($checked.length > 0) {
			//改用mui的scroll后该滚动方法失效
			// $('#addressActionSheet ul').animate({
			// 	scrollTop: $checked.position().top - 43 * 3 //最多展示7个，减去3个高度居中
			// }, 500);
			muiScroll.scrollTo(0, -($checked.position().top - 43 * 3), 10);
		}
		mobileAddressUI.scrollTop = getBodyScrollTop();
	},
	checkItem: function ($this, boItemName, config, boId) {
		var values = $this.attr('value');
		var texts = $this.children('a').text();
		var itemObj = null;
		var itemShow;
		if (boId) {
			var div = $("div[id='" + boId + "']");
			itemShow = div.find("input[name='" + boItemName + "_mobileopen']");
			itemObj = div.find("input[name='" + boItemName + "']");
		} else {
			itemShow = $("input[name='" + boItemName + "_mobileopen']");
			itemObj = $("input[name='" + boItemName + "']");
		}
		itemShow.val(texts);
		itemObj.val(values);
		var oldValue = itemObj.val();
		if (oldValue != values) {
			itemShow.trigger("change");
		}
		var uitype = itemShow.attr("uitype");
		try {
			//itemObj.focus();
			//itemShow.focus();
			//作用于手机级联，如有问题需协商
			itemObj.trigger("casecadeAll");
			//itemShow.trigger("blur.case" + boItemName);
		} catch (e) {
			if (window.console) {
				console.log(e);
			}
		}
		mui('#addressActionSheet').popover('hide');
		executeDynamicRule(boItemName, values);
		if (window.onAddressChangeEvent) {
			window.onAddressChangeEvent(boItemName, itemObj, values);
		} else if (parent.onAddressChangeEvent) {
			parent.onAddressChangeEvent(boItemName, itemObj, values);
		}
		$("#" + boItemName).trigger("change").trigger("blur");
		setTimeout(function () {
			setBodyScrollTop(mobileAddressUI.scrollTop)
		}, 10)
	}
};