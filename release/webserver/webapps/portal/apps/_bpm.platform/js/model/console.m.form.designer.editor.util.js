var formUtil = {
	/**
	 * ajax 工具方法
	 * @param {Object} params  ajax 参数列表  newTar 为当前simpleAlert的层级
	 * @param {Object} callback  回调函数
	 */
	doAjax: function (params, callback, dataType, reqType, newTar) {
		var mydataType = "text";
		var tar = $;
		if (newTar) {
			tar = newTar;
		}
		var url = "./w";
		if (dataType) {
			mydataType = dataType;
		}
		if (reqType) {
			url = reqType;
		}
		if (!params)
			return;
		awsui.ajax.request({
			type: "POST",
			url: url,
			dataType: mydataType,
			data: params,
			cache: false,
			alert: false,
			success: function (data) {
				if (callback) {
					callback(data);
				}
			},
			failure: function (data) {
				if (data.status) {
					//tar.simpleAlert("暂时无法处理请求，请稍候重试","error",2000);
				}
			},
			error: function (XMLHttpRequest, textStatus, errorThrown) {
				//tar.simpleAlert("暂时无法处理请求，请稍候重试","error",2000);
			}
		});
	}
};
