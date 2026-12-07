var DWMobileApi = {
	/**
	 *
	 * 主要用于兼容钉钉，飞书，移动门户等app的打开方式
	 *
	 * @param params {url:地址,data:json数据}
	 * @param context 一些其他参数或配置
	 */
	openPage(params, context) {
		let url = typeof params.url == "string" ? params.url : params.url.url;
		const recoveryRefresh = () => {
			const refreshEvent = function () {
				if (document.visibilityState == "visible") {
					DWApi.data.refreshData()
				}
			};
			document.removeEventListener("visibilitychange", refreshEvent, false);
			document.addEventListener('visibilitychange', refreshEvent);
		}
		var head = window.location.origin + window.location.pathname.substring(0, window.location.pathname.indexOf("/w"));
		if (awsWebview.isMobileAWSApp()) {
			recoveryRefresh();
			url = url.replace("./", head + "/");
			if (!this.dw_open_web_view) {
				this.dw_open_web_view = true;
				awsWebview.openWebview(url, true);
			}
			var that = this;
			setTimeout(function () {
				that.dw_open_web_view = false;
			}, 500);
		} else if (window.navigator.userAgent.indexOf("Mobile") > -1 && (window.dd || window.dingtalk || window.navigator.userAgent.indexOf("DingTalk") > -1)) {
			if(window !== top && parent.DWMobileApi){
				return parent.DWMobileApi.openPage(params, context,recoveryRefresh);
			}
			const openDD = () => {
				url = url.replace("./", head + "/").replace(/([^\u0000-\u00FF])/g, ""); //钉钉不支持中文传参
				recoveryRefresh();
				var win = parent.dd && parent.dd.biz ? parent : window;
				if(window.top != null && parent.window.top && window.top.dd.biz){
					win = window.top;
				}
				win.dd.biz.util.openLink({
					url: url,//要打开链接的地址
					onSuccess: function (result) {
						/**/
					},
					onFail: function (err) {
					}
				});
			}
			try {
				openDD();
			} catch (e) {
				this.loadJS("https://g.alicdn.com/dingding/dingtalk-jsapi/2.7.13/dingtalk.open.js",openDD);
			}
		} else {
			params.openPageInIframe();
		}
	},
	loadJS: (url, callback) => {
		var script = document.createElement('script'),
			fn = callback || function () {
			};
		script.type = 'text/javascript';
		//IE
		if (script.readyState) {
			script.onreadystatechange = function () {
				if (script.readyState == 'loaded' || script.readyState == 'complete') {
					script.onreadystatechange = null;
					fn();
				}
			};
		} else {
			//其他浏览器
			script.onload = function () {
				fn();
			};
		}
		script.src = url;
		document.getElementsByTagName('head')[0].appendChild(script);
	}
}