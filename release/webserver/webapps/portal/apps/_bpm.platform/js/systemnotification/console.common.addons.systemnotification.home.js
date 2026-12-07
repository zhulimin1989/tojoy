$(document).ready(function() {
	//刷新
  $('#sysnotice_refresh').unbind('click').bind('click', function() {
		refreshGroup();
	});

	//新建通知列表
  $('#sysnotice_create').unbind('click').bind('click', function() {
    editGroup('', 新建通知列表);
	});

	//删除通知列表
  $('#sysnotice_delete').unbind('click').bind('click', function() {
		deleteGroup();
	});

	//搜索
  $('#sysnotice_searchText').buttonedit({
		onLiveSearch: function (e) {
			searchSystemNotificationOnKeyPress(e);
		}
	});

	//许可提醒
  var dataForlicense = $('#dataForlicense').text();
	initLicenseSelect(dataForlicense);

	//获取通知列表参数值
  var dataJson = $('#dataJson').text();
  if (typeof (dataJson) != 'undefined' && dataJson != '' && typeof (dataJson) == 'string') {
		dataJson = JSON.parse(dataJson);
	}

	//设置许可过期提醒通知列表
  var licenseOverdue = typeof (dataJson.licenseOverdueRemind) == 'undefined' ? '' : dataJson.licenseOverdueRemind;
  $('#sysnotice_select_license').val(licenseOverdue).trigger('change');

	//初始化列表
  var data = typeof (dataJson.systemNotifications) == 'undefined' ? '' : dataJson.systemNotifications;
	initGroupData(data);

	//全选
  $('#checkboxAll').on('ifClicked', function(event) {
    var $checkbox = $('#sysnotice_list_table').find('.awsui-checkbox');
		if(event.target.checked){
			$checkbox.iCheck('uncheck');
		}else{
			$checkbox.iCheck('check');
		}
	});

	//删除按钮是否显示
	showDeleteBtn();

	//初始化页面高度
	$(window).resize(function(){
		resizeH();
	});
	//$(window).trigger();
});
function searchSystemNotificationOnKeyPress(e) {
	var key;
	if (window.event) {
		key = e.keyCode;
	} else if (e.which) {
		key = e.which;
	}
	if (key == 37 || key == 38 || key == 39 || key == 40) {
		return false;
	}
  var searchValue = $('#sysnotice_searchText').val().toLowerCase();
	if (searchValue.length >= 1) {//
		var isSearched=false;
    $('#sysnotice_list_table tr').each(function(index, ele) {
      $(ele).removeClass('showSearch');
      var title = $(ele).find('.groupName').text().toLowerCase();
			if(title.indexOf(searchValue)>-1){
        $(ele).addClass('showSearch');
				isSearched=true;
			}
		});
		if (!isSearched) {
      $('#sysnotice_list_table').hide();
      $('#sysnotice_nocontent_table').show();
			awsuiMessagePage();
			//$(".awsui-message-page").height(300);
		}else{
      $('#sysnotice_list_table').show();
      $('#sysnotice_nocontent_table').hide();
      $('.showSearch').siblings().hide();
      $('.showSearch').show();
		}
	} else if (searchValue.length == 0 ) {
    $('#sysnotice_list_table tr').each(function(index, ele) {
      $(ele).removeClass('showSearch').show();
		});
    $('#sysnotice_list_table').show();
    $('#sysnotice_nocontent_table').hide();
	}
	//初始化页面高度
	$(window).resize(function(){
		resizeH();
	});
	//$(window).trigger();

}
function resizeH() {
	var winH = $(window).height();
  $('#sysnotice_body').height(winH - 18);
}
function showDeleteBtn() {
  $('.groupCheckbox').on('ifChanged', function() {
		var ids = getSelectedData();
    if (ids != '') {
      $('#sysnotice_delete').show();
		} else{
      $('#sysnotice_delete').hide();
		}
	});
}
function getSelectedData() {
  var ids = '';
  $('.groupCheckbox').each(function(index, ele) {
		if (ele.checked) {
      ids += ele.value + ',';
		}
	});
	return ids;
}
function refreshGroup() {
	awsui.ajax.request({
    type: 'POST',
    url: './jd',
		data : {
      sid: $('#sid').val(),
      cmd: 'CONSOLE_COMMON_ADDONS_SYSTEMNOTIFICATION_GETDATA'
		},
		ok : function(r) {
			//清空搜索
      $('#sysnotice_searchText').val('');
			//刷新列表
			var newData = r.data.data;
			initGroupData(newData);
			//刷新许可提醒data
			var newdataForlicense = r.data.dataForlicense;
			initLicenseSelect(newdataForlicense);

			//设置许可过期提醒通知列表
      var licenseOverdue = typeof (r.data.licenseOverdueRemind) == 'undefined' ? '' : r.data.licenseOverdueRemind;
      $('#sysnotice_select_license').val(licenseOverdue).trigger('change');
      $.simpleAlert(已刷新, 'info');
		},
		err:function(r){
      $.simpleAlert('err');
		}
	});
}
function editGroup(id,title){
  //parent.$('.awsui-sidebar').remove();//Bug #51653
    if(parent.$.openSidebar){
        parent.$.openSidebar({
            url: './w?sid=' + $('#sid').val() + '&cmd=CONSOLE_COMMON_ADDONS_SYSTEMNOTIFICATION_EDIT&id=' + id,
            title : title,
            closeText : 收起,
            width: '70%',
            isMode : true,
            duration: 'slow',
            iframeId: 'system_notification_frameId',
            topZone: 'show',
            color: '#fff',
            buttons: [{
                id: 'help',
                text: '<i class=\'awsui-iconfont\' style=\'font-size: 18px;margin-right: -70px;line-height: 47px;\'>&#58921;</i>',
                display: true,
                click: function () {
                    window.open('https://docs.awspaas.com/help/index.html', '_blank');
                }
            }],
            complete : function() {}
        });
    }else {
        $.openSidebar({
            url: './w?sid=' + $('#sid').val() + '&cmd=CONSOLE_COMMON_ADDONS_SYSTEMNOTIFICATION_EDIT&id=' + id,
            title : title,
            closeText : 收起,
            width: '70%',
            isMode : true,
            duration: 'slow',
            iframeId: 'system_notification_frameId',
            topZone: 'show',
            color: '#fff',
            buttons: [{
                id: 'help',
                text: '<i class=\'awsui-iconfont\' style=\'font-size: 18px;margin-right: -70px;line-height: 47px;\'>&#58921;</i>',
                display: true,
                click: function () {
                    window.open('https://docs.awspaas.com/help/index.html', '_blank');
                }
            }],
            complete : function() {}
        });
    }
}
function deleteGroup() {
	var ids = getSelectedData();
  if (ids == '') {
    return $.simpleAlert(请选择要删除的数据, 'info');
	}
	ids = ids.substr(0,ids.length-1);
	var options = {
		title : 删除,
    content: 确定要删除吗,
		onConfirm: function(){
			awsui.ajax.request({
        type: 'POST',
        url: './jd',
				data : {
          sid: $('#sid').val(),
          cmd: 'CONSOLE_COMMON_ADDONS_SYSTEMNOTIFICATION_DELETE',
					ids : ids
				},
				ok : function(r) {
					//刷新列表
					var newData = r.data.data;
					initGroupData(newData);
					//刷新许可提醒data
					var newdataForlicense = r.data.dataForlicense;
          $('#sysnotice_select_license').html('');
					initLicenseSelect(newdataForlicense);

					//设置许可过期提醒通知列表
          var licenseOverdue = typeof (r.data.licenseOverdueRemind) == 'undefined' ? '' : r.data.licenseOverdueRemind;
          $('#sysnotice_select_license').val(licenseOverdue).trigger('change');

					//删除成功后隐藏删除按钮
          $('#sysnotice_delete').hide();
          $.simpleAlert(删除成功, 'ok');
				},
				err:function(r){
          $.simpleAlert('err');
				}
			});
		},
		onClose : function(){}
	};
	$.confirm(options);

}
function initLicenseSelect(dataForlicense) {
  if (typeof (dataForlicense) != 'undefined' && typeof (dataForlicense) == 'string') {
		dataForlicense = JSON.parse(dataForlicense);
	}
	var opt = {
		width : 300,
		data : dataForlicense,
		allowClear:true,
		placeholder: 请选择一个通知列表
	};
  $('#sysnotice_select_license').select2(opt);
  $('#sysnotice_select_license').trigger('change');
	selectedEvent();
	unselectedEvent();
}

/**
 * 许可证过期提醒选中事件
 */
function selectedEvent() {
  $('#sysnotice_select_license').on('select2:select', function(evt) {
		var groupId = evt.params.data.id;
		var text = evt.params.data.text;
		//console.log(groupId+";"+text);
		//自动保存到manifest
    saveLicenseOverdueRemind(groupId, text);
	});
}
function unselectedEvent() {
  $('#sysnotice_select_license').on('select2:unselect', function(evt) {
    var groupId = '';
		var text = evt.params.data.text;
		//console.log(groupId+";"+text);
		//自动保存到manifest
    saveLicenseOverdueRemind(groupId, text);
	});
}
/**
 * 保存许可证过期提醒的通知列表
 * @param groupId
 */
function saveLicenseOverdueRemind(groupId,name) {
	awsui.ajax.request({
    type: 'POST',
    url: './jd',
		data : {
      sid: $('#sid').val(),
      cmd: 'CONSOLE_COMMON_ADDONS_SYSTEMNOTIFICATION_SAVE_OVERDUE',
			id : groupId
		},
		ok : function(r) {
      if (groupId == '') {
        $.simpleAlert(取消向 + '[' + name + ']' + 通知列表发送许可证过期系统通知提醒, 'ok', 2000);
			} else{
        $.simpleAlert(许可证过期将会向 + '[' + name + ']' + 通知列表人员发送系统通知提醒, 'ok', 2000);
			}
		},
		err:function(r){
      $.simpleAlert('err');
		}
	});
}
function initGroupData(data) {
  if (typeof (data) != 'undefined' && data != '' && typeof (data) == 'string') {
		data = JSON.parse(data);
	}
  var table = $('#sysnotice_list_table');
  table.find('tbody').empty();
	var len = data.length;
	if (len>0) {
		table.show();
    $('#sysnotice_nocontent_table').hide();
		for(var i=0;i<len;i++){
			var model = data[i];
			var id = model.id;
			var groupName = model.groupName;
			groupName = groupName.replace(/</g, "&lt;").replace(/>/g, "&gt;");
			var createTime = model.createTime;
			var sms = model.sms;
			var mail = model.mail;
			var wechat = model.wechat;
			var ding = model.ding;
			var feishu = model.feishu;
			//var webhook = model.webhook;
			var showSms = '';
			var showMail = '';
			var showWechat = '';
			var showDing = '';
			var showFeishu = '';

			var smsData;
			var mailData;
			var wechatData;
			var dingData;
			var feishuData;
      		if (typeof sms == 'string') {
				smsData = JSON.parse(sms).data;
			}else {
				smsData = sms.data;
			}
			if (smsData.length>0){
				for (var s=0;s<smsData.length;s++){
					var sData = smsData[s];
					if (sData.remark == '') {
						 showSms += sData.account + '</br>';
					}else {
						showSms += sData.account + '(' + sData.remark + ')' + '</br>';
					}
				}
			}
      		if (typeof mail == 'string') {
				mailData = JSON.parse(mail).data;
			}else{
				mailData = mail.data;
			}
			if (mailData.length>0){
				for (var m=0;m<mailData.length;m++){
					var mData = mailData[m];
					  if (mData.remark == '') {
							showMail += mData.account + '</br>';
					}else {
						showMail += mData.account + '(' + mData.remark + ')' + '</br>';
					}
				}
			}
      		if (typeof wechat == 'string') {
				wechatData = JSON.parse(wechat).data;
			}else{
				wechatData = wechat.data;
			}
			if (wechatData.length>0){
				for (var m=0;m<wechatData.length;m++){
					var mData = wechatData[m];
					if (mData.remark == '') {
						 showWechat += mData.account + '</br>';
					}else{
						showWechat += mData.account + '(' + mData.remark + ')' + '</br>';
					}
				}
			}
      		if (typeof ding == 'string') {
				dingData = JSON.parse(ding).data;
			}else{
				dingData = ding.data;
			}
			if (dingData.length>0){
				for (var m=0;m<dingData.length;m++){
					var mData = dingData[m];
					  if (mData.remark == '') {
						showDing += mData.account + '</br>';
					  }else {
						showDing += mData.account + '(' + mData.remark + ')' + '</br>';
					  }
				}
			}
			//飞书
			if (typeof(feishu)!="undefined"&&typeof feishu == 'string') {
				feishuData = JSON.parse(feishu).data;
			}else{
				if(typeof(feishu)!="undefined"){
					feishuData = feishu.data;
				}
			}
			if (typeof(feishuData)!="undefined"&&feishuData.length>0){
				for (var f=0;f<feishuData.length;f++){
					var fData = feishuData[f];
					if (fData.remark == '') {
						showFeishu += fData.account + '</br>';
					}else {
						showFeishu += fData.account + '(' + fData.remark + ')' + '</br>';
					}
				}
			}
			var tr_ = $('<tr groupid="'+id+'"></tr>');
			var td_0 = $('<td></td>')	;
			var checkbox_ = $('<input class="awsui-checkbox groupCheckbox" value="'+id+'" type="checkbox"/>')	;
			var td_name = $('<td class="groupName">'+groupName+'</td>')	;
			var td_sms = $('<td>'+showSms+'</td>');
			var td_mail=$('<td>'+showMail+'</td>');
			var td_weixin = $('<td>'+showWechat+'</td>');
			var td_ding = $('<td>'+showDing+'</td>');
			var td_fei = $('<td>'+showFeishu+'</td>');
			//var td_webhook = $('<td>'+webhook+'</td>');
			var td_createtime = $('<td>'+createTime+'</td>');
			tr_.append(td_0.append(checkbox_)).append(td_name).append(td_sms).append(td_mail).append(td_weixin).append(td_ding).append(td_fei).append(td_createtime);
      		table.find('tbody').append(tr_);
			checkbox_.check();
		}
		showDeleteBtn();
	}else{
		table.hide();
    $('#sysnotice_nocontent_table').show();
		awsuiMessagePage();
	}
	clickGroupNameEvent();
}
//编辑通知列表
function clickGroupNameEvent() {
  $('.groupName').click(function() {
		var target = $(this);
    var groupid = target.parent().attr('groupid');
		var title = target.text();
		editGroup(groupid,title);
	});
}
