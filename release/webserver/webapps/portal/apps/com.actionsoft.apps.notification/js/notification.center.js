$(document).ready(function () {
	var notifParam = {};
	notifParam['curCounts'] = 0;
	notifParam['counts'] = 0;
	notifParam['limit'] = 15;
	$('.notification-center-tabs').children('a[tit]').unbind('click').click(function (e) {
		$(this).siblings().removeClass("active");
		$(this).addClass("active");
		if ($(this).attr('tit') == 'unread') {
			reloadNotificationMessageList(false);
		} else if ($(this).attr('tit') == 'readed') {
			reloadNotificationMessageList(true);
		}
	});
	
	// 重新加载数据
	function reloadNotificationMessageList(readed) {
		// 清空通知详细信息
		clearMessageDetail();
		var unreadMessageLayer = $('#notificationMessageLayer');
		unreadMessageLayer.empty();
		notifParam['curCounts'] = 0;
		loadNotificationMessageList(readed);
	}
	
	// 加载通知列表
	function loadNotificationMessageList(readed) {
		var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.notification_load_notification_message';
		$.post(url, {'readed': readed, start: notifParam['curCounts'], limit: notifParam['limit']}, function (responseObject) {
			if (responseObject['result'] == 'ok') {
				var contentUnreadMessageLayer = $('#notificationMessageLayer');
				var html = "<div id='notificationMessageLayerContent' class='notification-center-list-layer left content'>" +
					"</div>" +
					"<div id='notificationMessageLayerBottom' class='notification-center-list-layer left bottom'>" +
					"</div>";
				contentUnreadMessageLayer.append(html);
				var unreadMessageLayer = $('#notificationMessageLayerContent');
				var datas = responseObject['data']['list'];
				var len = datas.length;
				//是否全部已读
				var readAll = false;
				for (var i = 0; i < len; i++) {
					var data = datas[i];
					if (data['hasImportant']) {
						readAll = true;
						break;
					}
				}
				for (var i = 0; i < len; i++) {
					var data = datas[i];
					var _item = $('<div class="notification-message-item"></div>');
					if (readed == 0)
						_item.addClass('unread');
					var _icon = $('<img class="notification-message-item-icon"/>');
					if (data['icon'] == undefined || data['icon'] == '') {
						if (data['notifyLevel'] == 'w') {
							_icon.attr('src', '../apps/com.actionsoft.apps.notification/img/icon64-warning.png');
						} else if (data['notifyLevel'] == 'e') {
							_icon.attr('src', '../apps/com.actionsoft.apps.notification/img/icon64-error.png');
						} else {
							_icon.attr('src', '../apps/com.actionsoft.apps.notification/img/icon64.png');
						}
					} else {
						_icon.attr('src', data['icon']);
					}
					var _container = $('<div class="notification-message-item-container"></div>');
					var _system_name = $('<span class="system-name">' + data['systemName'] + '</span>');
					var _app_id = $('<span class="appid">' + data['appId'] + '</span>');
					var _important_tip = "<img src=\"../commons/img/user.online.png\" border=\"0\" align=\"absmiddle\" awsui-qtip=\"重要\">";
					unreadMessageLayer.append(_item);
					_item.append(_icon).append(_container);
					_container.append(_system_name).append(_app_id);
					_system_name.addClass(data['notifyLevel']);
					/*if (data['isImportant']) {
						_system_name.append(_important_tip);
					}*/
					_item.attr('msgId', data['id']).attr('registerId', data['registerId']).attr('readed', readed).attr("isimportant", data['isImportant']);
					_item.off("click").on("click", function (e) {
						// 点击阅读
						$(this).siblings().removeClass("current");
						$(this).removeClass('unread').addClass('current');
						// 加载消息详细信息
						loadMessageDetail($(this).attr('msgId'), $(this).attr('registerId'), $(this).attr('readed'), this);
						if ($('.notification-center-tabs').find('.active').attr('tit') == 'unread') {
							$(this).fadeOut();//remove();
							if ($('#notificationMessageLayer').children().length <= 0) {
								unreadMessageLayer.append('<div class="notification-message-item no-record">' + 无未读通知 + '</div>');
							}
						}
					});
				}
				if (len == 0 && !readed) {
					unreadMessageLayer.append('<div class="notification-message-item no-record">' + 无未读通知 + '</div>');
				} else if (len == 0 && readed) {
					unreadMessageLayer.append('<div class="notification-message-item no-record">' + 无已读通知 + '</div>');
				}
				else if (len > 0 && !readed && readAll) {
					var readAll = $('<div class="button notification-operate-button"  id="notification-read-all" style="float: right; margin-right: 118px; color: #ffffff; background-color: #3383da;">' + 一键已读 + '</div>');
					$("#notificationMessageLayerBottom").append(readAll);
					readAll.click(function (e) { //  一键关闭，设置全部为已读
						//notificationReadAll();
						notificationReadAllPc();
					});
				}
				// 记录分页信息
				notifParam['curCounts'] += len;
				notifParam['counts'] = responseObject['data']['counts'];
				if (notifParam['curCounts'] < notifParam['counts'] && len > 0) {
					$("#notificationMessageLayer").scroll(function () {  //滚动到底端自动加载
						var $this = $(this),
							viewH = $(this).height(),//可见高度
							contentH = $(this).get(0).scrollHeight,//内容高度
							scrollTop = $(this).scrollTop();//滚动高度
						if ((contentH - viewH) - scrollTop == 0 && scrollTop > 0) { //到达底部100px时,加载新内容
							if (notifParam['curCounts'] < notifParam['counts']) {
								loadNotificationMessageList(readed);
							}
						}
					});
				}
//				if (notifParam['curCounts'] < notifParam['counts']) {
//					_more = $('<div class="apps-load-more">'+加载更多+'</div>');
//					unreadMessageLayer.append(_more);
//					_more.click(function(e) {
//						$(this).remove();
//						loadNotificationMessageList(readed);
//					});
//				}
				// 自动打开某消息
				if (!readed) {
					var messageItem = $('.notification-message-item[msgid="' + initMessageId + '"]');
					if (messageItem.hasClass('notification-message-item')) {
						messageItem.click();
					}
				} else if (len != 0) { // 已读默认打开第一条
					$('.notification-message-item:first').click();
				}
			} else {
				$.simpleAlert(responseObject['msg'], responseObject['result']);
			}
		}, 'json');
	}
	
	//判断是否展示一键已读
	function showReadAll() {
		var isimportant = 0;
		$('#notificationMessageLayerContent div').each(function (i, content) {
			if ($(this).attr('isimportant') == "false" && $(this).attr('readed') == "false") {
				isimportant = isimportant + 1;
			}
		});
		if (isimportant > 0) {
			$("#notificationMessageLayerBottom").show();
		}
		else {
			$("#notificationMessageLayerBottom").hide();
		}
	}
	
	// 加载消息详细信息
	function loadMessageDetail(msgId, registerId, readed, item) {
		var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.notification_load_message_detail';
		awsui.ajax.post(url, {'id': msgId, 'registerId': registerId, 'readed': readed}, function (responseObject) {
			if (responseObject['result'] == 'ok') {
				if (item) {
					$(item).attr('readed', true);
					showReadAll();
				}
				var message = responseObject['data']['message'];
				var profile = responseObject['data']['profile'];
				var _container = $('#notificationMessageDetailContainer');
				_container.empty().addClass('line');
				var _reg_item = $('<div class="notification-message-item notification-register-layer"></div>');
				var _reg_icon = $('<img id="registerAppLogo" class="notification-message-item-icon" src="' + profile['icon'] + '"/>');
				var _reg_msg_container = $('<div class="notification-message-item-container"></div>');
				var _reg_sysname = $('<span id="registerSystemName" class="system-name">' + profile['systemName'] + '</span>');
				var _reg_appid = $('<span id="registerAppId" class="appid">' + message['readTime'] + '</span>');
				if ((profile['icon'] == undefined || profile['icon'] == '')) {
					if (message['notifyLevel'] == 'w') {
						_reg_icon.attr('src', '../apps/com.actionsoft.apps.notification/img/icon64-warning.png');
					} else if (message['notifyLevel'] == 'e') {
						_reg_icon.attr('src', '../apps/com.actionsoft.apps.notification/img/icon64-error.png');
					} else {
						_reg_icon.attr('src', '../apps/com.actionsoft.apps.notification/img/icon64.png');
					}
				}
				_container.append(_reg_item);
				_reg_item.append(_reg_icon).append(_reg_msg_container);
				_reg_msg_container.append(_reg_sysname).append(_reg_appid);
				if (message['ownerId'] != '') {
					var _sender_item = $('<div class="notification-sender-layer"></div>');
					var _sender_msg_container = $('<div class="notification-sender-container"></div>');
					var _sender_user = $('<span id="senderUser" class="username">' + message['userName'] + '</span>');
					var _sender_dept = $('<span id="senderDept" class="department">' + message['departmentName'] + '</span>');
					if (window.isYijingWechat) {
						_sender_user = $('<span id="senderUser" class="username"><ww-open-data type="userName" openid="' + message['userName'] + '"></ww-open-data></span>');
						_sender_dept = $('<span id="senderDept" class="department"><ww-open-data type="departmentName" openid="' + message['departmentName'] + '"></ww-open-data></span>');
					}
					var _sender_photo = $('<div class="notification-sender-photo-continer"><img id="senderPhoto" class="notification-sender-photo" src="' + message['photo'] + '"/></div>');
					_container.append(_sender_item);
					_sender_item.append(_sender_msg_container).append(_sender_photo);
					_sender_msg_container.append(_sender_user).append(_sender_dept);
				}
				var content = responseObject['data']['content'];
				content = content == null ? "" : content.replace(/ /g, "&nbsp;").replace(/\n/g, "<br>");
				if (window.isYijingWechat) {
					content = replaceWWOpenData(content);
				}
				$('#notificationMessageContent').html(content);
				if (responseObject['data']['content'] != undefined) {
					var _btn_div = $('<div class="notification-message-operate-container"></div>');
					var _bottons = responseObject['data']['buttons'];
					var len = _bottons == undefined ? 0 : _bottons.length;
					if (len > 0) {
						for (var i = 0; i < len; i++) {
							var _botton = _bottons[i];
							var action = _botton['action'] == undefined ? '' : _botton['action'];
							var functionId = _botton['functionId'] == undefined ? '' : _botton['functionId'];
							var functionName = _botton['functionName'] == undefined ? '' : _botton['functionName'];
							// 如果只给定名称，没有action动作参数，在该button区域显示一个简单提示信息。例如用户批准了加入小组的申请，在通知中心再次查看该信息时逻辑判断该用户已加入，则不提供批准的button，显示“ABC已被批准加入XYZ小组”
							if (action == '') {
								_btn = $('<span class="notification-handle-info">' + _botton['name'] + '</span>');
								_btn_div.append(_btn);
								continue;
							}
							var _btn = $('<span type="button" class="notification-button">' + _botton['name'] + '</span>');
							var color = _botton['color'] == undefined ? '' : _botton['color'];
							_btn.addClass(color);
							_btn.attr('target', _botton['target']).attr('action', action).attr('functionId', functionId).attr('functionName', functionName);
							_btn.click(function (e) {
								var target = $(this).attr('target');
								if(top.dingtalk || (top.dd && top.dd.biz)){
									target == 'blank';
								}
								if (target == 'blank' || target == '_blank') {
									window.open($(this).attr('action'));
								} else if (target == 'mainFrame') {
									var functionId = $(this).attr('functionId');
									if($(this).attr('functionId')==""){
										functionId = "通知";
									}
									try {
										top.window.showFunctionWindow(functionId, $(this).attr('functionName'), $(this).attr('action'), true);
									}catch (e) {
									
								    }
								} else if (target == 'ajax') {
									awsui.ajax.post($(this).attr('action'), {}, function (data) {
										if (data['result'] == 'ok') {
											// 重新format
											loadMessageDetail(msgId, registerId, true);
										} else {
											$.simpleAlert(data['msg'], data['result']);
										}
									}, 'json');
								} else if (target == 'function') {
									eval($(this).attr('action'));
								} else if (target == 'side') {
									var topwindow = window.top;
									if (!topwindow) {
										topwindow = window;
									}
									$("html", topwindow.document).css("overflow", "hidden");
									topwindow.$.openSidebar({
										url: $(this).attr('action'),
										title: "",
										closeText: "收起",
										width: "700px",
										isMode: false,
										iframeId: "notificationside",
										onClose: function () {
											$("html", topwindow.document).css("overflow", "");
										}
									});
								}
							});
							_btn_div.append(_btn);
						}
						$('#notificationMessageContent').append(_btn_div);
					}
				}
				setTimeout(function () {
					bindAllWWOpenData();
				}, 100);
				// 同步主题的未读消息
//				if (!readed)
				try{
				  top.window.readNotificationMsg(msgId);
				}catch (e) {
				
				}
			} else {
				$.simpleAlert(responseObject['msg'], responseObject['result']);
			}
		}, 'json');
	}
	
	// 清空通知详细信息
	function clearMessageDetail() {
		$('#notificationMessageDetailContainer').empty().removeClass('line');
		$('#notificationMessageContent').empty();
	}
	
	// 通知管理
	$('#notificationManage').click(function (e) {
		var url = "./w?sid=" + sid + "&cmd=com.actionsoft.apps.notification_manage";
		try{
			window.parent.showFunctionWindow("notificationCenter", 通知管理, url, true);
		}catch(e){
			window.top.open(url);
		}
	});
	
	//一键已读
	function notificationReadAll() {
		var msgId = "^^^all";
		var registerId = "";
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "json",
			async: false,
			data: {
				cmd: "com.actionsoft.apps.notification_read_message",
				sid: sid,
				id: msgId,
				registerId: registerId
			},
			success: function (data) {
				if (data['result'] == 'ok') {
					reloadNotificationMessageList(false);
					var counts = data.data.amount;
					try{
					  top.window.reSettingUnReadMsgAmount(counts);
					}catch (e) {
					
					}
				} else {
					$.simpleAlert(data['msg'], data['result']);
				}
			}
		});
	}
	
	//readAll
	function notificationReadAllPc() {
		var msgId = "^^^all";
		var registerId = "";
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "json",
			async: false,
			data: {
				cmd: "com.actionsoft.apps.notification_read_all_message",
				sid: sid,
				id: msgId,
				registerId: registerId
			},
			success: function (data) {
				if (data['result'] == 'ok') {
					reloadNotificationMessageList(false);
					var counts = data.data.amount;
					try {
						top.window.reSettingUnReadMsgAmount(counts);
					}catch (e) {
					
					}
				} else {
					$.simpleAlert(data['msg'], data['result']);
				}
			}
		});
	}
	
	function initPage() {
		resizeTable();
		reloadNotificationMessageList(false);
	}
	
	initPage();
	// 当改变窗口大小时自适应DIV高度
	$(window).off("resize.main").on("resize.main", function () {
		resizeTable();
	});
	
	// 自适应Table展示内容的宽度
	function resizeTable() {
		var _tabs_height = $('.notification-center-tabs').height();
		var _height = $(window).height() - _tabs_height - 60;
		$('#notificationMessageLayer,#notificationMessageDetailLayer').stop().animate({
			height: _height + 'px'
		}, 100);
		var _msg_head_height = $('#notificationMessageDetailContainer').height();
		_height = _height - _msg_head_height - 30;
		$('#notificationMessageContent').stop().animate({
			height: _height + 'px'
		}, 100);
	}
	
	window.reloadNotificationMessageList = function () {
		reloadNotificationMessageList(false);
	}
});