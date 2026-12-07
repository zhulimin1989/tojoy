// var corpId = "wx2dc91bd9a850a707";
// var agentId = 1000259;
// var jsapi_ticket = "HoagFKDcsGMVCIY2vOjf9vWvzdngFTOIt5CWkTLooSNMIQdQRVFU2qsHw3B24ywjaKPLFDif7bGuPQ88HorfMQ";
// var jsapi_ticket = "HoagFKDcsGMVCIY2vOjf9vWvzdngFTOIt5CWkTLooSNJipbRO5OILZRSRZVw5MRC_ynhiE3ubUItlKynaGR-Yg";
function getSignature(jsapi_ticket, nonceStr, timestamp, url) {
	var string1 = "jsapi_ticket=" + jsapi_ticket + "&noncestr=" + nonceStr + "&timestamp=" + timestamp + "&url=" + url;
	return sha1(string1);
}

setTimeout(function () {
	var notInIframe = true;
	if (self.frameElement && self.frameElement.tagName == "IFRAME") {
		notInIframe = false;
	}
	if (notInIframe) {
		var xhr = new XMLHttpRequest();
		xhr.open('POST', './jd', true);
		// POST请求需要设置此参数
		xhr.setRequestHeader('Content-type', 'application/x-www-form-urlencoded')
		var aws_user_sid = "";
		try {
			if (window.settingParam) {
				aws_user_sid = settingParam.sessionId;
			} else {
				aws_user_sid = aws_user_session_id;
			}
		} catch (e) {
		}
		xhr.send('cmd=CLIENT_TOOLS_WECHAT_YIJING_CONFIG_INFO&sid=' + aws_user_sid);
		xhr.onreadystatechange = function (e) {
			if (xhr.readyState == 4 && xhr.status == 200) {
				console.log(xhr.responseText);
				let r = JSON.parse(xhr.responseText);
				if (r.result == "ok") {
					var nonceStr = "abc";
					var timestamp = Date.parse(new Date()) + "";//1648117828
					timestamp = timestamp.substring(0, 10);
					var url = window.location.href.split('#')[0];//'http://my.awspaas.com:3666/#/address';
					// var string1 = "jsapi_ticket=" + jsapi_ticket + "&noncestr=" + nonceStr + "&timestamp=" + timestamp + "&url=" + url;
					// var signature = sha1(string1);//sha1(string1);
					wx.config({
						beta: true,// 必须这么写，否则wx.invoke调用形式的jsapi会有问题
						debug: false, // 开启调试模式,调用的所有api的返回值会在客户端alert出来，若要查看传入的参数，可以在pc端打开，参数信息会通过log打出，仅在pc端时才会打印。
						appId: r.data.appId,//'wx2dc91bd9a850a707', // 必填，企业微信的corpID
						timestamp: timestamp, // 必填，生成签名的时间戳
						nonceStr: nonceStr, // 必填，生成签名的随机串
						signature: getSignature(r.data.jsapi_ticket_corp, nonceStr, timestamp, url),// 必填，签名，见 附录-JS-SDK使用权限签名算法
						jsApiList: ['selectExternalContact', 'scanQRCode', 'chooseImage', 'uploadImage', 'previewFile', 'downloadFile'] // 必填，需要使用的JS接口列表，凡是要调用的接口都需要传进来
					});
					wx.ready(function () {
						// var jsapi_ticket2 = 'DH5iAtKUEhc7n+lzYWdpJg==';
						var nonceStr2 = "efg";
						var timestamp2 = Date.parse(new Date()) + "";
						timestamp2 = timestamp2.substring(0, 10);
						var url2 = window.location.href.split("#")[0];
						// var string2 = "jsapi_ticket=" + jsapi_ticket2 + "&noncestr=" + nonceStr2 + "&timestamp=" + timestamp2 + "&url=" + url2;
						// var signature2 = sha1(string2);
						wx.agentConfig({
							corpid: r.data.corpId,//'wpctsUBgAAZKcGgkcaV70pGsYvIn3vvA', // 必填，企业微信的corpid，必须与当前登录的企业一致
							agentid: r.data.agentId, // 必填，企业微信/**/的应用id （e.g. 1000247）
							timestamp: timestamp2, // 必填，生成签名的时间戳
							nonceStr: nonceStr2, // 必填，生成签名的随机串
							signature: getSignature(r.data.jsapi_ticket_app, nonceStr2, timestamp2, url2),// 必填，签名，见附录-JS-SDK使用权限签名算法
							jsApiList: ['selectExternalContact', 'scanQRCode', 'chooseImage', 'uploadImage', 'previewFile', 'downloadFile'], //必填，传入需要使用的接口名称
							success: function (res) {
							},
							fail: function (res) {
							}
						});
					});
				}
			}
		};
	}
}, 1000);

