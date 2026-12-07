var navApp = navigator.appName;
var navVer = navigator.appVersion;
var isSuccess = false;
if (navApp == 'Microsoft Internet Explorer' && navVer.indexOf('MSIE 6.0') == -1) {
	isSuccess = true;
} else if (navApp == 'Netscape' && navVer.indexOf('Chrome') > -1) {
	//chrome2
	isSuccess = true;
} else if (navApp == 'Opera' && navVer.indexOf('9.') > -1) {
	//Opera9
	isSuccess = true;
} else if (navApp == 'Netscape' && navVer.indexOf('5.') > -1) {
	//firefox3
	isSuccess = true;
} else if (navApp == 'Netscape' && navVer.indexOf('Safari') > -1) {
	//Safari4
	isSuccess = true;
}
if (!isSuccess) {
	window.location = 'version.jsp';
}

function loadLang() {
	document.getElementById('lang').value = getPortalLang();
	document.getElementById('userid').focus();
	document.title = getLanguage('fee70b6d6d61ff4754f85afc6c63eb86');
	document.getElementById('uidDiv').innerHTML = getLanguage('fee70b6d6d61ff476964f3f6737e6aea');
	document.getElementById('pwdDiv').innerHTML = getLanguage('fee70b6d6d61ff4768cda2abf128e384');
	document.getElementById("loginCommand").innerText = getLanguage('fee70b6d6d61ff4d7422f09cf894bb25');
	document.getElementById('tivoliEnterpriseConsole').innerHTML = getLanguage('tivoliEnterpriseConsole');
	document.getElementById('serviceSupport').innerHTML = getLanguage('serviceSupport');
	document.getElementById('documentCenter').innerHTML = getLanguage('documentCenter');
	document.getElementById('successfulcommunity').innerHTML = getLanguage('successfulcommunity');
	document.getElementById('simpleDesc').innerHTML = getLanguage('simpleDesc');
	document.getElementById('titleName').innerHTML = getLanguage('titleName');
}

window.onload = function () {
	loadLang();
}