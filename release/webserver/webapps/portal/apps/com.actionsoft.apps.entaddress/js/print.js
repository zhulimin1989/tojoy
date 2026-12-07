//初始化方法
$(document).ready(function() {
	if (positionNameDisplay) {
		var _th_dept = $('#print_Context').find('th[fieldName="dept"]');
		_th_dept.after('<th class="reportTitle" style="width:12%;">' + positionName + '</th>');
	}
	if (officeFaxDisplay) {
		var _th_phone = $('#print_Context').find('th[fieldName="phone"]');
		_th_phone.after('<th class="reportTitle" style="width:12%;">' + officeFaxName + '</th>');
	}
	var screenWidth = window.screen.width;
	var screenHeight = window.screen.height;
	window.width = screenWidth;
	//$.simpleAlert(window.width);
	loadEntAddressDataList();
});
//加载列表信息
function loadEntAddressDataList() {
	$.post(	'./jd?sid=' + sessionId+ '&cmd=com.actionsoft.apps.entaddress_loaddatauserlist', addressParams, function(data) {
				if (data['result'] == 'ok') {
					var _table = $('#print_Context');
					var userModelList = data['data']['userModelList'];
					var len = userModelList.length;
					for(var i=0; i<len; i++){
						var model = userModelList[i];
						var _tr = $('<tr id="'+model['id']+'"></tr>');
						var _tr_td_xh = $('<td style="width:40px; text-align:center;">' + (i+1) + '</td>');
						var _tr_td_name = $('<td style="width:80px; text-align:left;"></td>');
						var _tr_td_work_status = $('<span class="ea-work-status" title="' + 离线 + '"></span>');
						var _tr_td_username = $('<span class="ea-contacts-list-username">' + model['userName'] + '</span>');
						if(model['workStatus']){
							_tr_td_work_status.addClass('working').attr('title', 在线);
						}
						_tr_td_username.click(function(e) {
							loadEntAddressInfo($(this).parent());
						});
						_tr_td_work_status.click(function(e) {
							loadEntAddressInfo($(this).parent());
						});
						var _tr_td_dept = $('<td style="width:120px; text-align:left;">'+model['departmentFullName']+'</td>');
						var _tr_td_email = $('<td style="width:140px; text-align:left;">'+model['email']+'</td>');
						var _tr_td_tel = $('<td style="width:100px; text-align:left;">'+model['officeTel']+'</td>');
						var _tr_td_phone = $('<td style="width:100px; text-align: center;">'+model['mobile']+'</td>');
						
						_tr_td_name.append(_tr_td_work_status).append(_tr_td_username);
						_tr.append(_tr_td_xh).append(_tr_td_name).append(_tr_td_dept).append(_tr_td_email).append(_tr_td_tel).append(_tr_td_phone);
						_table.append(_tr);
						
						if (positionNameDisplay) {
							var _tr_td_position = $('<td style="width:12%; text-align:left;">'+model['positionName']+'</td>');
							_tr_td_dept.after(_tr_td_position);
						}
						if (officeFaxDisplay) {
							var _tr_td_office_fax = $('<td style="width:12%; text-align:left;">'+model['officeFax']+'</td>');
							_tr_td_tel.after(_tr_td_office_fax);
						}
					}
					window.setTimeout("window.close()",1);
					window.print();//打印预览
				} else {
					$.simpleAlert(data['msg'], data['result']);
				}
			}, 'json');
}
