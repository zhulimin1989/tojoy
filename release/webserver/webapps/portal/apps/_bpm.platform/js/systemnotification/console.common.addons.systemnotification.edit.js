$(document).ready(function() {
	var minH = $(window).height();
	$(".sysnotice_edit_container").css("min-height",minH-55);
	$(".sysnotice_edit_container").height(minH-46);
	initGroupData();
	
	//默认隐藏添加按钮
	$(".sysnotice_list_panel").hover(function (e) {
		$(this).find(".sysnotice_add").css("visibility","visible");
	},function (e) {
		$(this).find(".sysnotice_add").css("visibility","hidden");
	});
	
	//添加手机号码
	$("#sysnotice_add_sms").unbind("click").bind("click",function(){
		$("#sysnotice_add_type").text(手机号码);
		openAddItemDialog(添加手机号码,1);
		$("#sysnotice_item_account").attr("placeholder",请输入手机号码);
		$("#awsui-address-sysnotice_item_account_address").hide();
		$("#sysnotice_item_account_address").hide();
		$("#sysnotice_item_account").show();
	});
	//添加邮件地址
	$("#sysnotice_add_mail").unbind("click").bind("click",function(){
		$("#sysnotice_add_type").text(邮件地址);
		openAddItemDialog(添加邮件地址,2);
		$("#sysnotice_item_account").attr("placeholder",请输入邮件地址);
		$("#awsui-address-sysnotice_item_account_address").hide();
		$("#sysnotice_item_account_address").hide();
		$("#sysnotice_item_account").show();
	});
	//绑定微信账户
	$("#sysnotice_add_wechat").unbind("click").bind("click",function(){
		$("#sysnotice_add_type").text(微信账户);
		openAddItemDialog(绑定微信账户,3);
		$("#sysnotice_item_account_address").attr("placeholder",请输入微信账户);
		//初始化微信和钉钉地址簿
		initAddressEvent(3);
		$("#awsui-placeholder-sysnotice_item_account_address").text(请输入微信账户);
	});
	//绑定钉钉账户
	$("#sysnotice_add_ding").unbind("click").bind("click",function(){
		$("#sysnotice_add_type").text(钉钉账户);
		openAddItemDialog(绑定钉钉账户,4);
		$("#sysnotice_item_account_address").attr("placeholder",请输入钉钉账户);
		//初始化微信和钉钉地址簿
		initAddressEvent(4);
		$("#awsui-placeholder-sysnotice_item_account_address").text(请输入钉钉账户);
	});
	//绑定飞书账户
	$("#sysnotice_add_feishu").unbind("click").bind("click",function(){
		$("#sysnotice_add_type").text(飞书账户);
		openAddItemDialog(绑定飞书账户,5);
		$("#sysnotice_item_account_address").attr("placeholder",请输入飞书账户);
		//初始化微信和钉钉地址簿
		initAddressEvent(5);
		$("#awsui-placeholder-sysnotice_item_account_address").text(请输入飞书账户);
	});
	//添加webhook地址
	/*$("#sysnotice_add_webhook").unbind("click").bind("click",function(){
		$("#sysnotice_add_type").text("地址");
		openAddItemDialog("添加Webhook地址",5);
	});*/


});
//初始化微信和钉钉地址簿
function initAddressEvent(type) {
	//初始化微信和钉钉地址簿
	var opt = {
		callback : (function(){
			setAccountVal(type);
		}),
		filter:{
			addressSetting:{
				choiceType: "single",//single:单选; multiple:多选
				range:"department",
				delimiter: ",",
			},
			sourceField : "USERNAMEALIAS",//USERNAMEALIAS
			targetField : "sysnotice_item_account_address"
		}
	};
	$("#sysnotice_item_account_address").address(opt);
	$("#sysnotice_item_account").hide();
	$("#awsui-address-sysnotice_item_account_address").show();
	$("#awsui-address-sysnotice_item_account_address").width(1885);
}
//将地址簿的值赋给公共的account字段
function setAccountVal(type) {
	var user = $("#sysnotice_item_account_address").val();
	$("#sysnotice_item_account").val(user);
}
function initGroupData() {
	var editData = $("#dataJson").text();
	if (typeof (editData)!="undefined" && typeof (editData)=="string"){
		editData = JSON.parse(editData);
	}
	for (var i=0;i<editData.length;i++){
		var itemData = editData[i];
		if(itemData!=null){
			$("#groupId").val(itemData.id);
			$("#groupName").val(itemData.groupName);
			//短信
			var sms = itemData.sms;
			renderItemData(sms,1);
			//邮件
			var mail = itemData.mail;
			renderItemData(mail,2);
			//微信
			var wechat = itemData.wechat;
			renderItemData(wechat,3);
			//钉钉
			var ding = itemData.ding;
			renderItemData(ding,4);
			//飞书
			var fei = itemData.feishu;
			renderItemData(fei,5);
		}
	}
	if (editData.length==0){
		appendItemData("无","",1);
		appendItemData("无","",2);
		appendItemData("无","",3);
		appendItemData("无","",4);
		appendItemData("无","",5);
	}
	//页面渲染服务是否启动
	renderServerActive();
}

/**
 * 渲染每个应用的账号列表
 * @param result
 * @param type
 * @returns {*}
 */
function renderItemData(result,type){
	var _data ;
	if (typeof result =="string") {
		_data = JSON.parse(result).data;
	}else{
		if(typeof result !="undefined")
		_data = result.data;
	}
	if (typeof _data !="undefined"&&_data.length>0){
		for (var m=0;m<_data.length;m++){
			var mData = _data[m];
			appendItemData(mData.account,mData.remark,type);
		}
	}else {
		appendItemData("无","",type);
	}
}
function renderServerActive(isStart_sms,isStart_mail,isStart_wechat,isStart_ding,isStart_fei) {
	var isActiveJson = $("#isActiveJson").text();
	if (typeof (isActiveJson)!="undefined" && typeof (isActiveJson)=="string"){
		isActiveJson = JSON.parse(isActiveJson);
	}
	//短信服务是否开启
	var isStart_sms = isActiveJson.isStart_sms;
	//邮件服务是否开启
	var isStart_mail = isActiveJson.isStart_mail ;
	//微信服务是否开启
	var isStart_wechat = isActiveJson.isStart_wechat ;
	//钉钉服务是否开启
	var isStart_ding = isActiveJson.isStart_ding ;
	//飞书服务是否开启
	var isStart_fei = isActiveJson.isStart_fei ;

	var s_panel = $('.sysnotice_topcontainer_start.sms');
	var m_panel = $('.sysnotice_topcontainer_start.mail');
	var w_panel = $('.sysnotice_topcontainer_start.wechat');
	var d_panel = $('.sysnotice_topcontainer_start.ding');
	var f_panel = $('.sysnotice_topcontainer_start.feishu');
	if (isStart_sms){
		appendIsActiveTxt(true,s_panel);
	} else{
		appendIsActiveTxt(false,s_panel);
	}
	if (isStart_mail){
		appendIsActiveTxt(true,m_panel);
	} else{
		appendIsActiveTxt(false,m_panel);
	}
	if (isStart_wechat){
		appendIsActiveTxt(true,w_panel);
	} else{
		appendIsActiveTxt(false,w_panel);
	}
	if (isStart_ding){
		appendIsActiveTxt(true,d_panel);
	} else{
		appendIsActiveTxt(false,d_panel);
	}
	if (isStart_fei){
		appendIsActiveTxt(true,f_panel);
	} else{
		appendIsActiveTxt(false,f_panel);
	}
}
function appendIsActiveTxt(isActive,appPanel) {
	if (isActive){
		var startTxt = 服务已开启;
		var startIconfont = $('<i class="awsui-iconfont start">&#60017;</i>');
		var txtSpan = $('<span></span>');
		startIconfont.append(txtSpan.text(startTxt));
		appPanel.append(startIconfont);
	} else{
		var stopTxt = 服务未开启;
		var stopIconfont = $('<i class="awsui-iconfont stop">&#58941;</i>');
		var txtSpan = $('<span></span>');
		stopIconfont.append(txtSpan.text(stopTxt));
		appPanel.append(stopIconfont);
	}
}

/**
 * 打开各个账号添加对话框
 * @param title 对话框标题
 * @param type 1短信；2邮件；3微信；4钉钉
 */
function openAddItemDialog(title,type) {
	$('.awsui-address-del').click();// 地址簿触发全部删除按钮
	$("#sysnotice_item_account").val("");
	$("#sysnotice_item_remark").val("");
	$("#sysnotice_add_itemdlg").dialog({
		title:title,
		height:250,
		buttons:[
			{text:确定,cls:"blue",handler:function(){
				var account = $("#sysnotice_item_account").val();
				var remark = $("#sysnotice_item_remark").val();
				
				if (type==1) {
					if ($.trim(account) == '') {
						$.simpleAlert(手机号码不允许为空, 'info',1000,{mode:true});
						return false;
					}
					if ($.trim(account) != '' && validate_mobile(account)) {  // 验证手机号码
						$.simpleAlert(手机号码格式不正确, 'info',1000,{mode:true});
						return false;
					}
				}
				if (type==2) {
					if ($.trim(account) == '') {
						$.simpleAlert(外网邮箱不允许为空, 'info',1000,{mode:true});
						return false;
					}
					if ($.trim(account) != "" && validate_email(account)) { // 验证邮件地址
						$.simpleAlert(外网邮件格式不正确, 'info',1000,{mode:true});
						return false;
					}
				}
				if (type==3) {
					if ($.trim(account) == '') {
						$.simpleAlert(微信账户不允许为空, 'info',1000,{mode:true});
						return false;
					}
				}
				if (type==4) {
					if ($.trim(account) == '') {
						$.simpleAlert(钉钉账户不允许为空, 'info',1000,{mode:true});
						return false;
					}
				}
				if(type==5){
					if ($.trim(account) == '') {
						$.simpleAlert(飞书账户不允许为空, 'info',1000,{mode:true});
						return false;
					}
				}
				appendItemData(account,remark,type);
				closeDialog();
			}},
			{text:取消,handler:function(){
				closeDialog();
			}}
		]
	});
}

/**
 * 追加item
 * @param account 手机号码/邮件地址/微信账户/钉钉账户/飞书账户
 * @param remark 备注
 * @param type 1短信；2邮件；3微信；4钉钉；5飞书
 */
function appendItemData(account,remark,type) {
	addItemData(account,remark,type);
}

function addItemData(account,remark,type) {
	var itemContainer;
	if (type==1){
		itemContainer = "sysnotice_smslist";
	} else if (type==2) {
		itemContainer = "sysnotice_maillist";
	} else if (type==3) {
		itemContainer = "sysnotice_wechatlist";
	} else if (type==4) {
		itemContainer = "sysnotice_dinglist";
	} else if (type==5) {
		itemContainer = "sysnotice_feishulist";
	}
	if ((account=="无"||account=="")&&remark==""){
		var item = $('<div class="sysnotice_item nodata" account="无" remark="'+remark+'">'+无+'</div>');
		$("#"+itemContainer).append(item);
		return false;
	}
	var showInfo = account;
	if (remark!=""){
		showInfo = account+"("+remark+")";
	}
	var item = $('<div class="sysnotice_item" account="'+account+'" remark="'+remark+'">'+showInfo+'<div class="sysnotice_item_del" accounttype="'+type+'" style="display: none;"><i class="awsui-iconfont">&#58918;</i></div></div>');
	var lastItem = $("#"+itemContainer+" .sysnotice_item:last");
	if (lastItem.length>0){
		lastItem.after(item);
		$("#"+itemContainer+" .nodata").remove();
	} else{
		$("#"+itemContainer).append(item);
	}
	$(".sysnotice_item").hover(function (e) {
		$(this).find(".sysnotice_item_del").show();
	},function(e){
		$(this).find(".sysnotice_item_del").hide();
	});
	//移除账号
	$(".sysnotice_item_del").click(function (e) {
		var that = $(this);
		var type = that.attr("accounttype");
		deleteAccountItem(that,type);
		e.stopPropagation();
	});
}
/*保存事件*/
function saveAllData() {
	//许可过期提醒
	var licenseOverdue = parent.$("#sysnotice_select_license").val();
	//id
	var id = $("#groupId").val();
	//名称
	var groupName = $("#groupName").val();
	//手机号码
	var smsArr=getItemDatas("sysnotice_smslist");
	//邮件
	var mailArr=getItemDatas("sysnotice_maillist");
	//微信
	var wechatArr=getItemDatas("sysnotice_wechatlist");
	//钉钉
	var dingArr=getItemDatas("sysnotice_dinglist");
	//飞书
	var feiArr=getItemDatas("sysnotice_feishulist");

	if ($.trim(groupName) == ''||typeof (groupName)=="undefined"){
		$.simpleAlert(通知列表名称不允许为空,"info",1000,{mode:true});
		return false;
	}
	if (checkSymbols(groupName)) {
		$.simpleAlert("[名称]不允许包含特殊符号<br/>不能包含"  + "|'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000);
		return;
	}
	var result={};
	result.id=id;
	result.groupName=groupName;
	result.sms=smsArr;
	result.mail=mailArr;
	result.wechat=wechatArr;
	result.ding=dingArr;
	result.feishu=feiArr;
	//console.log(result);
	awsui.ajax.request({
		type : "POST",
		url : "./jd",
		data : {
			sid : $("#sid").val(),
			cmd : "CONSOLE_COMMON_ADDONS_SYSTEMNOTIFICATION_SAVE",
			licenseOverdue:licenseOverdue,
			datas : JSON.stringify(result)
		},
		ok : function(r) {
			//刷新列表
			var newData = r.data.data;
			//查询父页面所在窗口
			var rightContentFrames = parent.$("#frmMain").find(".content-right-content-frames[tit=systemnotifications]");// window.top.$("#frmMain").find(".content-right-content-frames[tit=systemnotifications]");
			rightContentFrames[0].contentWindow.initGroupData(newData);
			//新建时保存之后点击测试一下会报请先保存的问题
			$("#groupId").val(r.data.id);
			//parent.initGroupData(newData);
			//刷新许可提醒data
			var newdataForlicense = r.data.dataForlicense;
			//parent.initLicenseSelect(newdataForlicense);
			rightContentFrames[0].contentWindow.initLicenseSelect(newdataForlicense);
			//canelEvent();
			parent.$.simpleAlert(保存成功,"ok",1000);
		},
		err:function(r){
			$.simpleAlert("err");
		}
	});
}

/**
 * 关闭侧边栏
 */
function canelEvent() {
	var w = $(window.parent.window).width();
	parent.$(".awsui-sidebar").animate({
		'right': '-' + w + 'px'
	}, 1000);
	parent.$.mask("close");
}

/**
 * 关闭添加账号对话框
 */
function closeDialog() {
	$("#sysnotice_add_itemdlg").dialog("close");
}

/**
 * 删除账号
 * @param param
 */
function deleteAccountItem(param,type) {
	var container_ = param.parent().parent();
	if (container_.length>0){
		param.parent().remove();
		var len = container_.find(".sysnotice_item").length;
		if (len==0){
			appendItemData("无","",type);
		}
	}
}
function getItemDatas(type) {
	//var isStart = true;
	var data=[];
	$("#"+type).find(".sysnotice_item").each(function (index,ele) {
		var obj = {};
		var account = $(ele).attr("account");
		if (account!="无") {
			obj.account = account;
			obj.remark = $(ele).attr("remark");
			data.push(obj);
		}
	});
	var result={};
	//result.isStart=isStart;
	result.data = data;
	return result;
}

/**
 * 测试服务能否连通
 */
function testServerConnection() {
	var systemNotificationId = $("#groupId").val();
	if (systemNotificationId==""||typeof (systemNotificationId)=="undefined"){
		$.simpleAlert(请先保存数据,"info");
		return false;
	}
	$.simpleAlert(正在测试+"...","loading");
	var serverIsActiveJson = getStartServer();
	awsui.ajax.request({
		type : "POST",
		url : "./jd",
		data : {
			sid : $("#sid").val(),
			cmd : "CONSOLE_COMMON_ADDONS_SYSTEMNOTIFICATION_TEST_SERVER_CONNECTION_JSON",
			systemNotificationId : systemNotificationId,
			serverIsActiveJsonStr: JSON.stringify(serverIsActiveJson)
		},
		ok : function(r) {$.simpleAlert("close")},
		err:function(r){$.simpleAlert("close")}
	});
}

/**
 * 获取服务启动的应用标记
 */
function getStartServer() {
	var result = {};
	$(".sysnotice_topcontainer_start").each(function (index,ele) {
		var target = $(ele);
		var appName = target.attr("appName");
		var isActive = target.find("i").hasClass("start");
		result[appName] = isActive;
	});
	console.log(result);
	return result;
}
// 校验--电子邮件
var validate_email = function (value) {
	var reg = /^([a-zA-Z0-9_\-\.])+\@[a-zA-Z0-9_\-]+(\.[a-zA-Z0-9_\-]+)+$/;
	return !reg.test(value);
};
// 校验--手机号码
var validate_mobile = function (value) {
	var reg = /^[1][0-9][0-9]{9}$/;
	return !reg.test(value);
};