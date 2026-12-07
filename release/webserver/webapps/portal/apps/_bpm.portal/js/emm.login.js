document.write('<script language="JavaScript" type="text/javascript" src="../commons/js/rsa/rsa.pwd.public.js"></script>');

function login(time) {
	if (time == null) {
		time = 2000;
	}
	if ($.browser.isIE6 || $.browser.isIE7) {
		$.simpleAlert('不支持IE6/IE7浏览器版本', 'error', 2000);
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
	if (document.frmLogin.userid.value == "") {
		$.simpleAlert(getLanguage('fee70b6d6d0577c04beab7541a39edb6'), 'warning', 2000);
		return false;
	}
	if (document.frmLogin.pwd.value == "") {
		$.simpleAlert(getLanguage('fee70b6d6d0577c04beab7541a39edb6'), 'warning', 2000);
		return false;
	}
	document.frmLogin.target = "_self";
	disableAll();
	pathname = location.pathname;
	myDomain = pathname.substring(0, pathname.lastIndexOf('/')) + '/';
	var largeExpDate = new Date();
	largeExpDate.setTime(largeExpDate.getTime() + (365 * 24 * 3600 * 1000));
	setCookie('AWSLOGINUID', document.frmLogin.userid.value, largeExpDate, myDomain);
	setCookie('AWSLOGINPWD', document.frmLogin.pwd.value, largeExpDate, myDomain);
	var pwdRSA = getCookie('AWSLOGINRSAPWD');
	var newPwdRSA = document.frmLogin.pwd.value.length != 256 ? rsa_pwd(document.frmLogin.pwd.value) : document.frmLogin.pwd.value;
	if (pwdRSA != null && pwdRSA != 'null' && pwdRSA != undefined) {
		document.frmLogin.pwd.value = (pwdRSA != newPwdRSA) ? newPwdRSA : pwdRSA;
	} else {
		document.frmLogin.pwd.value = newPwdRSA;
		delCookie('AWSLOGINPWD');
		setCookie('AWSLOGINRSAPWD', document.frmLogin.pwd.value, largeExpDate, myDomain);
	}
	document.frmLogin.cmd.value = 'CLIENT_USER_LOGIN';
	document.frmLogin.deviceType.value = 'pc';
	var d = new Date();
	var timeZone = d.getTimezoneOffset() / 60;
	//转换成UTC+(-)xx的格式
	if (timeZone < 0) {
		timeZone = Math.abs(timeZone);
	} else {
		timeZone = "-" + timeZone;
	}
	awsui.ajax.request({
		type : "POST",
		url : "../r/jd",
		dataType : "json",
		data: $('#frmLogin').serialize() + "&pwdEncode=RSA&timeZone=" + timeZone,
		alert : false,
		ok : function(r) {
			//将按钮置为可用
			enableAll();
			//refresh page,submit to aws console home
			document.frmLogin.cmd.value = "CLIENT_USER_HOME";
			document.frmLogin.sid.value = r.data.sid;
			document.frmLogin.action = "../r/w";
			document.frmLogin.submit();
			return false;
		},
		err : function(r) {
			awsui.ajax.alert(r);
			enableAll();
		}
	});
}