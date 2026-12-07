//引入js
if (window.navigator.userAgent.indexOf('DingTalk') > -1) {//钉钉jsapi
	document.write('<script type="text/javascript" src="https://g.alicdn.com/dingding/dingtalk-jsapi/2.7.13/dingtalk.open.js"></script>');//钉钉
}

function gotoDelegationPage() {
	window.location = "./w?sid=" + $("#sid").val() + "&cmd=com.actionsoft.apps.workbench_mobile_h5_delegation_page";
}

function gotoPage(obj) {
	var url = $(obj).attr("url");
	var head = window.location.href.substring(0, window.location.href.indexOf("/w"));
	url = url.replace("./", head + "/");
	setCookie("h5_batch", "h5_batch");
	$(document).off("visibilitychange.refreshPage").on("visibilitychange.refreshPage", function () {
		if (document.visibilityState == "visible") {
			window.location.replace(window.location.href);
		}
	});
	var ua = navigator.userAgent.toLowerCase();
	if (navigator.userAgent.toLowerCase().indexOf("awsmobileportal") != -1) {
		awsWebview.openWebview(url);
	} else if (ua.indexOf("dingtalk") != -1 && ua.indexOf("mobile") > 0 && (window.dd || window.dingtalk)) {
		if (dd.postMessage) {
			//钉钉小程序接口，小程序必须实现对此监听的对接！
			dd.postMessage({
				type: 'openFormPage',// 这里和之前子表打开机制一样，传递一个状态，小程序必须监听
				url: url
			});
		} else {
			dd.biz.util.openLink({
				url: url,//要打开链接的地址
				onSuccess: function (result) {
					/**/
				},
				onFail: function (err) {
				}
			});
		}
	} else {
		window.location = url;
	}
}
function setCookie(cookieName, cookieValue) {
	var Days = 30;
	var exp = new Date();
	exp.setTime(exp.getTime() + Days * 24 * 60 * 60 * 1000);
	document.cookie = cookieName + "=" + escape(cookieValue) + ";expires=" + exp.toGMTString();
}