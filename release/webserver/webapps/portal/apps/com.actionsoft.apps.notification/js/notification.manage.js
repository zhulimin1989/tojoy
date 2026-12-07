$(document).ready(function () {
	var options = {
		showtextflag: true,
		className: 'switchery',
		disabled: false,
		disabledOpacity: 0.5,
		speed: '0.1s',
		ontext: 是,
		offtext: 否,
		swwidth: 60,
		swheight: 25,
		fontSize: 14
	};
	$('#notifyContent').bind('keyup', function (e) {
		var len = $(this).val().length;
		if (len > 500) {
			$.simpleAlert(最多允许输入500字);
			$(this).val($(this).val().substring(0, 500));
			$(this).focus();
		}
		$('#notifyContentSize').text(500 - (len > 500 ? 500 : len));
	});
	//初始化地址簿
	var options = {
		filter: {
			addressType: "user",
			isAdvMode: true,
			addressSetting: {
				range: "department",
				delimiter: " ",
				choiceType: "multiple",
				leafType: "user"
			},
			sourceField: "UID,USERNAME",
			targetField: "targetId,targetName"
		}
	}
	$("#targetName").address(options);
	// 发送系统消息
	$('#sendMessageBtn').click(function (e) {
		$("#sendNotificationMessageDailog").dialog({// dialog
			title: 发送系统消息,
			buttons: [{
				text: 确定,
				cls: "blue",
				handler: function () {
					var targetName = $('#targetName').val();
					if ($.trim(targetName) == '') {
						$.simpleAlert(接收人不能为空, 'info');
						return;
					}
					var notifyContent = $('#notifyContent').val();
					if ($.trim(notifyContent) == '') {
						$.simpleAlert(消息内容不能为空, 'info');
						return;
					}
					var params = $('#sendNotificationMessageForm').serialize();
					$.simpleAlert(正在发送, "loading", 30000, {model: true});
					disableAll();
					$.post('./jd?sid=' + sid + '&cmd=com.actionsoft.apps.notification_send_message', params, function (responseObject) {
						$.simpleAlert('close');
						if (responseObject['result'] == 'ok') {
							$.simpleAlert(发送成功, 'ok', 1000);
							loadAppList();
							$("#sendNotificationMessageDailog").dialog('close');
							$('#sendNotificationMessageForm').get(0).reset();
							$('#notifyContentSize').text(500);
							$('#org_unit_tree').empty();
							enableAll();
						} else {
							$.simpleAlert(responseObject['msg'], responseObject['result']);
						}
					}, 'json');
				}
			}, {
				text: 关闭,
				handler: function () {
					$("#sendNotificationMessageDailog").dialog('close');
					enableAll();
				}
			}]
		});
		/*
				$("#targetName").address({
					filter : {
						"addressSetting" : {
							"choiceType" : "multiple",
							"delimiter" : " ",
							"filterClass" : "",
							"isDisplayMap" : false,
							"isDisplayOtherMap" : false,
							"layerFrom" : "",
							"layerTo" : "",
							"leafType" : "user",
							"range" : "department",
							"rootDetpId" : ""
						},
						"addressType" : "user",
						"isAdvMode" : true,
						"sourceField" : "userName,userId",
						"targetField" : "targetName,targetId"
					}
				});
		*/
	});
	
	function getTreeValue() {
		var nodes = checkTree.getCheckedNodes();
		var userIdArray = new Array();
		var userNameArray = new Array();
		//获取节点名称/可以拿数据源中已有的任何数据
		for (var i = 0; i < nodes.length; i++) {
			var node = nodes[i];
			if (node['type'] == 'user' && !userIdArray.contains(node['uid'])) {
				userIdArray.push(node['uid']);
				userNameArray.push(node['name'].replace('(兼)', ''));
			}
		}
		$('#targetId').val(userIdArray.join(' '));
		$('#targetName').val(userNameArray.join(' '));
		return userIdArray.join(",");
	}
	
	// 加载树子节点
	function loadChildTreeNode(treeNode) {
		if (!checkTree.existsChildren(treeNode.id)) {
			var id = treeNode.id;
			var dataModel = {
				url: './jd?sid=' + sid + '&cmd=com.actionsoft.apps.notification_load_org_tree',
				method: "POST",
				dataType: "text",
				params: {
					type: treeNode.type,
					id: treeNode.id,
				}
			};
			var childNode = checkTree.getData(dataModel);
			checkTree.buildChilren(eval(childNode), treeNode);
		}
	}
	
	var checkTree;
	
	function initOrgTree() {
		var setting = {
			checkbox: true,
			showTitle: true,
			showLine: true
		};
		setting.dataModel = {
			url: './jd?sid=' + sid + '&cmd=com.actionsoft.apps.notification_load_org_tree',
			method: "post",  //异步加载方式，非异步加载不需使用此项
			dataType: "json" //服务器相应数据类型，非异步加载不需使用此项
		};
		checkTree = awsui.tree.init($("#org_unit_tree"), setting);
	}
	
	$("#targetName").mousedown(function (e) {
		$("#unitTreeDailog").dialog({
			title: 组织机构,
			buttons: [{
				text: 确定,
				cls: "blue",
				handler: function () {
					getTreeValue();
					$("#unitTreeDailog").dialog("close");
				}
			}, {
				text: 关闭,
				handler: function () {
					$("#unitTreeDailog").dialog('close');
				}
			}],
			onClose: function () {  //关闭窗口执行
			}
		});
		$("#targetName").blur();
	});
	// 通知到达声音提醒设置
	$('#soundTips').attr('checked', soundTips);
	$("#soundTips").switchButton(options);//初始化开关组件
	$("#soundTips").change(function () {
		var checked = $(this).prop("checked");
		var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.notification_setting_sound_tips';
		awsui.ajax.post(url, {
			'isTips': checked
		}, function (responseObject) {
			if (responseObject['result'] == 'ok') {
				if (checked) {
					$.simpleAlert(开启声音提示);
				} else {
					$.simpleAlert(关闭声音提示);
				}
			} else {
				$.simpleAlert(responseObject['msg'], responseObject['result']);
			}
		}, 'json');
	});
	
	// 加载列表
	function loadAppList() {
		var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.notification_load_register_apps';
		$.post(url, {}, function (responseObject) {
			if (responseObject['result'] == 'ok') {
				var registerAppsTable = $('#registerAppsTable');
				var datas = responseObject['data']['list'];
				var len = datas.length;
				registerAppsTable.empty();
				for (var i = 0; i < len; i++) {
					var data = datas[i];
					var _tr = $('<tr></tr>');
					var _td_no = $('<td class="notification-list-td no">' + (i + 1) + '</td>');
					var _td_system_name = $('<td class="notification-list-td appsystem"></td>');
					var _system_icon = $('<img class="notification-appsystem-icon" src=""/>');
					if (data['icon'] == undefined || data['icon'] == '') {
						_system_icon.attr('src', '../apps/com.actionsoft.apps.notification/img/icon64.png');
					} else {
						_system_icon.attr('src', data['icon']);
					}
					var _system_container = $('<div class="notification-appsystem-container"></div>');
					var _system_name = $('<span class="notification-appsystem-systemname">' + data['systemName'] + '</span>');
					var _app_id = $('<span class="notification-appsystem-appid">' + data['appId'] + '</span>');
					var _td_active_counts = $('<td class="notification-list-td activecounts">' + data['activeCounts'] + '</td>');
					var _td_history_counts = $('<td class="notification-list-td historycounts">' + data['historyCounts'] + '</td>');
					var _td_isclose = $('<td class="notification-list-td isclose"></td>');
					var _isclose_check = $('<input type="checkbox" />');
					var _td_isimportant = $('<td class="notification-list-td isimportant"></td>');
					var _isimportant_check = $('<input type="checkbox" checked/>');
					_isimportant_check.attr('checked', data['isImportant']);
					_isimportant_check.attr('registerId', data['id']);
					_isclose_check.attr('checked', !data['isClose']);
					_isclose_check.attr('registerId', data['id']);
					var _td_isstore = $('<td class="notification-list-td isstore"></td>');
					var _isstore_check = $('<input type="checkbox" checked />');
					_isstore_check.attr('checked', data['isStore']);
					_isstore_check.attr('registerId', data['id']);
					registerAppsTable.append(_tr);
					_tr.append(_td_no).append(_td_system_name).append(_td_active_counts).append(_td_history_counts).append(_td_isclose).append(_td_isimportant).append(_td_isstore);
					_td_system_name.append(_system_icon).append(_system_container);
					_system_container.append(_system_name).append(_app_id);
					_td_isclose.append(_isclose_check);
					_td_isimportant.append(_isimportant_check);
					_td_isstore.append(_isstore_check);
					_isimportant_check.switchButton(options);//初始化开关组件
					_isimportant_check.change(function () {
						var checked = $(this).prop("checked");
						var registerId = $(this).attr('registerId');
						var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.notification_change_server_important_status';
						awsui.ajax.post(url, {
							'registerId': registerId,
							'isImportant': checked
						}, function (responseObject) {
							if (responseObject['result'] == 'ok') {
								if (checked) {
									$.simpleAlert(重要);
								} else {
									$.simpleAlert(不重要);
								}
							} else {
								$.simpleAlert(responseObject['msg'], responseObject['result']);
							}
						}, 'json');
					});
					_isclose_check.switchButton(options);//初始化开关组件
					_isclose_check.change(function () {
						var checked = $(this).prop("checked");
						var registerId = $(this).attr('registerId');
						var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.notification_change_server_status';
						awsui.ajax.post(url, {
							'registerId': registerId,
							'isClose': !checked
						}, function (responseObject) {
							if (responseObject['result'] == 'ok') {
								if (checked) {
									$.simpleAlert(开启服务);
								} else {
									$.simpleAlert(关闭服务);
								}
							} else {
								$.simpleAlert(responseObject['msg'], responseObject['result']);
							}
						}, 'json');
					});
					_isstore_check.switchButton(options);//初始化开关组件
					_isstore_check.change(function () {
						var checked = $(this).prop("checked");
						var registerId = $(this).attr('registerId');
						var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.notification_change_server_store_status';
						awsui.ajax.post(url, {
							'registerId': registerId,
							'isStore': checked
						}, function (responseObject) {
							if (responseObject['result'] == 'ok') {
								if (checked) {
									$.simpleAlert(启用持久化);
								} else {
									$.simpleAlert(关闭持久化);
								}
							} else {
								$.simpleAlert(responseObject['msg'], responseObject['result']);
							}
						}, 'json');
					});
				}
			} else {
				$.simpleAlert(responseObject['msg'], responseObject['result']);
			}
		}, 'json');
	}
	
	// 通知中心
	$('#notificationCenter').click(function (e) {
		var url = "./w?sid=" + sid + "&cmd=com.actionsoft.apps.notification_center";
		try{
			window.parent.showFunctionWindow("notificationCenter", "通知中心", url, true);
 		}catch(e){
			window.top.location.href = url;
		}

	});
	
	function initPage() {
		resizeTable();
		loadAppList();
	}
	
	initPage();
	// 当改变窗口大小时自适应DIV高度
	$(window).off("resize.main").on("resize.main", function () {
		resizeTable();
	});
	
	// 自适应Table展示内容的宽度
	function resizeTable() {
		var _table_h = $('.notification-list.header');
		var use_width = 360;
		use_width = _table_h.find('.no').width() + _table_h.find('.activecounts').width() + _table_h.find('.historycounts').width() + _table_h.find('.isclose').width() + _table_h.find('.isstore').width() + 20;
		var _width = _table_h.width() - use_width;
		$('.notification-list-td.appsystem').stop().animate({
			width: _width + 'px'
		}, 100);
		// 高度
		var height = $(window).height();
		var height_title = $('.notification-tool-container').height();
		var height_header = $('.notification-main-content-header').height();
		$('#registerAppsContainer').stop().animate({
			height: (height - height_title - height_header - 20) + 'px'
		}, 100);
	}
});
Array.prototype.contains = function (item) {
	return RegExp("\\b" + item + "\\b").test(this);
};