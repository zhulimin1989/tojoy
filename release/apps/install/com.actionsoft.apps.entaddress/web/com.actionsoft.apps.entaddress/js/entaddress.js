$(document).ready(function () {
	//初始化数据
	var addressParams = window.addressParams = {};
	var paggingParam = window.paggingParam = {};
	paggingParam['curCounts'] = 0;
	paggingParam['counts'] = 0;
	paggingParam['limit'] = rowLimit;
	addressParams['containSubDept'] = $("#containSubDept").val();//包含下级
	addressParams['companyId'] = $("#companyId").val();//单位
	addressParams['departmentId'] = $("#departmentId").val();//部门
	addressParams['pyIndex'] = '';//ABC
	$(window).layout({
		left: {
			target: "#simple-left",
			closable: false,
			dragable: false,
			afterDrag: function () {
				resizeDiv();
			}
		},
		right: {
			target: "#simple-right"
		},
		separater: {
			target: "#simple-layout-separater",
			width: 0
		}
	});
	//是否展示邮箱
	if (ifShowMail == 'true') {
		$('#entAddrDep').after('<th class="reportTitle" style="width:140px; text-align: left;">' + 邮箱 + '</th>');
	}
	//禁止ESC事件
	document.onkeydown = killesc;
	
	function killesc(event) {
		var agent = navigator.userAgent.toLowerCase();
		if (agent.indexOf("msie 8") > -1 || agent.indexOf("msie 9") > -1) {
			if (window.event.keyCode == 27) {
				isContinueThere = true;
				isContinueFour = true;
				$("#entaddress_unitAddress_dlg").dialog("close");
				return false;
			}
		} else {
			if (event.keyCode == 27) {
				isContinueThere = true;
				isContinueFour = true;
				$("#entaddress_unitAddress_dlg").dialog("close");
				return false;
			}
		}
	}
	
	initAllTree();//初始化单位通讯录结构树及设置单位管理员结构树
	initData();		//初始化单位联系人列表
	renderHistoryRecords(historyRecords);	// 访问历史
	var isContinueFour = true;
	//设置单位管理员事件
	$("#unitAddressManager").bind("click", function () {
		if (!isContinueFour) return;
		isContinueFour = false;	// 禁止多次重复操作
		redronEntAddressUserList();//渲染单位管理员列表
		$("#entaddress_unitAddress_dlg").dialog({
			model: true,
			draggable: false,
			buttons: [{
				text: 添加, cls: "blue", handler: function () {
					openEntAddressManager();//添加单位管理员
					getEntAddressUserInfo(addressParams);//查询单位管理员信息
					isContinueFour = true;
				}
			}, {
				text: 关闭, handler: function () {
					$("#entaddress_unitAddress_dlg").dialog("close");
					isContinueFour = true;
				}
			}],
			onClose: function () {
				//enableAll("entaddress_unitAddress_dlg-dlg");//防止二次提交
				isContinueFour = true;	// 禁止多次重复操作
				return true;
			}
		});
	});
	//含下级部门选择事件
	$("#isCheck").bind("change", function () {
		changeContainSubDept(this);
	});
	// 当标题列表滚动条发生变化时
	$('#contactsContentDiv').scroll(function () {
		if (($(this).height() + $(this)[0].scrollTop + 2 >= $(this)[0].scrollHeight) && paggingParam['curCounts'] < paggingParam['counts'] && _loaded) {
			_loaded = false;
			findEntAddressList();
		}
	});
	$('#contactsContentDiv').on("mousewheel" ,function () {
		if (($(this).height() + $(this)[0].scrollTop + 2 >= $(this)[0].scrollHeight) && paggingParam['curCounts'] < paggingParam['counts'] && _loaded) {
			_loaded = false;
			findEntAddressList();
		}
	});
	var scrollFunc = function (e) {
		if ($('#contactsContentDiv')[0].scrollHeight == $('#contactsContentDiv')[0].clientHeight && paggingParam['curCounts'] < paggingParam['counts'] && _loaded) {
			_loaded = false;
			var direct = 0;
			e = e || window.event;
			var t1 = document.getElementById("wheelDelta");
			var t2 = document.getElementById("detail");
			var op = 1;
			if (e.wheelDelta) {//IE/Opera/Chrome
				op = e.wheelDelta;
			} else if (e.detail) {//Firefox
				op = e.detail;
			}
			if (op < 0) findEntAddressList();
		}
	}
	/*注册事件*/
	if (document.addEventListener) {
		document.addEventListener('DOMMouseScroll', scrollFunc, false);
	}//W3C
	window.onmousewheel = document.onmousewheel = scrollFunc;//IE/Opera/Chrome/Safari
	//绑定导出事件
	$("#entExpBtn").bind("click", function () {
		expBtnOnClick();
	});
	//绑定打印事件
	$("#entPrintBtn").bind("click", function () {
		printBtnOnClick();
	});
	$('#updateBtn').unbind('click').bind('click', function (e) {
		var userId = $('#userId').val(); // 用户ID
		var mobile = $('#mobile').val(); // 手机号码
		var email = $('#email').val();  // 邮箱
		var officeTel = $('#officeTel').val();  // 办公电话
		var officeFax = $('#officeFax').val();  // 办公传真
		if (requiredMobile && $.trim(mobile) == '') {
			$.simpleAlert(手机号码不允许为空, 'info');
			return false;
		}
		if ($.trim(mobile) != '' && validate_mobile(mobile)) {  // 验证手机号码
			$.simpleAlert(手机格式不正确, 'info');
			return false;
		}
		if (requiredEmail && $.trim(email) == '') {
			$.simpleAlert(邮箱不允许为空, 'info');
			return false;
		}
		if ($.trim(email) != "" && validate_email(email)) { // 验证外网邮件
			$.simpleAlert(邮箱格式不正确, 'info');
			return false;
		}
		if (email.length > 36) {
			$.simpleAlert(邮箱超长最大长度为36, 'info');
			return false;
		}
		if (requiredOfficeTel && $.trim(officeTel) == '') {
			$.simpleAlert(办公电话不允许为空, 'info');
			return false;
		}
		if ($.trim(officeTel) != '' && validate_telephone(officeTel)) { // 验证办公电话
			$.simpleAlert(电话格式不正确, 'info');
			return false;
		}
		if ($.trim(officeFax) != '' && validate_fax(officeFax)) {   // 验证办公传真
			$.simpleAlert(传真格式不正确, 'info');
			return false;
		}
		$.post('./jd?sid=' + sessionId + '&cmd=com.actionsoft.apps.entaddress_update',
			{userId: userId, mobile: mobile, email: email, officeTel: officeTel, officeFax: officeFax},
			function (responseObject) {
				if (responseObject['result'] == 'ok') {
					$.simpleAlert(个人信息修改成功, responseObject['result'], 200, {
						callback: function () {
							$('#unitAddressMessage-dlg').hide();
							reloadEntAddressList();//查询数据
						}
					});
					$("#unitAddressMessage-dlg").dialog('close');
				} else {
					$.simpleAlert(responseObject['msg'], responseObject['result']);
				}
			}, 'json');
	});
	// 关闭查看窗口
	$('#viewCloseBtn').bind('click', function (e) {
		$('#unitAddressMessage-dlg').hide();
	});
	resizeDiv();//自适应DIV高度
	// 当改变窗口大小时自适应DIV高度
	$(window).off("resize.main").on("resize.main", function () {
		resizeDiv();
	});
	// 实时查询
	$("#searchValue").buttonedit({
		onLiveSearch: function (e) {
			addressParams['searchValue'] = $("#searchValue").val();
			reloadEntAddressList();//遍历
			//$('#searchValue').attr("disabled",true);
		}
	});
	$(".awsui-buttonedit-search").css("display", "none");
	$('#searchValue').focus();//获取焦点事件
});
var departmentTree;
var __firstLoad = defaultShowOpt == "1" ? true : false;

//初始化树
function initTree() {
	//获取根节点数据
	var rootData = getChildrenTreeNodeById();
	var setting = {
		dblClickToExpand: true,
		autoHeight: true,
		showLine: true,
		dataModel: {
			data: rootData
		},
		showIcon: false,
		event: {
			beforeExpand: function (node) {
				mouseUp(node, departmentTree);
			},
			onClick: function (treeNode) {//节点点击事件
				if (treeNode.id) {
					if (treeNode.type == 'Company') {//点击的节点是公司
						addressParams['companyId'] = treeNode.id;
						addressParams['departmentId'] = "";
						$("#companyId").val(treeNode.id);
						$("#departmentId").val("");
					} else {//点击的节点是部门
						addressParams['companyId'] = "";
						addressParams['departmentId'] = treeNode.id;
						$("#companyId").val("");
						$("#departmentId").val(treeNode.id);
					}
					var containSubDept = $("#containSubDept").val();
					addressParams['containSubDept'] = containSubDept;
					addressParams['pyIndex'] = '';
					reloadEntAddressList();	//查询数据
					$('#ABC_CARD').children('.select').removeClass('select');//去除上次选择样式
					$('#ABC_CARD').children().first().addClass('select');	// 默认选中第一个
				}
			}
			,
			afterLoad: function (tree) {
				if (__firstLoad) {
					tree.selectNode($('#departmentId').val());
				} else {
					tree.selectNode(companyId);
				}
			}
		}
	};
	departmentTree = awsui.tree.init($("#org_tree"), setting);
}

function initAllTree() {
	var params = {
		cmd: "com.actionsoft.apps.entaddress_loadtreedata",
		sid: sessionId
	}
	var p = {
		type: "POST",
		url: "./jd",
		data: params,
		dataType: "json",
		alert: false,
		success: function (r) {
			window.treeData = r;
			initTree()
			setTimeout(function () {
				initUnitTree();//初始化设置单位管理员结构树
			}, 3000);
		}
	}
	awsui.ajax.request(p);
}

function getChildrenTreeNodeById(id, datas) {
	//id为空则找跟节点
	var childrenDatas = datas ? datas : [];
	for (var i = 0, size_i = window.treeData.length; i < size_i; i++) {
		var treeDatum = window.treeData[i];
		if (highLevelHide || treeDatum.pid == id) {
			childrenDatas.push(treeDatum);
			if (treeDatum.open == true) {//如果存在默认展开的
				getChildrenTreeNodeById(treeDatum.id, childrenDatas)
			}
		}
	}
	return childrenDatas;
}

// 加载子节点数据
function mouseUp(treeNode, treeObj) {
	if (!treeObj.existsChildren(treeNode.id)) {
		var id = treeNode.id;
		var childNode = getChildrenTreeNodeById(id);
		treeObj.buildTree(childNode);
	}
}

// 重新加载数据
var reloadEntAddressList = function () {
	paggingParam['curCounts'] = 0;
	paggingParam['counts'] = 0;
	$("#contactsContentDiv").empty();
	findEntAddressList();
};

//查询单位联系人列表信息
function findEntAddressList() {
	addressParams['start'] = paggingParam['curCounts'];
	addressParams['limit'] = paggingParam['limit'];
	$.simpleAlert(正在加载, "loading", 30000, {model: true});
	$.post('./jd?sid=' + sessionId + '&cmd=com.actionsoft.apps.entaddress_loaddata', addressParams, function (data) {
		$.simpleAlert('close');
		//$('#searchValue').attr("disabled",false);
		//$('#searchValue').focus();//获取焦点事件
		if (data['result'] == 'ok') {
			var userModelList = data['data']['userModelList'];
			//渲染单位联系人列表
			// 序号
			var _no = addressParams['start'];
			var _table = $('<table class="ea-contacts-list table-striped-col" id="entaddress_tbl"></table>');
			var len = userModelList.length;
			if (len > 0) {
				$("#contactsContentDiv").fadeIn("slow");
			}
			for (var i = 0; i < len; i++) {
				var model = userModelList[i];
				var _tr = $('<tr id="' + model['uniqueId'] + '" userMapId="' + (model['userMapId'] == undefined ? "" : model['userMapId']) + '"></tr>');
				var _tr_td_xh = $('<td style="width:35px; text-align:center;">' + (++_no) + '</td>');
				var _tr_td_name = $('<td style="width:115px; text-align:left;"></td>');
				var _tr_td_work_status = $('<span class="ea-work-status" title="' + 离线 + '"></span>');
				var userid = model['UID'];
				if( model['UID']==undefined){
					userid = model['uID'];
				}
				var _tr_td_username = $('<span class="ea-contacts-list-username awsui-user-profile" userid="' + userid + '">' + model['userName'] + '</span>');
				if (model['workStatus']) {
					_tr_td_work_status.addClass('working').attr('title', 在线);
				}
				_tr_td_username.click(function (e) {
					loadEntAddressInfo($(this).parent(), e);
				});
				var _tr_td_dept = $('<td style="width:140px; text-align:left;" title="' + model['departmentFullName'] + '">' + model['departmentName'] + '</td>');
				var _tr_td_email = $('');
				if (ifShowMail == 'true') {
					_tr_td_email = $('<td style="width:140px; text-align:left;">' + model['email'] + '</td>');
				}
				var _tr_td_tel = $('<td style="width:100px; text-align:left;">' + model['officeTel'] + '</td>');
				var _tr_td_phone = $('<td style="width:100px; text-align: center;">' + model['mobile'] + '</td>');
				var _tr_td_editable = $('<span class="ea-work-editable" title="' + 编辑 + '"></span>');
				if (model['editable']) {
					_tr_td_editable.click(function (e) {
						loadEntAddressInfo($(this).parent(), e);
					});
				} else {
					_tr_td_editable.removeAttr('title').addClass('none');
				}
				_tr_td_name.append(_tr_td_editable).append(_tr_td_work_status).append(_tr_td_username);
				_tr.append(_tr_td_xh).append(_tr_td_name).append(_tr_td_dept).append(_tr_td_email).append(_tr_td_tel).append(_tr_td_phone);
				_table.append(_tr);
				if (positionNameDisplay) {
					var _tr_td_position = $('<td style="width:12%; text-align:left;">' + model['positionName'] + '</td>');
					_tr_td_dept.after(_tr_td_position);
				}
				if (officeFaxDisplay) {
					var _tr_td_office_fax = $('<td style="width:12%; text-align:left;">' + model['officeFax'] + '</td>');
					_tr_td_tel.after(_tr_td_office_fax);
				}
			}
			$("#contactsContentDiv").append(_table).show();
			// 设置分页信息
			paggingParam['counts'] = data['data']['counts'];
			paggingParam['curCounts'] = paggingParam['curCounts'] + len;
			_loaded = true;
			//渲染表格颜色
			var oddCol;
			var evenCol;
			for (var key in tableStripedCol) {
				if (key == 'odd') {
					oddCol = tableStripedCol.odd;
				} else if (key == 'even') {
					evenCol = tableStripedCol.even;
				}
			}
			$('.table-striped-col>tbody>tr:nth-child(odd)>td, .table-striped-col>tbody>tr:nth-child(odd)>th').css('background-color', oddCol);
			$('.table-striped-col>tbody>tr:nth-child(even)>td, .table-striped-col>tbody>tr:nth-child(even)>th').css('background-color', evenCol);
		} else {
			$.simpleAlert(data['msg'], data['result'], {model: true});
		}
	}, 'json');
}

// 自适应DIV高度
var resizeDiv = function () {
	// 编辑面板
	$('#simple-left,#simple-layout-separater,#simple-right').stop().animate({
		height: '100%'
	}, 100);
	var width = $(window).width();
	if (width > 1024) {
		$('.ea-letter-card').removeClass('smaller');
	} else
		$('.ea-letter-card').addClass('smaller');
};

function showABCTab(obj) {
	$('#ABC_CARD').children('.select').removeClass('select');
	$(obj).addClass('select');
}

// 列表点击行事件
function loadEntAddressInfo(obj, e) {
	// 设置行样式
	var _table = $(obj).parent().parent();
	var _tr = $(obj).parent();
	var id = _tr.attr('id');
	var userMapId = _tr.attr('userMapId');
	_table.find('tr.current').removeClass('current');
	$(obj).addClass('current');
	getEntAddressById(id, userMapId, e);	// 加载联系人详细信息
}

// 单位通讯录详细信息
function getEntAddressById(id, userMapId, e) {
	$.post('./jd?sid=' + sessionId + '&cmd=com.actionsoft.apps.entaddress_get', {"id": id, "userMapId": userMapId}, function (data) {
		if (data['result'] == 'ok') {
			var editable = data['data']['editable'];
			var model = data['data']['userModel'];
			if (data['data']['departmentName'] != null && data['data']['departmentName'] != '') {
				$("#userName").val(model['data']['userName'] + '<' + 兼 + '>');
				$("#company").val(data['data']['companyName']);
				$("#departmentName").val(data['data']['departmentName']);
			} else {
				$("#userName").val(model['data']['userName']);
				$("#company").val(model['data']['companyName']);
				$("#departmentName").val(model['data']['departmentName']);
			}
			$("#userId").val(model['data']['userId']);
			$("#positionName").val(model['data']['positionName']);
			$("#mobile").val(model['data']['mobile']);
			$("#email").val(model['data']['email']);
			$("#officeTel").val(model['data']['officeTel']);
			$("#officeFax").val(model['data']['officeFax']);
			var src = data['data']['userPhoto'];//清除图片缓存
			//src = src + "&v=" + new Date().getTime();//清除图片缓存
			$("#userPicture").attr("src", src);//渲染头像
			// 可以编辑
			if (editable) {
				// 需要用户必须完善的信息
				if (requiredEmail) {
					$('#saveAddressForm').find('#email').parent().addClass('required');
				}
				if (requiredOfficeTel) {
					$('#saveAddressForm').find('#officeTel').parent().addClass('required');
				}
				if (requiredMobile) {
					$('#saveAddressForm').find('#mobile').parent().addClass('required');
				}
				$('#eaEditTable').find('input').each(function (i) {
					$(this).removeAttr('readonly');
					$(this).css(
						'background', '#FFFFFF'
					);
				});
				$('.pic').css('cursor', 'pointer');
				//绑定上传头像
				$("#upfile").unbind("click").bind("click", function () {
					//$('#unitAddressMessage-dlg').hide();
					addressParams['user_uid'] = model['data']['userId'];//账户信息
					openUploadLogoDialog(model['data']['userId'], model['data']['id'], data['data']['userPhotoTmp']);//打开上传头像对话框
					e.stopPropagation();	// 阻止事件冒泡
				});
			} else {	// 不可编辑
				// 需要用户必须完善的信息
				if (requiredEmail) {
					$('#saveAddressForm').find('#email').parent().removeClass('required');
				}
				if (requiredOfficeTel) {
					$('#saveAddressForm').find('#officeTel').parent().removeClass('required');
				}
				if (requiredMobile) {
					$('#saveAddressForm').find('#mobile').parent().removeClass('required');
				}
				$('#eaEditTable').find('input').each(function (i) {
					$(this).attr('readonly', 'readonly');
					$("#upfile").unbind("click");//关闭上传头像事件
					$(this).css(
						'background', '#F3F3F3'
					);
				});
				$('.pic').css('cursor', '');
			}
			// 编辑
			if (editable) {
				$('#updateBtn').show();
			} else { // 查看
				$('#updateBtn').hide();
			}
			// 查看联系人详细信息
			//	$("#unitAddressMessage-dlg").dialog(setting);
			// 显示详细信息窗口
			$('#viewUserName').text(model['data']['userName']);
			$("#unitAddressMessage-dlg").fadeIn();
			// 设置窗口显示位置
			var win_width = $(window).width();
			var win_height = $(window).height();
			var dlg_width = $('#unitAddressMessage-dlg').width();
			var dlg_height = $('#unitAddressMessage-dlg').height();
			var x = e.clientX + 5;
			var y = e.clientY + 5;
			//        alert("win_width: " + win_width + ', win_height: ' + win_height + ', x: ' + x + ', y: ' + y + ', dlg_width: ' + dlg_width + ', dlg_height: ' + dlg_height);
			$("#unitAddressMessage-dlg").css({'top': 'auto', 'bottom': 'auto', 'left': 'auto', 'right': 'auto'});
			//       alert($("#unitAddressMessage-dlg").css('top'));
			// 在右侧，往左移动
			if (win_width - x < dlg_width + 10) {
				$("#unitAddressMessage-dlg").css('right', 10);
			} else {
				$("#unitAddressMessage-dlg").css('left', x);
			}
			// 在下面，往上移
			if (win_height - y < dlg_height + 10) {
				$("#unitAddressMessage-dlg").css('bottom', 10);
			} else {
				$("#unitAddressMessage-dlg").css('top', y);
			}
			$(document).off("click.close").on("click.close", function (e) {
				$("#unitAddressMessage-dlg").hide();
			});
			$(".awsui-dialog").off('click').on('click', function (e) {
				e.stopPropagation();    // 阻止事件冒泡
			});
			// 重新渲染访问历史
			var historyRecords = data['data']['historyRecords'];
			renderHistoryRecords(historyRecords);
		} else {
			$.simpleAlert(data['msg'], data['result'], {model: true});
		}
	}, 'json');
}

// 渲染访问历史
var renderHistoryRecords = function (historyRecords) {
	if (historyRecords == undefined) return false;
	var historyRecordsContainer = $('#historyRecordsContainer');
	historyRecordsContainer.empty();
	var len = historyRecords.length;
	for (var i = len - 1; i >= 0; i--) {
		var record = historyRecords[i];
		var src = record['userPhoto'];
		//src = src + "&v=" + new Date().getTime();//清除图片缓存
		var _img = $('<img class="entaddress_user_photo awsui-user-profile" userid="' + record['UID'] + '" user_id="' + record['id'] + '"  src="' + src + '" />');
		_img.click(function (e) {
			getEntAddressById($(this).attr('user_id'), '', e);
			$('#awsui_quicktip').remove();
		});
		historyRecordsContainer.append(_img);
	}
};

//打印界面
function printBtnOnClick() {
	var sFeatures = "scrollbars=yes,fullscreen=yes,status=yes,resizable=yes";
	window.open('./w?sid=' + sessionId + '&cmd=com.actionsoft.apps.entaddress_print&' + jQuery.param(addressParams), '_black', sFeatures);
}

//导出文件
function expBtnOnClick() {
	$.post('./jd?sid=' + sessionId + '&cmd=com.actionsoft.apps.entaddress_exp', addressParams, function (data) {
		if (data['result'] == 'ok') {
			var url = data['data']['url'];
			$('#fileName').val(data['data']['fileName']);
			window.location.href = url; // 打开下载链接
		} else {
			$.simpleAlert(data['msg'], data['result'], {model: true});
		}
	}, 'json');
}

// ABC选项卡
function showABCTab(obj, abcKey) {
	//改变样式
	$('#ABC_CARD').children('.select').removeClass('select');//去除上次选择样式
	$(obj).addClass('select');//默认选中样式
	//渲染数据
	var companyId = $("#companyId").val();
	var departmentId = $("#departmentId").val();
	var containSubDept = $("#containSubDept").val();
	if (abcKey && abcKey == '*') {
		addressParams['companyId'] = companyId;
		addressParams['departmentId'] = departmentId;
		addressParams['pyIndex'] = '';
		addressParams['containSubDept'] = containSubDept;
	} else {
		addressParams['companyId'] = companyId;
		addressParams['departmentId'] = departmentId;
		addressParams['pyIndex'] = abcKey;
		addressParams['containSubDept'] = containSubDept;
	}
	reloadEntAddressList(); //查询数据	
}

//判断是否包含下级部门
function changeContainSubDept() {
	if ($("#isCheck").prop('checked')) {
		$("#containSubDept").val("1");
	} else {
		$("#containSubDept").val("0");
	}
	addressParams['containSubDept'] = $("#containSubDept").val();
	reloadEntAddressList();
}

//初始化数据
function initData() {
	if (positionNameDisplay) {
		var _th_dept = $('.ea-contacts-list-header').find('th[fieldName="dept"]');
		_th_dept.after('<th class="reportTitle" style="width:12%; text-align: left;">' + positionName + '</th>');
	}
	if (officeFaxDisplay) {
		var _th_phone = $('.ea-contacts-list-header').find('th[fieldName="phone"]');
		_th_phone.after('<th class="reportTitle" style="width:12%; text-align: left;">' + officeFaxName + '</th>');
	}
	if (defaultShowOpt == "1") {
		addressParams['companyId'] = "";
		addressParams['departmentId'] = $("#departmentId").val();
	} else {
		addressParams['companyId'] = companyId;
		addressParams['departmentId'] = "";
	}
	addressParams['containSubDept'] = $("#containSubDept").val();
	reloadEntAddressList();	//查询数据
}

//添加单位管理员
function saveEntAddressManager() {
	if (!addressParams['rangeId'] && !addressParams['rangeType']) {
		$.simpleAlert(单位或部门不允许为空, 'info', 2000);
		return false;
	}
	var principal = $("#entAddress-principal").userinput('value');
	addressParams['principal'] = principal;
	$.post('./jd?sid=' + sessionId + '&cmd=com.actionsoft.apps.entaddress_save_entaddressmanager', addressParams, function (data) {
		if (data['result'] == 'ok') {
			$.simpleAlert(设置成功, 'ok', 1000);
			redronEntAddressUserList();//查询单位管理员列表
		} else {
			$.simpleAlert(data['msg'], data['result'], {model: true});
		}
	}, 'json');
}

var isContinueThere = true;

// 打开添加单位管理员对话框
function openEntAddressManager() {
	if (!isContinueThere) return;
	isContinueThere = false;	// 禁止多次重复操作
	var unit_tree_all = $(".unit_tree_all");
	unit_tree_all.empty();
	var unit_tree_all_span = $('<input id="ckAllEntAddress" name="ckAllEntAddress" class="is_check"  type="checkbox"/><span style="vertical-align: middle; ">' + 全部单位 + '</span>');
	unit_tree_all_span.appendTo(unit_tree_all);
	// 是否全部单位
	unit_tree_all_span.bind("change", function () {
		if ($("#ckAllEntAddress").get(0).checked) {
			addressParams['rangeId'] = "1";
			addressParams['rangeType'] = "*";
			$('#org_unit_tree').hide();
			getEntAddressUserInfo(addressParams);//渲染单位管理员列表
			departmentTree.cancelSelectNode();	// 取消树的选择节点
		} else {
			addressParams['rangeId'] = "";
			addressParams['rangeType'] = "";
			$('#org_unit_tree').fadeIn();
			renderUnitList([], '');//渲染单位管理员列表
		}
	});
	//$("#ckAllEntAddress").check("option", "checked", false);//关闭全部联系人CheckBox
	if ($('#ckAllEntAddress').get(0) != undefined) {
		$('#ckAllEntAddress').get(0).checked = false;
	}
	$('#org_unit_tree').fadeIn();
	renderUnitList([], '');//渲染单位管理员列表
	$("#entaddress_unitAddress_dlg").hide();//隐藏父窗口
	$("#add_entaddress_unitAddress_dlg").dialog({
		model: true,
		draggable: false,
		buttons: [{
			text: 关闭, handler: function () {
				$("#entaddress_unitAddress_dlg").show();//显示父窗口
				$("#add_entaddress_unitAddress_dlg").dialog("close");
				redronEntAddressUserList();//查询单位管理员列表
				isContinueThere = true;
			}
		}],
		onClose: function () {
			isContinueThere = true;
			$("#entaddress_unitAddress_dlg").show();//显示父窗口
			return true;
		}
	});
	$('#entAddress-principal').focus();//获取焦点事件
}

//单位管理员列表
function renderUnitList(data, entAddressManager) {
	var principalParent = $('#entAddress-principalDiv').parent();
	$('#entAddress-principalDiv').remove();
	$("#entAddress-principal_menu").remove();
	var principalDiv = $('<div id="entAddress-principalDiv" class="awsui-superinput" style="width: 98%; margin-left: 0px; display: inline-block; margin-top: 0;position:relative;"><input type="text" id="entAddress-principal" placeholder="' + 输入用户名或姓名查询 + '" /></div>');
	principalParent.append(principalDiv);
	var isInited = (entAddressManager == '');	// 是否已初始化完成
	$("#entAddress-principal").userinput({
		superbox: $("#entAddress-principalDiv"),
		target: $("#entAddress-principalDiv"),
		initData: data,
		listHeight: 120,
		multiple: true,
		source: "./w?sid=" + sessionId + "&cmd=CLIENT_LIEVE_SEARCH_ALL_USER",
		appendTo: $(".unit_tree_right"),
		add: function (e, data) {
			if (isInited) {
				saveEntAddressManager();	//添加单位管理员
			} else if ($("#entAddress-principal").userinput('value') == entAddressManager) {
				isInited = true;
			}
		},
		callback: function () {
			//位置偏移
//			$("#entAddress-principal_menu").css({
//		        'margin-left' : '0',
//		        'margin-top' : '0px',
//		        'width':'245px'
//		    });
		},
		del: function (e, data) {
			saveEntAddressManager();	// 保存单位管理员
		}
	});
	//位置偏移
//	$("#entAddress-principal_menu").css({
//        'margin-left' : '270px',
//        'margin-top' : '-30px',
//        'width':'245px'
//    });
}

var unitTree;
//初始化单位树
function initUnitTree() {
	var rootData = getChildrenTreeNodeById();
	var setting = {
		dblClickToExpand: true,
		autoHeight: true,
		showLine: true,
		dataModel: {
			data: rootData
		},
		showIcon: false,
		event: {
			beforeExpand: function (node) {
				mouseUp(node, unitTree);
			},
			onClick: function (treeNode) {//节点点击事件
				if (treeNode.id) {
					if (treeNode.type == 'Company') {//点击的节点是公司
						$("#comId").val(treeNode.id);
						addressParams['rangeId'] = treeNode.id;
						addressParams['rangeType'] = "company";
					} else {//点击的节点是部门
						$("#deptId").val(treeNode.id);
						addressParams['rangeId'] = treeNode.id;
						addressParams['rangeType'] = "dept";
					}
					//关闭全部联系人CheckBox
					//$("#ckAllEntAddress").attr("checked",'false');
					//$("#ckAllEntAddress").check("option", "checked", false);
					if ($('#ckAllEntAddress').get(0) != undefined) {
						$('#ckAllEntAddress').get(0).checked = false;
					}
					//查询单位管理员信息
					getEntAddressUserInfo(addressParams);
				}
			},
			afterLoad: function (tree) {
				if (__firstLoad || highLevelHide) {
					tree.selectNode($('#departmentId').val());
					$("#deptId").val(tree.getSelectedNode().id);
					addressParams['rangeType'] = "dept";
				} else {
					tree.selectNode(companyId);
					$("#comId").val(tree.getSelectedNode().id);
					addressParams['rangeType'] = "company";
				}
				addressParams['rangeId'] = tree.getSelectedNode().id;
			}
		}
	};
	unitTree = awsui.tree.init($("#org_unit_tree"), setting);
}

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
	var reg = /^\d{11}$/;
	return !reg.test(value);
};
// 校验--办公传真
var validate_fax = function (value) {
	return validate_telephone(value);
};

//根据ID查询单位管理员信息
function getEntAddressUserInfo(addressParams) {
	$.post('./jd?sid=' + sessionId + '&cmd=com.actionsoft.apps.entaddress_get_entaddressmanager', addressParams, function (data) {
		if (data['result'] == 'ok') {
			var depts = data['data']['authority'];
			if (depts.length > 0) {
				for (var i = 0; i < depts.length; i++) {
					var dept = depts[i];
					renderUnitList(dept['principalData'], dept['principal']);//渲染单位管理员列表
				}
			} else {
				renderUnitList([], '');//渲染单位管理员列表
			}
		}
	}, 'json');
}

//查询单位管理员列表
function redronEntAddressUserList() {
	$.post('./jd?sid=' + sessionId + '&cmd=com.actionsoft.apps.entaddress_get_entaddressmanager', null, function (data) {
		if (data['result'] == 'ok') {
			var _table = $("#entAddressManager_table");
			_table.empty();
			var depts = data['data']['authority'];
			if (depts.length > 0) {
				for (var i = 0; i < depts.length; i++) {
					var dept = depts[i];
					var _tr = $('<tr></tr>');
					var _td_orderno = $('<td style="width: 60px; text-align: center; ">' + (i + 1) + '</td>');
					var _td_range_name = $('<td style="width: 200px;"><div style="width: 180px; white-space: nowrap; text-overflow: ellipsis; overflow: hidden;" title="' + dept['rangeName'] + '">' + dept['rangeName'] + '</div></td>');
					var _td_user_names = $('<td style="width: 300px;"><div style="width: 290px; white-space: nowrap; text-overflow: ellipsis; overflow: hidden;" title="' + dept['userNames'] + '">' + dept['userNames'] + '</div></td>');
					var _td_operate = $('<td style="width: 80px; text-align: left; cursor: pointer; color: #007FFF; "><a onclick="delEntAddressUserList(\'' + dept['rangeId'] + '\');">' + 移除 + '</a></td>');
					_tr.append(_td_orderno).append(_td_range_name).append(_td_user_names).append(_td_operate);
					_table.append(_tr);
				}
			}
		}
	}, 'json');
}

//移除单位管理员
function delEntAddressUserList(rangeId) {
	$.post('./jd?sid=' + sessionId + '&cmd=com.actionsoft.apps.entaddress_del_entaddressmanager', {'rangeId': rangeId}, function (data) {
		if (data['result'] == 'ok') {
			$.simpleAlert(移除成功, 'ok', 2000);
			redronEntAddressUserList();//查询单位管理员列表
		}
	}, 'json');
}