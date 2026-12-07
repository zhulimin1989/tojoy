var browser = {
	versions: function () {
		var u = navigator.userAgent, app = navigator.appVersion;
		return {// 移动终端浏览器版本信息
			trident: u.indexOf('Trident') > -1, // IE内核
			nokia: u.toUpperCase().indexOf("NOKI") > -1, // nokia
			symbian: u.toUpperCase().indexOf("SYMBIAN") > -1, // symbian
			presto: u.indexOf('Presto') > -1, // opera内核
			webKit: u.indexOf('AppleWebKit') > -1, // 苹果、谷歌内核
			gecko: u.indexOf('Gecko') > -1 && u.indexOf('KHTML') == -1, // 火狐内核
			mobile: !!u.match(/AppleWebKit.*Mobile.*/) || !!u.match(/Mobile/), // 是否为移动终端||!!u.match(/AppleWebKit/)
			ios: !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/), // ios终端
			linux: u.indexOf('Linux') > -1,
			android: u.indexOf('Android') > -1, // android终端或者uc浏览器
			iPhone: u.indexOf('iPhone') > -1 || u.indexOf('Mac') > -1, // 是否为iPhone或者QQHD浏览器
			iPad: u.indexOf('iPad') > -1, // 是否iPad
			surface: u.indexOf('Trident') > -1 && u.indexOf('Touch') > -1 && u.indexOf('Tablet PC') > -1, // 是否surface
			webApp: u.indexOf('Safari') == -1
			// 是否web应该程序，没有头部与底部
		};
	}(),
	language: (navigator.browserLanguage || navigator.language).toLowerCase()
};


function doLogin() {
	dd = getDD();
	dd.runtime.permission.requestAuthCode({
		corpId : corpId,
		onSuccess : function(result) {
			var m = (dingdingDeviceType=='mobile') || isM();
			
			$.ajax({
				url:"./r/jd",
				data:"cmd=com.actionsoft.apps.dingding_authValite&m="+m+"&code="+result.code+"&corpId="+corpId+"&agentId="+agentId+"&vv=",
				success:function(r){
						var sid=r.data.sid;
						if(sid!=null){
							setCookie(getCookieName(), sid, r.data.sessionTime);
							loginByCookie(sid);
						}else{
							if(r.result != "ok"){
								var msg = r.data != null && r.data.desc != null ? r.data.desc : r.msg;
								msg = msg != null && msg != "" ? msg : "未正确返回的服务端异常";
								alert(msg);
							}

							if (r.data && r.data.jo && r.data.jo.data.errcode != "0") {
								$.simpleAlert(r.data.jo.data.errmsg+"，code：" + result.code, "warning",{
									callback : function() {
									}
								});
							}
						}
				}
			});
		},
		onFail : function(error) {
			doalert('requestAuthCode fail: ' + JSON.stringify(error));  
		}
	});
}

function doConfig(){
	alert("config");
	$.ajax({
		type : 'POST',
		dataType : 'json',
		url:"./r/jd",
		data : {
			cmd:"com.actionsoft.apps.dingding_getconfig",
			url: window.location.href,
			corpId: corpId,
			agentId: agentId
		},
		success : function(r, status, xhr) {
			if (r.result=="ok") {
				var config = r.data;
				corpId = config.corpId;
				var dd = getDD();
				dd.error(function(err) {  
					doalert('dd error: ' + JSON.stringify(err));  
				});
				dd.config({
					agentId : agentId,
					corpId : corpId,
					timeStamp : config.timeStamp,
					nonceStr : config.nonceStr,
					signature : config.signature,
					jsApiList : [ 'device.notification.confirm',
							'device.notification.alert',
							'device.notification.prompt',
							'biz.chat.chooseConversation', 'biz.ding.post',
							'biz.util.open', 'biz.util.openLink',
							'biz.util.uploadImage', 'device.geolocation.get',
							'device.base.getUUID', 'device.base.getInterface',
							'device.launcher.checkInstalledApps',
							'device.launcher.launchApp', 'biz.util.share',
							'biz.util.ut', 'biz.ding.post',
							'biz.telephone.call', 'biz.map.locate',
							'biz.map.search', 'device.geolocation.openGps',
							'biz.util.uploadImageFromCamera', 'biz.util.test',
							'biz.util.warn', 'biz.cspace.saveFile',
							'biz.cspace.preview', 'biz.clipboardData.setData',
							'biz.intent.fetchData',
							'biz.chat.locationChatMessage',
							'device.audio.startRecord',
							'device.audio.stopRecord',
							'device.audio.onRecordEnd',
							'device.audio.download', 'device.audio.play',
							'device.audio.pause', 'device.audio.resume',
							'device.audio.stop', 'device.audio.onPlayEnd',
							'biz.map.view', 'biz.util.fetchImageData',
							'biz.alipay.auth', 'biz.alipay.pay',
							'device.nfc.nfcWrite', 'biz.util.encrypt',
							'biz.util.decrypt', 'device.audio.translateVoice',
							'device.health.stepCount',
							'device.health.dayStepCount',
							'biz.redenvelop.sendNormalRedEnvelop',
							'biz.util.uploadAttachment',
							'biz.cspace.chooseSpaceDir', 'biz.contact.choose',
							'biz.telephone.showCallMenu',
							'biz.contact.complexPicker',
							'runtime.permission.requestOperateAuthCode' ]
				});
				dd.ready(function() { 
					doLogin();
				});
			} else {
				doalert('getsign no token: ' + JSON.stringify(r.data));
			}
		},
		error : function(xhr, errorType, error) {
			doalert('getsign err: ' + JSON.stringify(error));
		}
	});
};

function doalert(msg){
	alert('fail: ' + msg); 
}

function getDD() {
	return window.dd;
}

/**
 * 设置Cookie
 */
function setCookie(cookieName, cookieValue, expires, path, domain, secure) {
    var exp = new Date();
    exp.setTime(exp.getTime() + expires);
    document.cookie = cookieName + "=" + escape(cookieValue) + ";expires=" + exp.toGMTString();
}
/**
 * 获取Cookie
 * 
 * @param {Object}
 *            cookieName
 */
function getCookie(cookieName) {
    if (document.cookie != '') {
        var cookieNames = document.cookie.split(';');
        for (i = 0; i < cookieNames.length; i++) {
            if (cookieNames[i].indexOf(cookieName) > -1) {
                return unescape(cookieNames[i].split('=')[1]);
            }
        }
    }
}
// 删除cookies
function delCookie(name) {
    var exp = new Date();
    exp.setTime(exp.getTime() - 1);
    var cval = getCookie(name);
    if (cval != null) {
        document.cookie = name + "=" + cval + ";expires=" + exp.toGMTString();
    }
}

function getCookieName(){
	return "sid_"+dingdingDeviceType;
}

function loginByCookie(sid){
     var redirect = url+'&sid='+sid; 
     if (browser.versions.mobile){
		 dd.biz.navigation.replace({
	     	    url: redirect,// 新的页面链接
	     	    onSuccess : function(result) {
	     	    },
	     	    onFail : function(err) {
	     	    }
	     	});
	 }else{
		 window.location.href=redirect;
	 }
    
    // window.location.href=redirect;
}

$(function(){
	var sid = getCookie(getCookieName());
	if(sid==null){
		try{
			var dd = getDD();
			dd.error(function(err) {  
				doalert('dd error: ' + JSON.stringify(err));  
			});
			dd.ready(function() { 
				doLogin();
			});
		}catch(e){doalert("erreeeeeeeeeeeeeeeeee:"+e)}
	}else{
		loginByCookie(sid);
	}
});