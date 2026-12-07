document.write('<script language="JavaScript" type="text/javascript" src="../commons/js/rsa/jsbn.js"></script>');
document.write('<script language="JavaScript" type="text/javascript" src="../commons/js/rsa/prng4.js"></script>');
document.write('<script language="JavaScript" type="text/javascript" src="../commons/js/rsa/rng.js"></script>');
document.write('<script language="JavaScript" type="text/javascript" src="../commons/js/rsa/rsa.js"></script>');
document.write('<script language="JavaScript" type="text/javascript" src="../commons/js/rsa/rsa.pwd.public.js"></script>');
$(function(){
	onFocus();
});

function inBPM() {
	disableBtn();
	document.getElementById('AWSINAdministrator').target = "_self";
	if (document.getElementById('userid').value == "") {
		$.simpleAlert(getLanguage('fee70b6d6d0577c04beab7541a39edb6'), 'warning', 2000);
		enableBtn();
		return false;
	}
	if (document.getElementById('pwd').value == "") {
		$.simpleAlert(getLanguage('fee70b6d6d0577c04beab7541a39edb6'), 'warning', 2000);
		enableBtn();
		return false;
	}
	if($.browser.isIE){
		$.simpleAlert(getLanguage('62fd30d0a19b4ed8af98c576f2980ee1'), 'warning', 2000);
		enableBtn();
		return false;
		// var ua = navigator.userAgent;
		// var re = new RegExp("MSIE ([0-9]{1,}[\.0-9]{0,})");
		// if ((/Trident\/7\./).test(navigator.userAgent)) {
		// } else if (re.exec(ua) != null) {
		// 	rv = parseFloat(RegExp.$1);
		// 	if (rv < 10) {
		// 		$.simpleAlert(getLanguage('62fd30d0a19b4ed8af98c576f2980ee1'), 'warning', 2000);
		// 		enableBtn();
		// 		return false;
		// 	}
		// }
	}
	if ($.browser.isMobile || $.browser.isIPad) {
		$.simpleAlert('不支持移动设备登录控制台', 'info', 2000);
		return;
	}
	if ($.browser.isChrome) {
		var ua = navigator.userAgent.toLowerCase();
		var ua1 = ua.substring(ua.indexOf("chrome/")+"chrome/".length);
		var ver = ua1.substring(0, ua1.indexOf("."));
		if (parseInt(ver) < 35) {
			$.simpleAlert('建议升级更新版本的<a href="https://www.google.com/chrome/browser/desktop/index.html" target="_blank">Chrome浏览器</a>', 'error', 2000);
			return;
		}
	}
	doLogin();
	return false;
}

function doLogin(){
	var d = new Date();
	var timeZone = d.getTimezoneOffset() / 60;
	//转换成UTC+(-)xx的格式
	if (timeZone < 0) {
		timeZone = Math.abs(timeZone);
	} else {
		timeZone = "-" + timeZone;
	}
	var param = {
		cmd: 'CONSOLE_ADMIN_LOGIN',
		userid: document.getElementById('userid').value,
		pwd: rsa_pwd(document.getElementById('pwd').value),
		pwdEncode: "RSA",
		lang: document.getElementById('lang').value,
		timeZone: timeZone,
		loginUrl: encodeURIComponent(window.location.href)
	};
	awsui.ajax.request({
		type: "POST",
		url: "../r/jd",
		dataType: "json",
		data: param,
		alert: false,
		success: function (r) {
			if (r.result == "ok") {
				document.AWSINAdministrator.cmd.value = "CONSOLE_ADMIN_HOME";
				document.AWSINAdministrator.sid.value = r.data.sid;
				document.AWSINAdministrator.action = "../r/w";
				$(document.AWSINAdministrator[1]).val(rsa_pwd($(document.AWSINAdministrator[1]).val()));
				document.AWSINAdministrator.submit();
				return false;
			} else {
				var msg = r.msg;
				if (r.data && r.data.desc) {
					msg += "\n" + r.data.desc;
				}
				enableBtn();
				$.simpleAlert(msg, r.result);
			}
		}
	});
}

function disableBtn() {
	$("input[type='image']").attr("disabled","true");
	$("input[type='image']").addClass("disable");
}

function enableBtn() {
	$("input[type='image']").removeAttr("disabled");
	$("input[type='image']").removeClass("disable");
}

function onFocus() {
	enableBtn();
	document.AWSINAdministrator.userid.focus();
	lang = getPortalLang();
	document.AWSINAdministrator.lang.value = lang;
}

