$(document).ready(function () {
	//关闭了上传头像功能 将鼠标小手状态去掉
	if ($("#uploadUserPortraitBtn").length <= 0) {
		$(".edit-user-info-portrait").css("cursor", "default");
	}
	// 是否允许继续操作，用户防止多次点击保存
	var isContinue = true;
	// 点击用户姓名和图像时显示编辑用户信息的面板
	$('.user-info-name,.user-portrait').click(function (e) {
		// 编辑用户信息
		var _edit_user_info_panel = $('#editUserInfoPanel');
		if ($(_edit_user_info_panel).css('display') == 'none') {
			$(_edit_user_info_panel).fadeIn('normal', null, function () {
				$('#editUserInfoPanel').addClass('show');
				$(document).off("click.close").on("click.close", function (e) {
					if ($('#editUserInfoPanel').hasClass('show')) {
						$('#editUserInfoPanel').hide().removeClass('show');
					}
				});
			});
		} else {
			$(_edit_user_info_panel).hide().removeClass('show');
		}
	});
	// 上传用户头像
	$('#uploadUserPortraitBtn,.edit-user-info-portrait,#promptUploadPortrait').click(function (e) {
		if ($("#uploadUserPortraitBtn").length == 0) {
			return false;
		}
		$.mask();
		$('.awsui-popbox-arrow,.awsui-popbox-arrow-inner').hide();
		$('#editUserInfoPanel').hide().removeClass('show');
		$('#uploadUserPortraitDailog').dialog({
			model: true,
			draggable: false,
			onClose: function () {
				jcrop_api.release();
			}
		});
	});
	$('.metro-prompt-upload-portrait-close').click(function (e) {
		$('.awsui-popbox-arrow,.awsui-popbox-arrow-inner').hide();
		$('#promptUploadPortrait').parent().hide();
	});
	// 修改登录口令
	$('#updatePasswordBtn').click(function (e) {
		$('#editUserInfoPanel').hide().removeClass('show');
		//$('#updatePasswordForm').find('tr.force-change-pwd-tips').remove();
		//当手动打开修改口令的时候，需要显示关闭按钮和取消按钮
		Loginpassword.openupdatePasswordDailog("updatePasswordDailog", isContinue, false);
	});
	// 修改用户信息
	$('#updateUserInfoBtn').click(function (e) {
		$('#editUserInfoPanel').hide().removeClass('show');
		$("#updateUserInfoDailog").dialog({
			title: 完善联系信息,
			draggable: false,
			buttons: [{
				text: 确定,
				cls: "blue",
				handler: function () {
					if (!isContinue) return;
					isContinue = false;	// 禁止下次操作
					var officeTel = $('#updateUserInfoForm').find('#officeTel').val();	// 办公电话
					var email = $('#updateUserInfoForm').find('#email').val();	// 外网邮件
					var mobile = $('#updateUserInfoForm').find('#mobile').val();	// 手机号码
					var officeFax = $('#updateUserInfoForm').find('#officeFax').val();	// 办公传真
					if (requiredOfficeTel && $.trim(officeTel) == '') {
						$.simpleAlert(办公电话不允许为空, 'info');
						isContinue = true;
						return false;
					}
					if (requiredEmail && $.trim(email) == '') {
						$.simpleAlert(外网邮箱不允许为空, 'info');
						isContinue = true;
						return false;
					}
					if (requiredMobile && $.trim(mobile) == '') {
						$.simpleAlert(手机号码不允许为空, 'info');
						isContinue = true;
						return false;
					}
					if ($.trim(officeTel) != '' && validate_telephone(officeTel)) {	// 验证办公电话
						$.simpleAlert(办公电话格式不正确, 'info');
						isContinue = true;
						return false;
					}
					if ($.trim(email) != "" && validate_email(email)) {	// 验证外网邮件
						$.simpleAlert(外网邮件格式不正确, 'info');
						isContinue = true;
						return false;
					}
					if ($.trim(email) != "" && $.trim(email).length > 40) {	// 验证外网邮件
						$.simpleAlert(外网邮件不允许超过40位字符, 'info');
						isContinue = true;
						return false;
					}
					if ($.trim(mobile) != '' && validate_mobile(mobile)) {	// 验证手机号码
						$.simpleAlert(手机号码格式不正确, 'info');
						isContinue = true;
						return false;
					}
					if ($.trim(officeFax) != '' && validate_fax(officeFax)) {	// 验证办公传真
						$.simpleAlert(办公传真格式不正确, 'info');
						isContinue = true;
						return false;
					}
					disableAll("updateUserInfoDailog");
					var params = $('#updateUserInfoForm').serialize();
					$.post('./jd?sid=' + sid + '&cmd=CLIENT_USER_INFO_UPDATE_USERINFO',
						params,
						function (responseObject) {
							if (responseObject['result'] == 'ok') {
								$.simpleAlert(个人信息修改成功, responseObject['result'], 2000, {
									callback: function () {
										$("#updateUserInfoDailog").dialog('close');
										// 需要用户必须完善的信息
										requiredUserInfo(function () {
											promptUploadPortrait();		// 求真像
										});
										isContinue = true;
									}
								});
							} else {
								$.simpleAlert(responseObject['msg'], responseObject['result']);
								isContinue = true;
							}
						}, 'json');
				}
			}, {
				text: 取消,
				handler: function () {
					$("#updateUserInfoDailog").dialog('close');
				}
			}]
		});
		// 加载数据
		$.post('./jd?sid=' + sid + '&cmd=CLIENT_USER_INFO_LOAD_USERINFO', {},
			function (responseObject) {
				var data = responseObject['data']['userInfo']['data'];
				if (data == null) return;
				$('#updateUserInfoForm').find('input[type="text"]').each(function (i) {
					var value = data[$(this).attr('name')];
					$(this).val(value == undefined ? '' : value);
				});
			}, 'json');
	});
	// 需要用户必须完善的信息
	var requiredUserInfo = function (callback) {
		if (requiredEmail || requiredOfficeTel || requiredMobile) {
			// 加载数据
			$.post('./jd?sid=' + sid + '&cmd=CLIENT_USER_INFO_LOAD_USERINFO', {},
				function (responseObject) {
					var data = responseObject['data']['userInfo']['data'];
					if (data != null) {
						$('#updateUserInfoForm').find('input[type="text"]').each(function (i) {
							var value = data[$(this).attr('name')];
							$(this).val(value == undefined ? '' : value);
						});
					}
					if (($.trim($('#officeTel').val()) == '' && requiredOfficeTel)
						|| ($.trim($('#email').val()) == '' && requiredEmail)
						|| ($.trim($('#mobile').val()) == '' && requiredMobile)) {
						$("#updateUserInfoDailog").dialog({
							title: 完善联系信息,
							closable: false,
							draggable: false,
							buttons: [{
								text: 确定,
								cls: "blue",
								handler: function () {
									if (!isContinue) return;
									isContinue = false; // 禁止下次操作
									var officeTel = $('#updateUserInfoForm').find('#officeTel').val();  // 办公电话
									var email = $('#updateUserInfoForm').find('#email').val();  // 外网邮件
									var mobile = $('#updateUserInfoForm').find('#mobile').val();    // 手机号码
									var officeFax = $('#updateUserInfoForm').find('#officeFax').val();  // 办公传真
									if (requiredOfficeTel && $.trim(officeTel) == '') {
										$.simpleAlert(办公电话不允许为空, 'info');
										isContinue = true;
										return false;
									}
									if (requiredEmail && $.trim(email) == '') {
										$.simpleAlert(外网邮箱不允许为空, 'info');
										isContinue = true;
										return false;
									}
									if (requiredMobile && $.trim(mobile) == '') {
										$.simpleAlert(手机号码不允许为空, 'info');
										isContinue = true;
										return false;
									}
									if ($.trim(officeTel) != '' && validate_telephone(officeTel)) { // 验证办公电话
										$.simpleAlert(办公电话格式不正确, 'info');
										isContinue = true;
										return false;
									}
									if ($.trim(email) != "" && validate_email(email)) { // 验证外网邮件
										$.simpleAlert(外网邮件格式不正确, 'info');
										isContinue = true;
										return false;
									}
									if ($.trim(email) != "" && $.trim(email).length > 40) {   // 验证外网邮件
										$.simpleAlert(外网邮件不允许超过40位字符, 'info');
										isContinue = true;
										return false;
									}
									if ($.trim(mobile) != '' && validate_mobile(mobile)) {  // 验证手机号码
										$.simpleAlert(手机号码格式不正确, 'info');
										isContinue = true;
										return false;
									}
									if ($.trim(officeFax) != '' && validate_fax(officeFax)) {   // 验证办公传真
										$.simpleAlert(办公传真格式不正确, 'info');
										isContinue = true;
										return false;
									}
									var params = $('#updateUserInfoForm').serialize();
									$.post('./jd?sid=' + sid + '&cmd=CLIENT_USER_INFO_UPDATE_USERINFO',
										params,
										function (responseObject) {
											if (responseObject['result'] == 'ok') {
												$.simpleAlert(个人信息修改成功, responseObject['result'], 2000, {
													callback: function () {
														$("#updateUserInfoDailog").dialog('close');
														isContinue = true;
														if (typeof callback == 'function') callback();
													}
												});
											} else {
												$.simpleAlert(responseObject['msg'], responseObject['result']);
												isContinue = true;
											}
										}, 'json');
								}
							}]
						});
					} else {
						if (typeof callback == 'function') callback();
					}
				}, 'json');
		} else {
			if (typeof callback == 'function') callback();
		}
	};
	// 校验--办公电话
	var validate_telephone = function (value) {
		var reg = /^([\d-]+-)?(\d{3,4}-)?\d{7,8}(-\d{3,4})?$/;
		return !reg.test(value);
	};
	// 校验--电子邮件
	var validate_email = function (value) {
		var reg = /^([a-zA-Z0-9_\-\.])+\@[a-zA-Z0-9_\-]+(\.[a-zA-Z0-9_\-]+)+$/;
		return !reg.test(value);
	};
	// 校验--手机号码
	var validate_mobile = function (value) {
		var reg = /((\d{11})|^((\d{7,8})|(\d{4}|\d{3})-(\d{7,8})|(\d{4}|\d{3})-(\d{7,8})-(\d{4}|\d{3}|\d{2}|\d{1})|(\d{7,8})-(\d{4}|\d{3}|\d{2}|\d{1}))$)/;
		return !reg.test(value);
	};
	// 校验--办公传真
	var validate_fax = function (value) {
		return validate_telephone(value);
	};
	if (forceChangePwd) {      // 强制修改密码
		if (window.securityPwdMsg && window.securityPwdMsg.length > 0) {
			$(".force-change-pwd-tips").find("td").html(window.securityPwdMsg);
		}
		var securityPwdMsg = $("#securityPwdMsg").val();
		if (securityPwdMsg && securityPwdMsg.length > 0) {
			$(".force-change-pwd-tips").find("td").html(securityPwdMsg);
		}
		$("#updatePasswordDailog").dialog({          // dialog
			title: 修改登录口令,
			closable: false,
			draggable: false,
			buttons: [{
				text: 确定,
				cls: "blue",
				handler: function () {
					if (!isContinue) {
						return;
					}
					var oldPassword = $('#updatePasswordForm').find('#oldPassword').val();
					var password = $('#updatePasswordForm').find('#password').val();
					var confirmPassword = $('#updatePasswordForm').find('#confirmPassword').val();
					if (oldPassword == '') {
						$.simpleAlert(请输入旧口令, "info");
						return false;
					}
//					if (validate_password(oldPassword, "[旧口令]")) {
//					    return false;
//					}
					if (password == '') {
						$.simpleAlert(请输入新口令, "info", 2000);
						return false;
					}
					if (Loginpassword.validateUpdateLoginpassword(password, "[新口令]")) {
						return false;
					}
					if (confirmPassword == '') {
						$.simpleAlert(请输入确认口令, "info", 2000);
						return false;
					}
					if (oldPassword == password) {
						$.simpleAlert(新口令不能和旧口令相同, "info", 2000);
						return false;
					}
					if (password != confirmPassword) {
						$.simpleAlert(新口令和确认口令不一样, "info", 2000);
						return false;
					}
					isContinue = false;   // 禁止下次操作
					var params = $('#updatePasswordForm').serialize();
					$.post('./jd?sid=' + sid + '&cmd=CLIENT_UPDATE_PASSWORD', params, function (responseObject) {
						if (responseObject['result'] == 'ok') {
							forceChangePwd = false;
							$.simpleAlert(登录口令修改成功, responseObject['result'], 2000, {
								callback: function () {
									$("#updatePasswordDailog").dialog('close');
									$('#updatePasswordForm').get(0).reset();
									// 需要用户必须完善的信息
									requiredUserInfo(function () {
										promptUploadPortrait();		// 求真像
										//loadData();
										initNotification(); // 初始化通知中心
									});
								}
							});
						} else if (responseObject['result'] == 'warning') {
							$.simpleAlert(responseObject['msg'], 'info');
						} else {
							$.simpleAlert(responseObject['msg'], responseObject['result']);
						}
						isContinue = true;
					}, 'json');
				}
			}]
		});
	} else {
		$('#updatePasswordForm').find('.force-change-pwd-tips').remove();
		// 需要用户必须完善的信息
		requiredUserInfo(function () {
			promptUploadPortrait();		// 求真像
			//  loadData();
			initNotification(); // 初始化通知中心
		});
	}
	// 如果不允许修改密码
	if (!isSecurityPwdChange) {
		$('#updatePasswordBtn').remove();
	}
	// 需要用户必须完善的信息
	if (requiredEmail) {
		$('#updateUserInfoForm').find('#email').parent().addClass('required');
	}
	if (requiredOfficeTel) {
		$('#updateUserInfoForm').find('#officeTel').parent().addClass('required');
	}
	if (requiredMobile) {
		$('#updateUserInfoForm').find('#mobile').parent().addClass('required');
	}
	// ------------------ 图像上传处理 Start -------------------------------
	// 上传用户头像
	$('#uploadUserPortraitBtn,.edit-user-info-portrait,#promptUploadPortrait').click(function (e) {
		if ($("#uploadUserPortraitBtn").length == 0) {
			return false;
		}
		$.mask();
		$('.awsui-popbox-arrow,.awsui-popbox-arrow-inner').hide();
		$('#editUserInfoPanel').hide().removeClass('show');
		$('#uploadUserPortraitDailog').dialog({
			draggable: false,
			model: true,
			onClose: function () {
				jcrop_api.release();
				if ($("#window-mask").length > 0) {
					$("#window-mask").remove();
				}
			}
		});
	});
	if (userPhotoTmp == '') {
		$('#userPhoto,#userPhotoPreview,#userPhotoPreview2').attr('src', "../commons/img/defultPhoto.png");
		$('.userimgdiv').css("border", '1px dashed rgb(137, 137, 137)');
		// 禁用裁切按钮
		$('#crop').attr('disabled', 'disabled').addClass('gray');
		$('#crop').css("height", "22px");
		$('#crop').css("line-height", "22px");
		$("#crop").unbind('click');
	} else {
		$('#userPhoto').attr('src', userPhotoTmp);
		$('#userPhotoPreview').attr('src', userPhotoTmp);
		$('#userPhotoPreview2').attr('src', userPhotoTmp);
		// 点击剪裁图片，会对图片进行剪裁并保存
		$("#crop").unbind('click').click(function () {
			cutImage();
		});
	}
	// 初始化剪裁控件
	// Create variables (in this scope) to hold the API and image size
	var jcrop_api, boundx, boundy,
		// Grab some information about the preview pane
		$preview = $('#preview-pane'), $pcnt = $('#preview-pane .preview-container'), $pimg = $('#preview-pane .preview-container img'), xsize = $pcnt.width(), ysize = $pcnt.height();
	$pcnt2 = $('#preview-pane .preview-container2'), $pimg2 = $('#preview-pane .preview-container2 img');
	$('#userPhoto').Jcrop({
		onChange: updatePreview,
		onSelect: updatePreview,
		aspectRatio: 1,
		boxWidth: 200,
		boxHeight: 200
	}, function () {
		// Use the API to get the real image size
		var bounds = this.getBounds();
		boundx = bounds[0];
		boundy = bounds[1];
		// Store the API in the jcrop_api variable
		jcrop_api = this;
		// Move the preview into the jcrop container for css positioning
		//$preview.appendTo(jcrop_api.ui.holder);
		// $('#jcrop-botton').appendTo(jcrop_api.ui.holder);
	});
	
	function updatePreview(c) {
		if (parseInt(c.w) > 0) {
			var rx = xsize / c.w;
			var ry = ysize / c.h;
			$pimg.css({
				width: Math.round(rx * boundx) + 'px',
				height: Math.round(ry * boundy) + 'px',
				marginLeft: '-' + Math.round(rx * c.x) + 'px',
				marginTop: '-' + Math.round(ry * c.y) + 'px'
			});
			$pimg.attr('x', Math.round(rx * c.x)).attr('y', Math.round(ry * c.y)).attr('ratio', rx);
			$pimg2.css({
				width: Math.round(rx * boundx) + 'px',
				height: Math.round(ry * boundy) + 'px',
				marginLeft: '-' + Math.round(rx * c.x) + 'px',
				marginTop: '-' + Math.round(ry * c.y) + 'px'
			});
			$pimg2.attr('x', Math.round(rx * c.x)).attr('y', Math.round(ry * c.y)).attr('ratio', rx);
		}
	};
	// 上传为临时文件
	$('#uploadImage').upfile({
		sid: sid,
		appId: sysAppId,
		groupValue: uid,
		fileValue: uniqueId,
		repositoryName: "!photo-",
		filesToFilter: [["Images (*.jpg; *.jpeg; *.gif; *.png;)", "*.jpg; *.jpeg; *.gif; *.png; "]],
		done: function (e, data) {
			if (data['result']['data']['result'] == 'ok') {
				var url = data['result']['data']['data']['attrs']['url'] + '&t=' + new Date().getTime();
				jcrop_api.setImage(url);
				$('#userPhotoPreview').attr('src', url);
				$('#userPhotoPreview2').attr('src', url);
				// Use the API to get the real image size
				var w = data['result']['data']['data']['attrs']['width'];
				var h = data['result']['data']['data']['attrs']['height'];
				boundx = w;
				boundy = h;
				$pimg.css({
					width: w + 'px',
					height: h + 'px',
					marginLeft: '0',
					marginTop: '0'
				});
				$pimg.attr('x', 0).attr('y', 0).attr('ratio', 1);
				$pimg2.css({
					width: w + 'px',
					height: h + 'px',
					marginLeft: '0',
					marginTop: '0'
				});
				$pimg2.attr('x', 0).attr('y', 0).attr('ratio', 1);
				// 启用裁切按钮
				$('#crop').removeAttr('disabled').removeClass('gray');
				// 点击剪裁图片，会对图片进行剪裁并保存
				$("#crop").unbind('click').click(function () {
					cutImage();
				});
			} else {
				$.simpleAlert(data['result']['data']['msg'], data['result']['data']['result']);
			}
		}
	});
	
	// 裁切头像
	function cutImage() {
		var widgetSize = jcrop_api.tellScaled();
		var x = $pimg.attr('x') == undefined ? 0 : $pimg.attr('x');
		var y = $pimg.attr('y') == undefined ? 0 : $pimg.attr('y');
		var ratio = $pimg.attr('ratio') == undefined ? 1 : $pimg.attr('ratio');
		var url = './jd?sid=' + sid + '&cmd=CLIENT_ORG_USER_PHOTO_CUT';
		awsui.ajax.post(url, {uid: uid, x: x, y: y, w: 120, h: 120, ratio: ratio},
			function (responseObject) {
				var url = responseObject['data']['url'] + '&t=' + new Date().getTime();
				$.simpleAlert(头像保存成功, 'ok');
				$('#userPortrait>img').attr('src', url);
				$(".edit-user-info-portrait").attr("src", url);
			}, 'json');
		// 隐藏求真像
		if (isPromptUploadPortrait) {
			isPromptUploadPortrait = false;
			$('.awsui-popbox-arrow,.awsui-popbox-arrow-inner').hide();
			$('#promptUploadPortrait').parent().hide();
		}
	}
	
	// 关闭窗口
	$("#closeUserPortrait").click(function () {
		$('#uploadUserPortraitDailog').dialog('close');
	});
	// ------------------ 图像上传处理 End -------------------------------
	// 查看登录日志
	$('#viewUserLoginLog').click(function (e) {
		$('#editUserInfoPanel').hide().removeClass('show');
		$("#userLoginLogDailog").dialog({
			title: 查看登录日志,
			buttons: [{
				text: 关闭,
				handler: function () {
					$("#userLoginLogDailog").dialog('close');
				}
			}]
		});
		// 加载数据
		$.post('./jd?sid=' + sid + '&cmd=CLIENT_USER_INFO_LOGIN_LOG', {logCount: userLoginLogCount},
			function (responseObject) {
				if (responseObject['result'] == 'ok') {
					var datas = responseObject['data']['userLoginLog'];
					// 将数据填充到table中，tableId=userLoginLogTbl
					var _table = $("#userLoginLogTbl");
					_table.css('padding', '0');
					_table.children().remove();
					var len = datas.length;
					len = 15;
					for (var i = 0; i < len; i++) {
						var data = datas[i];
						var loginDate = data['startTime'];
						var logoutDate = data['closed'] ? data['closeTime'] : '';
						var ip = data['ip'] == undefined ? '' : data['ip'];
						var _tr = $('<tr><td style="width: 50px; text-align: center; ">' + (i + 1) + '</td>'
							+ '<td style="width: 140px; text-algin: center; ">' + loginDate + '</td>'
							+ '<td style="width: 140px; text-algin: center; ">' + logoutDate + '</td>'
							+ '<td style="width: 100px; text-algin: center; ">' + ip + '</td></tr>');
						_table.append(_tr);
					}
				}
			}, 'json');
	});
	//注销
	$('#logout').click(function (e) {
		$('#editUserInfoPanel').hide().removeClass('show');
		$.confirm({
			'title': 提示,
			content: 确认离开系统吗,
			onConfirm: function () {
				window.location.href = "./w?sid=" + sid + '&cmd=CLIENT_USER_INFO_LOGOUT';
				//window.history = -1;
			}
		});
	});
});

function promptUploadPortrait() {
	// 求真像
	if (isPromptUploadPortrait) {
		$('.awsui-popbox-arrow,.awsui-popbox-arrow-inner').show();
		$('#promptUploadPortrait').parent().show();
		if (uploadPortraitPop == false) { //新用户提醒上传头像，默认为true
			return;
		}
		$('#uploadUserPortraitBtn').click();
		$('#uploadUserPortraitBtn,.edit-user-info-portrait,#promptUploadPortrait,.metro-prompt-upload-portrait-close').click(function (e) {
			$('.awsui-popbox-arrow,.awsui-popbox-arrow-inner').hide();
			$('#promptUploadPortrait').parent().hide();
			$.mask();
		});
	}
	if (uploadPortraitPop == true && userPhotoTmp == '') {
		$('#uploadUserPortraitBtn').click();
	}
}

//显示功能窗口
var showFunctionWindow = top.window.showFunctionWindow = window.showFunctionWindow = function (id, name, url, refresh) {
	url = encodeURI(url);
	if (refresh == undefined) refresh = false;
	//加载首页URL
	$("#main-frm").attr("src", url);
	if ($('#closeSearchPageBtn').length > 0) {
		$('#closeSearchPageBtn').remove();
	}
};
// 刷新消息数量（供外部调用）
top.window.reSettingUnReadMsgAmount = function (amount) {
	settingUnReadMsgAmount(amount);
};

//初始化通知中心
function initNotification() {
	if (isStartNotification) {
		// 通知中心
		$('#metroNotificationCenter,#metroNotificationCenterTips').click(function (e) {
			clearTimeout(timeout_loadMsgAmount);
			loadUnReadMsgAmount();    // 加载未读
			showFunctionWindow("notificationCenter", 通知中心, "./w?sid=" + sid + "&cmd=com.actionsoft.apps.notification_center");
			if ($('#notificationMessageOperate').next().css('display') != 'none') {
				$('#notificationMessageOperate').click();
			}
		});
		// 展开/隐藏消息通知面板
		$('#notificationMessageOperate').click(function (e) {
			var _self = $(this);
			if (_self.next().css('display') == 'none') {
				showNotificationMessage();	// 展开显示通知消息
			} else {
				// 收缩
				_self.next().stop().slideUp('fast', function (e) {
					_self.addClass('top').attr('title', 显示);
					_self.children('img').attr('src', '../apps/_bpm.portal/img/notification-untitled.png');
				});
			}
		});
		loadUnReadMsgAmount();	// 定时加载未读通知消息记录数
	} else {
		// 隐藏消息通知图标(左侧的图标和消息数，右下角的铃铛)
		$('#metroNotificationCenter,#metroNotificationCenterTips,#notificationMessageContainer').hide();
	}
}

//通知提醒
var timeout_loadMsgAmount;
var maxShowAmount = 5;		// 最大显示记录数
var unReadMsgAmount = 0;	// 未读记录数
var unReadMsgList = new Array();	// 未读通知消息集合
// 定时加载未读通知消息记录数
function loadUnReadMsgAmount() {
	$.post('./jd?sid=' + sid + '&cmd=com.actionsoft.apps.notification_load_unread_msg', {}, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			$('#notificationMessageOperate').attr('title', 隐藏);
			var container = $('#notificationMessageListContainer');
			unReadMsgList = responseObject['data']['list'];
			var amount = responseObject['data']['amount'];
			var hasUnImportant = false;
			var hasImportant = false;
			for (var key = 0; key < unReadMsgList.length; key++) {
				if (!unReadMsgList[key].isImportant) {
					hasUnImportant = true;
				}
				if (unReadMsgList[key].isImportant) {
					hasImportant = true;
				}
			}
			if (notificationShowType == "collect" && amount >=(typeof (notifyCollectShowNum)=="undefined"?5:notifyCollectShowNum) ) {
				reRenderUnReadMsgList(container);
				settingUnReadMsgAmount(amount);
				if (hasUnImportant) {
					$("#skins-read-all").remove('display');
				}
				else {
					$("#skins-read-all").css('display', 'none');
				}
				//只要有重要的就不显示关闭按钮
				if(hasImportant){
					$(".notification-operate-close").hide();
				}else {
					$(".notification-operate-close").show();
				}
				return;
			}
			// 如果新加载的记录数为0，则清空未读通知列表
			if (amount == 0) {
				container.children().stop().slideUp('fast', function (e) {
					$(this).remove();
				});
			}
			// 加载之前无通知消息，新加载后有新的通知消息，则渲染通知消息
			else if (unReadMsgAmount == 0) {
				reRenderUnReadMsgList(container);	// 重新渲染未读通知列表
				unReadMsgAmount = amount;
				showNotificationMessage();	// 展开显示通知消息
				if (hasUnImportant) {
					$("#skins-read-all").remove('display');
				}
				else {
					$("#skins-read-all").css('display', 'none');
				}
			}
			// 否则，渲染最新的N条未读通知消息
			else {
				var len = getShowAmount();	// 获取可以显示的未读通知数
				// 1. 排除不是最新的未读通知：如果页面上未读通知列表中的记录未在最新加载的N跳记录中，则移除；
				for (var i = 0; i < len; i++) {
					var data = unReadMsgList[i];
					var item = container.children('div[msgId="' + data['id'] + '"]');
					if (item != undefined) item.attr('isNew', true);
				}
				container.children('div[isNew!=true]').stop().slideUp('fast', function (e) {
					$(this).remove();
				});
				container.children('div[isNew=true]').removeAttr('isNew');	// 移除标识
				// 2. 渲染未在未读通知列表中的最新未读通知消息；
				var hasNewMsg = false;	// 是否有新到达的未读通知消息
				var prevItem = null;
				for (var i = 0; i < len; i++) {
					var data = unReadMsgList[i];
					var item = container.children('div[msgId="' + data['id'] + '"]');
					// 新的未读通知消息
					if (item.attr('msgId') == undefined && prevItem == null) {
						renderUnReadMsgItem(data, container, false);
						item = container.children('div[msgId="' + data['id'] + '"]');
						// 最新的一条未读通知记录不在未读通知列表中，说明有新的未读通知到达
						hasNewMsg = true;
					} else if (item.attr('msgId') == undefined && prevItem != null) {
						renderUnReadMsgItem(data, prevItem, true);
						item = container.children('div[msgId="' + data['id'] + '"]');
					}
					prevItem = item;
				}
				// 有新未读通知消息到达时，展开显示未读通知列表
				if (hasNewMsg) {
					showNotificationMessage();	// 展开显示通知消息
				}
				// 3. 移除集合中已渲染的未读通知消息
				for (var i = 0; i < len; i++) {
					unReadMsgList.remove(0);
				}
			}
			settingUnReadMsgAmount(amount);	// 设置未读通知记录数
		} else {
			// 加载数据出错，清空通知列表，并隐藏右下角的铃铛
			$('#metroNotificationCenterTips').text('');
			$('#metroNotificationCenterTips').hide();
			$('#notificationMessageOperate,#notificationMessageListContainer').hide();
			$('#notificationMessageListContainer').empty();
		}
		timeout_loadMsgAmount = window.setTimeout(loadUnReadMsgAmount, notificationMsgLoadFrequency * 100);	// 隔1分钟加载一次
	}, 'json');
}

// 获取可以显示的未读通知数
function getShowAmount() {
	var len = unReadMsgList.length;
	return len > maxShowAmount ? maxShowAmount : len;
}

// 设置未读通知记录数
function settingUnReadMsgAmount(amount) {
	if (amount != undefined)
		unReadMsgAmount = amount;
	if (unReadMsgAmount <= 0) {
		$('#metroNotificationCenterTips').text('');
		$('#metroNotificationCenterTips').hide();
		$('#notificationMessageOperate').hide();
	} else {
		$('#metroNotificationCenterTips').text(unReadMsgAmount);
		$('#metroNotificationCenterTips').show();
		$('#notificationMessageOperate').show();
	}
}

// 重新渲染未读通知列表
function reRenderUnReadMsgList(container) {
	container.empty();
	var len = getShowAmount();	// 获取可以显示的未读通知数
	if (len >= (typeof (notifyCollectShowNum)=="undefined"?5:notifyCollectShowNum) && notificationShowType.indexOf("collect") >= 0) { //折叠模式
		var length = unReadMsgList.length;//消息总数
		var data = {};
		data.systemName = 系统消息;
		data.ownerId = "admin";
		var now = new Date();
		var h = now.getHours();
		h = String(h).length == 1 ? "0" + h : h;
		var m = now.getMinutes();
		m = String(m).length == 1 ? "0" + m : m;
		data.createTime = "今天" + h + ":" + m;
		data.icon = "../commons/img/yes_96.png";
		data.content = "您有" + length + "条消息，点击查看";
		data.photo = "";
		renderUnReadMsgItem(data, container, null, true);
		settingUnReadMsgAmount(len);
	} else { //普通模式
		for (var i = 0; i < len; i++) {
			var data = unReadMsgList[i];
			renderUnReadMsgItem(data, container);
		}
		for (var i = 0; i < len; i++) {
			unReadMsgList.remove(0);
		}
	}
}

// 渲染未读通知消息，isAfter: (undefined: append, true: after, false: prepend)
function renderUnReadMsgItem(data, container, isAfter, isCollect) {
	var item = $('<div class="notification-message-item-container"></div>');
	item.addClass(data['notifyLevel']).attr('msgId', data['id']).attr('registerId', data['registerId']);
	var system_icon = $('<span class="notification-appsystem-icon"></span>');
	if (data['icon'] == undefined || data['icon'] == '') {
		system_icon = $('<img class="notification-appsystem-icon" />');
		if (data['notifyLevel'] == 'w') {
			system_icon.attr('src', '../apps/com.actionsoft.apps.notification/img/icon64-warning.png');
		} else if (data['notifyLevel'] == 'e') {
			system_icon.attr('src', '../apps/com.actionsoft.apps.notification/img/icon64-error.png');
		} else {
			system_icon.attr('src', '../apps/com.actionsoft.apps.notification/img/icon64.png');
		}
	} else {
		system_icon = $('<img class="notification-appsystem-icon" />');
		system_icon.attr('src', data['icon']);
	}
	var sender_photo = $('<span class="notification-sender-photo"></span>');
	if (data['photo'] != undefined && data['photo'] != '') {
		sender_photo = $('<img class="notification-sender-photo" />');
		sender_photo.attr('src', data['photo']);
	}
	var content_container = $('<div class="notification-message-content-container"></div>');
	var system_name = $('<div class="notification-appsystem-name">' + data['systemName'] + '</div>');
	var content_width = $(window).width() - 420;
	var maxFonts = content_width / 13 * 2 - 3;
	var content = $('<div class="notification-message-content">' + data['content'] + '</div>');
//	if (data['content'].length > maxFonts) {
//		alert(data['content'].substring(0, maxFonts));
//	    content.html(data['content'].substring(0, maxFonts) + '...');
//	}
	var buttons = $('<div class="notification-operate-buttons"></div>');
	var datetime = $('<span class="notification-datetime">' + data['createTime'] + '</span>');
	if(!data['isImportant']){
		var operate_close = $('<span class="notification-operate-close" title="' + "关闭" + '"></span>');
		operate_close.click(function (e) {
			readNotificationMessage($(this).parent(), isCollect);
			$(document).quicktip('close');	// 关闭quicktip提示
		});
	}
	/*var operate_close = $('<span class="notification-operate-close" title="' + 关闭 + '"></span>');
	operate_close.click(function (e) {
		readNotificationMessage($(this).parent(), isCollect);
		$(document).quicktip('close');	// 关闭quicktip提示
	});*/
	// 点击内容，打开通知中心
	content.click(function (e) {
		var messageId = $(this).parent().parent().attr('msgId');
		showFunctionWindow("notificationCenter" + messageId, 通知中心, "./w?sid=" + sid + "&cmd=com.actionsoft.apps.notification_center" + "&messageId=" + messageId);
		if ($('#notificationMessageOperate').next().css('display') != 'none') {
			$('#notificationMessageOperate').click();
		}
		clearTimeout(timeout_loadMsgAmount);
		loadUnReadMsgAmount();    // 加载未读
	});
	var operateButtons = data['buttons'];
	if (operateButtons == undefined) {
		if (isCollect) { //折叠
			datetime.hide();
			$(buttons).css('right', '60px');
			var detail = $('<span class="button notification-operate-button">查看</span>');
			buttons.append(detail);
			detail.click(function (e) {	//  点击打开通知中心
				showFunctionWindow("notificationCenter", "通知中心", "./w?sid=" + sid + "&cmd=com.actionsoft.apps.notification_center");
				var itemObj = $(this).parent().parent();
				$("#notificationMessageContainer").hide();
				$(itemObj).stop().slideUp('slow', function (e) {
					$(itemObj).remove();
					settingUnReadMsgAmount(unReadMsgList.length);
				});
			});
			//var ignore = $('<span class="button notification-operate-button">一键关闭</span>');
			var ignore = $('<span id="skins-read-all" class="button notification-operate-button">一键已读</span>');
			buttons.append(ignore);
			ignore.click(function (e) {	//  一键已读，设置全部为已读
				readNotificationAllMessage($(this).parent().parent(), isCollect, true);
				//readNotificationMessage($(this).parent().parent(), isCollect, true);
			});
			buttons.css("right", "40px");
		} else {
			buttons.css("right", "110px");
			var _button = $('<span class="button notification-operate-button">忽略</span>');
			buttons.append(_button);
			_button.click(function (e) {	//  忽略，设置为已读
				readNotificationMessage($(this).parent().parent(), isCollect);
			});
		}
	} else {
		var len_ii = operateButtons.length;
		// 最多值允许3个按钮
		len_ii = (len_ii > 3) ? 3 : len_ii;
		for (var ii = 0; ii < len_ii; ii++) {
			var _button = operateButtons[ii];
			var action = _button['action'] == undefined ? '' : _button['action'];
			var functionId = _button['functionId'] == undefined ? '' : _button['functionId'];
			var functionName = _button['functionName'] == undefined ? '' : _button['functionName'];
			// 如果只给定名称，没有action动作参数，在该button区域显示一个简单提示信息。例如用户批准了加入小组的申请，在通知中心再次查看该信息时逻辑判断该用户已加入，则不提供批准的button，显示“ABC已被批准加入XYZ小组”
			if (action == '') {
				var _btn = $('<span class="notification-operate-info">' + _button['name'] + '</span>');
				buttons.append(_btn);
				continue;
			}
			var _btn = $('<span class="button notification-operate-button">' + _button['name'] + '</span>');
			var color = _button['color'] == undefined ? '' : _button['color'];
			_btn.addClass(color);
			_btn.attr('target', _button['target']).attr('action', action).attr('functionId', functionId).attr('functionName', functionName);
			_btn.click(function (e) {
				var target = $(this).attr('target');
				if (target == 'blank' || target == '_blank') {
					window.open($(this).attr('action'));
				} else if (target == 'mainFrame') {
					window.showFunctionWindow($(this).attr('functionId'), $(this).attr('functionName'), $(this).attr('action'), true);
				} else if (target == 'ajax') {
					awsui.ajax.post($(this).attr('action'), {}, function (e) {
					}, 'json');
				} else if (target == 'function') {
					eval($(this).attr('action'));
				}
				readNotificationMessage($(this).parent().parent());		// 设置为已读
			});
			buttons.append(_btn);
		}
	}
	if (isAfter == undefined) {
		container.append(item);
	} else if (isAfter) {
		container.after(item);
	} else {
		container.prepend(item);
	}
	item.append(system_icon).append(sender_photo).append(content_container).append(buttons).append(datetime).append(operate_close);
	content_container.append(system_name).append(content);
	item.stop().slideDown('fast');
}

//阅读通知消息
function readNotificationMessage(itemObj, ignore) {
	var msgId = $(itemObj).attr('msgId');
	if (ignore) {
		msgId = "^^^all";
	}
	var registerId = $(itemObj).attr('registerId');
	awsui.ajax.post('./jd?sid=' + sid + '&cmd=com.actionsoft.apps.notification_read_message', {'id': msgId, 'registerId': registerId}, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			$(itemObj).stop().slideUp('slow', function (e) {
				$(itemObj).remove();
				/*if (ignore) {
					settingUnReadMsgAmount(0);
				} else {
					unReadMsgAmount--;
					settingUnReadMsgAmount();
					if (unReadMsgList.length > 0) {
						var container = $('#notificationMessageListContainer');
						renderUnReadMsgItem(unReadMsgList[0], container);
						unReadMsgList.remove(0);
					}
				}*/
				if (unReadMsgList.length > 0) {
					var container = $('#notificationMessageListContainer');
					renderUnReadMsgItem(unReadMsgList[0], container);
					unReadMsgList.remove(0);
				}
			});
			var amount = responseObject['data']['amount'];
			settingUnReadMsgAmount(amount);
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}

function readNotificationAllMessage(itemObj, ignore) {
	var msgId = $(itemObj).attr('msgId');
	if (ignore) {
		msgId = "^^^all";
	}
	var registerId = $(itemObj).attr('registerId');
	awsui.ajax.post('./jd?sid=' + sid + '&cmd=com.actionsoft.apps.notification_read_all_message', {'id': msgId, 'registerId': registerId}, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			/*var amount = responseObject['data']['amount'];
			$(itemObj).stop().slideUp('slow', function (e) {
				$(itemObj).remove();
				if (ignore) {
					loadUnReadMsgAmount();
				} else {
					unReadMsgAmount--;
					settingUnReadMsgAmount();
					if (unReadMsgList.length > 0) {
						var container = $('#notificationMessageListContainer');
						renderUnReadMsgItem(unReadMsgList[0], container);
						unReadMsgList.remove(0);
					}
				}
				$('#notificationMessageListContainer').hide();
				$('#notificationMessageOperate').addClass('top').attr('title', 显示);
				$('#notificationMessageOperate').children('img').attr('src', '../apps/com.actionsoft.apps.skins.mportal2/img/logo-notification-untitled.png');
			});
			var amount = responseObject['data']['amount'];
			settingUnReadMsgAmount(amount);*/
			var amount = responseObject['data']['amount'];
			$(itemObj).stop().slideUp('slow', function (e) {
				$(itemObj).remove();
				if (ignore) {
					loadUnReadMsgAmount();
				} else {
					unReadMsgAmount--;
					settingUnReadMsgAmount();
					if (unReadMsgList.length > 0) {
						var container = $('#notificationMessageListContainer');
						renderUnReadMsgItem(unReadMsgList[0], container);
						unReadMsgList.remove(0);
					}
				}
				$('#notificationMessageOperate').addClass('top').attr('title', 显示);
				$('#notificationMessageOperate').children('img').attr('src', '../apps/com.actionsoft.apps.skins.mportal2/img/logo-notification-untitled.png');
			});
			var amount = responseObject['data']['amount'];
			//设置展示通知数量
			settingUnReadMsgAmount(amount);
			//重新加载未读通知
			loadUnReadMsgAmount();
			//去除皮肤一键已读按钮
			$("#skins-read-all").css('display', 'none');
			$('#notificationMessageListContainer').hide();
			$('#notificationMessageOperate').addClass('top').attr('title', 显示);
			$('#notificationMessageOperate').children('img').attr('src', '../apps/com.actionsoft.apps.skins.mportal2/img/logo-notification-untitled.png');
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}

// 已读消息（供外部调用）
top.window.readNotificationMsg = function (msgId) {
	var container = $('#notificationMessageListContainer');
	var item = container.children('div[msgId="' + msgId + '"]');
	if (item.hasClass('notification-message-item-container')) {	// 已展示出
		item.remove();
		unReadMsgAmount--;
		settingUnReadMsgAmount(unReadMsgAmount);
		if (unReadMsgList.length > 0) {
			renderUnReadMsgItem(unReadMsgList[0], container);
			unReadMsgList.remove(0);
		}
	} else {	// 未展示
		var len = unReadMsgList == undefined ? 0 : unReadMsgList.length;
		for (var i = 0; i < len; i++) {
			var message = unReadMsgList[i];
			if (message['id'] == msgId) {
				unReadMsgList.remove(i);
				unReadMsgAmount--;
				reRenderUnReadMsgList(container);
				break;
			}
		}
	}
};

//显示消息通知
function showNotificationMessage() {
	var _self = $('#notificationMessageOperate');
	// 展开
	_self.removeClass('top');
	_self.next().stop().slideDown('fast', function (e) {
		_self.attr('title', 隐藏);
		_self.children('img').attr('src', '../apps/_bpm.portal/img/notification.png');
	});
}

/*
 *  方法:Array.remove(dx) 
 *  功能:根据元素位置值删除数组元素. 
 *  参数:元素值 
 *  返回:在原数组上修改数组 
 *  作者：pxp 
 */
Array.prototype.remove = function (idx) {
	if (isNaN(idx) || idx > this.length) {
		return false;
	}
	for (var i = 0, n = 0; i < this.length; i++) {
		if (this[i] != this[idx]) {
			this[n++] = this[i];
		}
	}
	this.length -= 1;
};