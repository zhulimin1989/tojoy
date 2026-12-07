jQuery(document).ready(function () {
	// if (window.name == 'dialog_toolbar_action_page_frame') {
	// 	$("#DOM_AWS_OPINION_MSG_Files .comment_file_item").width($("#msg").width() - 10);
	// }
	AWSFormComment.init();
	// initFileOp();
	// 确定
	$("#cmsg_ok").off("click").on("click", function (e) {
		$("#msg").val($("#cmt_msg").val());
		$("#popbox1").popbox("close");
		e.stopPropagation();
	});
	// 取消
	$("#cmsg_cancle").off("click").on("click", function (e) {
		$("#cmt_msg").val("");
		$("#popbox1").popbox("close");
		e.stopPropagation();
	});
	$("#cmt_msg").keyup(function (event) {
		$("#msgCountsTips").text($("#cmt_msg").val().length);
		$("#msg").val($("#cmt_msg").val());
	});
	//审批意见
	$("#select_comment").width($("#msg").width());
	$("#comment_del").on("click", function () {
		//alert("sss");
	})
	setTimeout(function () {
		var isOldCommentApp = $("#isOldCommentApp").val();
		if (isOldCommentApp != 'true' && window.isCommentsLibAval && !window.isMobile) {
			$("button[name=commentsLibBtn]").hide();
			if ($("#ActionsoftCommentZone #msg").length > 0 && $("#ActionsoftCommentZone #msg").parent().parent().is(':visible')) {
				if ($("#commentList input[name=commentOption]").length > 0) {
					if ($('input.awsui-radio[name=commentOption]:checked').length > 0) {
						$(".commentLibOp").show();
						initCommentsData();
					} else {
						$(".commentLibOp").hide();
						$(".setCommentcls").show()
						// var data = [];
						// initSelectCommetns(data);
					}
				}
				if ($('input.awsui-radio[name=commentOption]').length > 0) {//pc端
					$('input[name=commentOption]').off("ifChecked").on("ifChecked", function () {
						initCommentsData();
					});
				}
				if ($("#commentList input[name=commentOption]").length == 0 || !$("#commentList").is(':visible')) {
					$(".setCommentcls").parent().hide();
				}
			}
		}
	}, 500);
	if (window.isYijingWechat) {
		var querySelector = document.querySelectorAll('ww-open-data');
		try {
			if (self.frameElement && self.frameElement.tagName == "IFRAME") {
				top.window.WWOpenData.bindAll(querySelector);
			} else {
				window.WWOpenData.bindAll(querySelector);
			}
		} catch (e) {
			console.log("WWOpenData.bind不存在");
		}
	}
});

function initFileOp() {
	$("#DOM_AWS_OPINION_MSG_FilesTable .comment_file_item").hover(function () {
		$(this).find('.info_panel').css("display", "none");
		$(this).find('.editor_panel').css("display", "inline-block");
	}, function () {
		$(this).find('.info_panel').css("display", "inline-block");
		$(this).find('.editor_panel').css("display", "none");
	});
}
function initSelectCommetns(datas) {
	$("#selectBasic1 optgroup").remove();
	var ww = $("#msg").width() + 14;
	if (ww == 14) {
		ww = $("#cmt_msg").width() + 10;
	}
	var options = {
		placeholder: '请选择常用意见',
		allowClear: false,
		width: ww,
		templateResult: formatState,
		data: datas,
	};
	if (window.name == 'dialog_toolbar_action_page_frame') {
		options.selectListHeight = 150;
	}
	$("#selectBasic1").select2(options);
	$("#selectBasic1").val("").trigger("change");
	$("#selectBasic1").on("change", function (e) {
		if (!hasModel) {
			var val = $("#selectBasic1").val();
			if (val != null && val != "") {
				var arr = val.split("-00-");
				if (arr.length == 2) {
					commentsLibInformCB(arr[1], arr[0]);
				}
			}
		}
	});
}

//获取审批意见下拉数据 aslp获取数据
var commentsData = [];
window.initCommentsData = function (keyWord) {
	if (!keyWord) {
		keyWord = $('input.awsui-radio[name=commentOption]:checked').val();
	}
	awsui.ajax.request({
		type: "POST",
		url: "./jd",
		dataType: "json",
		data: {
			sid: $("#sid").val(),
			keyWord: keyWord,
			taskInstId: $("#taskInstId").val(),
			cmd: "CLIENT_BPM_FORM_COMMENTS_LIB_JSON",
			type: "newComments"
		},
		success: function (r) {
			index = 1;
			var comments = r.data.commentsData;
			var keyWord = r.data.keyWord;//$('input.awsui-radio[name=commentOption]:checked').val();
			var newComments = [];
			for (var i = 0; i < comments.length; i++) {
				var children = comments[i]["children"];
				var newChildren = [];
				var count = 0;
				for (var j = 0; j < children.length; j++) {
					var item = children[j];
					var menus = item.menus;
					var check = false;//是否完全匹配
					if (menus) {
						var menusArr = menus.split(",");
						for (var m = 0; m < menusArr.length; m++) {
							if (keyWord == menusArr[m]) {
								check = true;
								break;
							}
						}
					}
					if (check) {
						item.indx = count;
						count++;
						newChildren.push(item);
					}
				}
				//组装新数据
				if (newChildren.length > 0) {
					var newData = {
						children: newChildren,
						text: comments[i]["text"]
					}
					newComments.push(newData);
				}
			}
			commentsData = newComments;
			if (newComments.length == 0) {
				$(".commentLibSel").hide();
			} else {
				$(".commentLibSel").show();
				initSelectCommetns(newComments);
			}
		}
	});
}

var hasModel = false;

function delComments(boId, e) {
	del = true;
	hasModel = true;
	var options = {
		title: "提示",
		content: "确认删除该常用意见？",
		onConfirm: function () {
			del = true;
			if (boId != '') {
				awsui.ajax.request({
					type: "POST",
					url: "./jd",
					dataType: "json",
					data: {
						sid: $("#sid").val(),
						boId: boId,
						cmd: "CLIENT_MOBILE_COMMENTSLIB_REMOVE_BY_BOID"
					},
					success: function (r) {
						var currentCommentsData = [];
						for (var i = 0; i < commentsData.length; i++) {
							var obj = commentsData[i];
							var list = obj.children;
							var newArr = [];
							var indx = 0;
							for (var n = 0; n < list.length; n++) {
								if (list[n]["boId"] != boId) {
									list[n]["indx"] = indx;
									newArr.push(list[n]);
									indx++;
								}
							}
							if (newArr.length > 0) {
								var newObj = {
									text: obj.text,
									children: newArr
								}
								currentCommentsData.push(newObj);
							}
						}
						commentsData = currentCommentsData;
						initSelectCommetns(commentsData);
						del = false;
						hasModel = false;
					}
				});
			}
		},
		onClose: function () {
			hasModel = false;
			$("#selectBasic1").val("").trigger("change");
		}
	};
	$.confirm(options);
}

function formatState(state) { // select2的前缀实现方法
	var currentOpUser = $("input[name=currentOpUser]").val();
	if (!currentOpUser) {
		currentOpUser = $("input[name=currentOpUser]", parent.document).val();
	}
	if (!state.id) {
		return state.text;
	}
	var chkIcon = "<span class='awsui-iconfont' style='font-size:15px;color:#63abf7;position: relative;left: -2px;margin-right: 6px;'>&#59035;</span>";
	var delIcon = "";
	if (state.isAdmin == '0' && currentOpUser == state.createUser) {
		delIcon = "<span onmousedown =\"delComments('" + state.boId + "');return false;\" style='float: right;color: #D9422F;cursor:pointer;' class='awsui-iconfont comment_del'>&#58918;</span>";
	}
	var newVal = "<sapn indx='" + state.indx + "'>";
	var val = $("#selectBasic1").val();
	var chk = false;
	if (val != null && val != "" && val == state.id) {
		chk = true;
	}
	if (state.selected && chk) {
		newVal = "<sapn indx='" + state.indx + "' class='commentchk'>";
		newVal += chkIcon;
	} else {
		newVal += (state.indx + 1) + "、";
	}
	newVal += state.text + delIcon + '</span>';
	return $(newVal);
};

function showCommentFilesZone(obj) {
	$("#ActionsoftFormToolbarCommentFilesZone").popbox({
		target: obj,
		width: $(window).width() * 0.45,
		height: 300
	});
}

function showCommentMsgZone(obj) {
	$("#popbox1").appendTo("body");
	$("#popbox1").popbox({
		target: obj,
		width: 500,
		height: 300
	});
	$("#popbox1").css("z-index", "110");
	$("#msgCountsTips").text($("#cmt_msg").val().length);
	$("#cmt_msg").focus();
	return false;
}

var AWSFormComment = {
	init: function () {
		var newGroupValue = {
			boItemName: "commentFiles",
			processInstId: $("#processInstId").val(),
			taskInstId: $("#taskInstId").val(),
			commentId: $("#commentId").val(),
			isCommentCreate: $("#isCommentCreate").val(),
			files: $("#commentFiles").val(),
			repositoryName: "!form-comment-file-"
		};
		if ($.browser.isDingtalk) {
			window.ddDoConfig('FILE uploadImage'); // 钉钉鉴权
			$("#commentFilesBtn").off("tap").on("tap", function () {
				dd.ready(function () {
					dd.biz.util.uploadImage({
						compression: true,
						quality: 50,
						resize: 50,
						onSuccess: function (r) {
							var imgUrl = r[0];
							var fileName = imgUrl.substr(imgUrl.lastIndexOf('/') + 1);
							awsui.ajax.request({
								type: "POST",
								url: "./jd",
								dataType: "json",
								data: {
									sid: $("#sid").val(),
									appId: $("#appId").val(),
									cmd: "CLIENT_UI_FILE_UPLOAD_DD",
									fileName: fileName,
									groupValue: awsui.encode(newGroupValue),
									fileValue: "__AWSCommentFile__",
									timeWaterFlag: false,//是否添加时间水印
									serverId: imgUrl
								},
								success: function (r) {
									awsui.ajax.get("./w", {
										sid: $("#sid").val(),
										appId: $("#appId").val(),
										boItemName: "commentFiles",
										boId: $("#commentId").val(),
										cnt: 0,
										processInstId: $("#processInstId").val(),
										taskInstId: $("#taskInstId").val(),
										repositoryName: "!form-comment-file-",
										cmd: "CLIENT_UI_FILE_SAVE"
									}, function (datas) {
										if ($("#DlgCommentZone").length > 0) {
											$.mask();
											$("#window-mask").height($("#window-mask").height() - 200);
										}
										AWSFormOpinionList.getOpinionMsgFiles(datas, "DOM_AWS_OPINION_MSG_Files", true, true);
										$("#isCommentCreate").val(false);
										var fileValue = $("#commentFiles").val();
										// 上传成功将上传后的名称赋值给真正这个字段的值
										fileValue = fileValue + "@@@@" + fileName;
										if (fileValue.startWith("@@@@")) {
											fileValue = fileValue.substring(4, fileValue.length);
										}
										$("#commentFiles").val(fileValue);
									});
								},
								error: function (r) {
									alert("上传图片失败");
								}
							});
						},
						onFail: function (err) {
							//alert(JSON.stringify(err));
						}
					});
				});
			});
		} else {
			if ($("#commentFilesBtn").length > 0) {
				$("#commentFilesBtn").upfile({
					sid: $("#sid").val(),
					appId: $("#appId").val(),
					groupValue: awsui.encode(newGroupValue),
					fileValue: "__AWSCommentFile__",
					sizeLimit: fileSizeMax * 1024 * 1024,
					repositoryName: "!form-comment-file-",
					fileDomId: "commentFiles",
					boId: $("#commentId").val(),
					isShowProgress: false,
					done: function (e, data) {
						awsui.ajax.get("./w", {
							sid: $("#sid").val(),
							appId: $("#appId").val(),
							boItemName: "commentFiles",
							boId: $("#commentId").val(),
							cnt: 0,
							processInstId: $("#processInstId").val(),
							taskInstId: $("#taskInstId").val(),
							t: new Date(),
							repositoryName: "!form-comment-file-",
							cmd: "CLIENT_UI_FILE_SAVE"
						}, function (datas) {
							if ($("#DlgCommentZone").length > 0) {
								$.mask();
								$("#window-mask").height($("#window-mask").height() - 200);
							}
							AWSFormOpinionList.getOpinionMsgFiles(datas, "DOM_AWS_OPINION_MSG_Files", true, true);
							$("#isCommentCreate").val(false);
							var fileValue = $("#commentFiles").val();
							// 上传成功将上传后的名称赋值给真正这个字段的值
							$.each(data.files, function (index, file) {
								fileValue = fileValue + "@@@@" + file.name;
							});
							if (fileValue.startWith("@@@@")) {
								fileValue = fileValue.substring(4, fileValue.length);
							}
							$("#commentFiles").val(fileValue);
						});
					}
				});
			}
		}
		try {
			// 审批意见库按钮 表单内 isCommentsLibAval可能未初始化(工具栏模式) 故try catch
			if (isCommentsLibAval === true && $("#isMobile").val() != "true") {
				if ($("button[name=commentsLibBtn]").length > 0) {
					$("button[name=commentsLibBtn]").show();
					$("button[name=commentsLibBtn]").parent().parent().show();// tr显示
					$("button[name=commentsLibBtn]").off('click').on('click', function () {
						getCommentsLib($('#taskInstId').val(), 'commentsLibInformCB');
					});
				}
			}
		} catch (e) {
		}
		if ($("#commentsLibBtnTB").length > 0 && $("#isMobile").val() != "true") {// 审批意见库按钮 工具栏
			$("#commentsLibBtnTB").off('click').on('click', function () {
				getCommentsLib($('#taskInstId').val(), 'commentsLibTBCB');
			});
		}
	}
};

/**
 * 表单内的审批意见库回调函数
 *
 * @param msg
 *            意见留言
 * @param menus
 *            审核菜单
 */
function commentsLibInformCB(msg, menus) {
	msg = unescape(msg);
	menus = unescape(menus);
	if ($("#msg").length > 0) {
		if ($("#cmt_msg").is(":visible")) {
			$("#cmt_msg").val(msg);
		} else {
			$("#msg").val(msg);
		}
	} else {
		$("#dialog_toolbar_action_page_frame").contents().find("#msg").val(msg);
	}
	$("#commentsLibDialog").dialog("close");
}

/**
 * 工具栏上的审批意见库回调函数
 *
 * @param msg
 *            意见留言
 * @param menus
 *            审核菜单
 */
function commentsLibTBCB(msg, menus) {
	msg = unescape(msg);
	menus = unescape(menus);
	$("#cmt_msg").val(msg);
	$("#msg").val(msg);
	if (menus.indexOf(',') != -1) {// 多个审核菜单
		var menuFlag = false;
		var menuArr = menus.split(',');
		for (var i = 0; i < menuArr.length; i++) {
			if (menuFlag) {
				break;
			}
			if ($('#commentOption option[value=' + menuArr[i] + ']').length > 0) {
				$('#commentOption').customSelect(menuArr[i]);
				menuFlag = true;
			}
		}
	} else {// 单个审核菜单
		$('#commentOption').customSelect(menus);
	}
	$("#commentsLibDialog").dialog("close");
}

var AWSFormOpinionList = {
	init: function () {
		if (window.customOpinionListHtml && typeof window.customOpinionListHtml == "function") {
			window.customOpinionListHtml();
		} else {
			AWSFormOpinionList.getOpinionListHtml();
			// 初始化父流程审批记录
			AWSFormOpinionList.getParentOpinionListHtml();
		}
	},
	// json数组结构：
	// No 编号
	// ActivityName 节点名称
	// UserName 用户信息
	// UserPositionName 用户信息
	// UserDepartmentName 用户信息
	// ActionName 动作名称
	// CreateDate 动作名称
	// Msg 留言信息
	// Files 留言的附件信息
	// Files详细结构：
	// -- fileName;
	// -- fileSize;
	// -- createDate;
	// -- createUser;
	// 如果存在SubProcessTitle的key，说明有子流程的记录，使用SubProcessArray这个key获取
	appendHtml: function (tr, i, opinion, fileDomId) {
		tr.append('<td align="center">' + opinion.No + '</td>');
		tr.append('<td align="center">' + (opinion.ActivityName == "" ? $("#userTaskDefName").val() : opinion.ActivityName) + '</td>');
		var userInfo = opinion.UserName;
		if (window.isYijingWechat) {
			userInfo = "<ww-open-data type=\"userName\" style=\"display:inline-block;\" openid=\"" + opinion.UserNameText + "\"></ww-open-data>";
		}
		if (opinion.CustomInfo) {
			userInfo = userInfo + opinion.CustomInfo;// <font color=gray>
		} else {
			if (opinion.UserDepartmentName.length > 0) {
				var userDepartmentName = opinion.UserDepartmentName;
				if (window.isYijingWechat) {
					var arr = userDepartmentName.split("/");
					var deptPathArr = [];
					for (var j = 0, size_j = arr.length; j < size_j; j++) {
						var arrElement = arr[j];
						if (arrElement != "") {
							deptPathArr.push("<ww-open-data type=\"departmentName\" openid=\"" + i + "\"></ww-open-data>");
						}
					}
					userDepartmentName = deptPathArr.join("/");
				}
				userInfo = userInfo + "/" + userDepartmentName;// <font color=gray>
			}
			if (opinion.UserPositionName.length > 0) {
				userInfo = userInfo + "(" + opinion.UserPositionName + ")";
			}
		}
		userInfo = userInfo + "";// </font>
		tr.append('<td align="center">' + userInfo + '</td>');
		tr.append('<td align="center">' + opinion.CreateDate + '</td>');
		tr.append('<td align="center" >' + opinion.ActionName + '</td>');
		var domId = fileDomId + i;
		var msg = opinion.Msg.replace(/\n/g, "<br/>");
		msg = replaceWWOpenData(msg);
		tr.append('<td>' + msg + '<span id="' + domId + '"></span></td>');
		if (opinion.Files) {
			this.getOpinionMsgFiles(opinion.Files, domId, false, false);
		}
	},
	getOpinionListHtml: function () {
		var isPrintCommentControl = false;
		var i;
		for (i = 0; i < opinionList.length; i++) {
			var tbody = $('#AWS_OPINION_TABLE').children("tbody");
			var that = this;
			var opinion = opinionList[i];
			var action = opinion.ActionName;
			if (window.printCommentControl && window.printCommentControl.length > 0) {
				if (window.printCommentControl.indexOf("," + action + ",") == -1) {
					isPrintCommentControl = true;
					continue;
				}
			}
			if (opinion.SubProcessTitle != undefined) {
				if (tbody.find('#subProcessTable' + opinion.SubProcessInstId).length == 0) {
					tbody.append('<tr><td id="subProcessZone' + opinion.SubProcessInstId + '" colspan="6">' + opinion.SubProcessTitle + '</td></tr>');
					var subProcessTable = '';
					subProcessTable += '<table id="subProcessTable' + opinion.SubProcessInstId + '" class="table table-bordered table-striped">';
					subProcessTable += '<thead><tr>';
					subProcessTable += '<th width="40px">' + 序号 + '</th>';
					subProcessTable += '<th width="12%">' + 节点名称 + '</th>';
					subProcessTable += '<th width="22%">' + 电子签名 + '</th>';
					subProcessTable += '<th width="180px">' + 签名日期 + '</th>';
					subProcessTable += '<th width="12%">' + 操作 + '</th>';
					subProcessTable += '<th>' + 留言 + '</th>';
					subProcessTable += '</tr></thead>';
					subProcessTable += '<tbody></tbody></table>';
					tbody.find('#subProcessZone' + opinion.SubProcessInstId).append(subProcessTable);
				}
				var subProcessTbody = tbody.find('#subProcessTable' + opinion.SubProcessInstId);
				var subProcessArray = opinion.SubProcessArray;
				var index = i + "-" + opinion.SubProcessInstId;
				subProcessTbody.append('<tr id="subProcessTr' + index + '"></tr>');
				var subProcessTr = tbody.find('#subProcessTr' + index);
				this.appendHtml(subProcessTr, index, opinion, "DOM_AWS_OPINION_MSG_Files");
			} else {
				tbody.append('<tr id="tr' + i + '"></tr>');
				var tr = tbody.find('#tr' + i);
				this.appendHtml(tr, i, opinion, "DOM_AWS_OPINION_MSG_Files");
			}
		}
		// 需要重排序号
		if (isPrintCommentControl) {
			$("#AWS_OPINION_TABLE tr td:nth-child(1)").each(function (i, item) {
				//update by wangshibao td上没有id，tr上有
				var id = $(item).parent().attr("id");
				if (id.indexOf("tr") == 0 && id.length < 10) {
					$(item).text(i + 1);
				}
			});
		}
	},
	getOpinionMsgFiles: function (files, domId, showDetail, showDel) {
		if ($("#isMobile").val() == "true") {
			if ($("#DOM_AWS_OPINION_MSG_FilesTable").length > 0) {
				$("#DOM_AWS_OPINION_MSG_FilesTable").remove();
			}
			var html = "";
			if (typeof (files) == 'string') {
				files = awsui.decode(files);
			}
			html += "<div id='DOM_AWS_OPINION_MSG_FilesTable'  style='table-layout:fixed;width:100%;'>";
			for (j = 0; j < files.length; j++) {
				var file = files[j];
				var id = file.id;
				html += "<div class='comment_file_item aws-form-file-comment-item' name='tr" + id + "'><div class='aws-form-file-comment-name' num=\"" + j + "\">\n";
				html += file.downloadBtn + "</div>";
				if (showDetail) {
					html += "<div class='aws-form-file-mobile-comment-bottom' num=\"" + j + "\">\n";
					html += "<span class='aws-form-file-mobile-comment-info' align=\"left\" style=\"padding-bottom:4px;color: #666666;\">" + file.createUser + "&nbsp;&nbsp;&nbsp;" + file.createDate + "</span>";
					html += "</span>";
					html += "<span class='aws-form-file-comment-operate' style='float: right;'>";
					if (showDel) {
						html += file.removeUrl;
					}
					html += "</span>";
					html += "</div></div>";
				}
			}
			html += "</table>";
			$("#DOM_AWS_OPINION_MSG_FilesDiv").append(html);
		} else {
			var tableId = domId + "Table";
			var fileTable;
			if ($("#" + tableId).length > 0) {
				fileTable = $("#" + tableId);
			} else {
				fileTable = $("<div id='" + tableId + "'></div>");
				$("#" + domId).append(fileTable);
			}
			var commentW = "";
			var fileName_panel_W = "";
			if (($("#" + domId).parent())[0].nodeName == 'TD') {
				// 恢复回100%的宽度，计算的情况会在子流程中导致计算为0显示不全 zhanghf 2021年2月16日 星期二
				commentW = "max-width:none;width:100% !important;";
				// commentW = "max-width:none;width:" + $("#" + domId).parent().width() + "px !important;";
				fileName_panel_W = "style='width:100%;'";
			}
			var fileTableTbody;
			fileTable.html("");
			if (typeof (files) == 'string') {
				files = awsui.decode(files);
			}
			var msgw = "";
			if (window.name == 'dialog_toolbar_action_page_frame') {
				msgw = $("#msg").width() - 10;
			}
			for (j = 0; j < files.length; j++) {
				var fileTableTbody = "";
				var infohtm = "<span class='aws-form-comment-file-info info_panel'>";
				var editorhtm = "<span class='aws-form-comment-file-editor editor_panel'>";
				var filenamehtm = "<span class='filename_panel' " + fileName_panel_W + ">";
				var file = files[j];
				var id = file.id;
				var title = "";
				if (showDetail == false) {
					title = file.fileSize + ',' + file.createUser + ',' + file.createDate;
				}
				filenamehtm += "<div class='comment_file_name' style='" + commentW + "'>" + file.downloadBtn + "</div>";
				if (showDetail) {
					infohtm += file.fileSize + "&nbsp;&nbsp;";
					infohtm += file.createUser;
					infohtm += "(";
					infohtm += file.createDate + ")";
				}
				editorhtm += "<span>" + file.downloadUrl + "</span>";
				if (showDel) {
					editorhtm += "<span>" + file.removeUrl + "</span>";
				}
				infohtm += "</span>";
				editorhtm += "</span>";
				filenamehtm += "</span>";
				fileTableTbody += '<div class="comment_file_item" style="width:' + msgw + ' " id="tr' + id + '">' + filenamehtm + infohtm + editorhtm + "</div>";
				fileTable.append($(fileTableTbody));
			}
			// initFileOp();
		}
	},
	removeFile: function (uuId, appId, boId, boItemName, fileName) {
		awsui.MessageBox.confirm(提示, 确定要删除吗 + "<br/>" + 文件名 + fileName, function () {
			awsui.ajax.request({
				url: './jd',
				type: 'POST',
				alert: false,
				data: {
					sid: $("#sid").val(),
					cmd: "CLIENT_BPM_TASK_FILE_ROVEME",
					uuId: uuId,
					appId: appId,
					fileName: fileName,
					boId: boId,
					boItemName: boItemName,
					repositoryName: "!form-comment-file-"
				},
				success: function (r) {
					if (r.result == 'ok') {
						$.simpleAlert(r.msg, r.result, 800);
					}
					if ($("#isMobile").val() == "true") {
						$("div[name=tr" + uuId + "]").remove();
					} else {
						$("#tr" + uuId).remove();
					}
					var newValue = $("#commentFiles").val();
					if (newValue == fileName) {
						newValue = "";
					} else if (newValue.endWith(fileName)) {
						newValue = newValue.replace("@@@@" + fileName, "");
					} else {
						newValue = newValue.replace(fileName + "@@@@", "");
					}
					$("#commentFiles").val(newValue);
				}
			});
		});
		return false;
	},
	getParentOpinionListHtml: function () {
		if (parentOpinionList.length > 0) {
			var html = '<div id="parentOpinionPopbox" class="awsui-popbox"><div><table class="awsui-ux" style="width:100%;"><tbody><tr><td><table id="parentAWS_OPINION_TABLE" class="table table-bordered table-striped"><thead>';
			html += $("#AWS_OPINION_TABLE thead:first").html();
			html += '</thead><tbody>';
			html += '</tbody></table></td></tr></tbody></table></div></div>';
			$(document.body).append(html);
			var isPrintCommentControl = false;
			for (var i = 0; i < parentOpinionList.length; i++) {
				var that = this;
				var opinion = parentOpinionList[i];
				var action = opinion.ActionName;
				if (window.printCommentControl && window.printCommentControl.length > 0) {
					if (window.printCommentControl.indexOf("," + action + ",") == -1) {
						isPrintCommentControl = true;
						continue;
					}
				}
				var tbody = $("#parentAWS_OPINION_TABLE").children("tbody");
				tbody.append('<tr id="tr' + i + '"></tr>');
				var tr = tbody.find('#tr' + i);
				this.appendHtml(tr, i, opinion, "parentDOM_AWS_OPINION_MSG_Files");
			}
			// 需要重排序号
			if (isPrintCommentControl) {
				$("#parentAWS_OPINION_TABLE tr td:nth-child(1)").each(function (i, item) {
					//update by wangshibao td上没有id，tr上有
					var id = $(item).parent().attr("id");
					if (id.indexOf("tr") == 0 && id.length < 10) {
						$(item).text(i + 1);
					}
				});
			}
			$("#parentOpinionDiv").click(function () {
				var height = $(window).height() * 0.75;
				var width = $(window).width() * 0.75;
				$("#parentOpinionPopbox").addClass("awsui-dialog");
				$("#parentOpinionPopbox").addClass("ui-draggable");
				$("#parentOpinionPopbox").dialog({
					height: height,
					width: width,
					title: "父流程审批记录"
				});
				$("#parentOpinionPopbox").find(".dialog-wrap.dlg-content").css("overflow","auto");
			});
			// $("#parentOpinionDiv").popBox({
			// 	trigger: 'click',
			// 	title: '',
			// 	position:'bottom-left',
			// 	width: $("#AWS_OPINION_TABLE").width(),
			// 	content: $("#parentOpinionPopbox").html(),
			// 	callback:function(item){
			// 		try {
			// 			item.css('max-height','150px');
			// 			item.css('overflow','auto');
			// 		}catch (e) {
			//
			// 		}
			// 	}
			// });
		}
	}
};
