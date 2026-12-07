function saveCCPage(win, callback, isWs) {
	if (win.isValid && !win.isValid()) {
		return false;
	}
	var profile = win.getProfile();
	if (profile == null || profile == '' || profile === false) {
		return false;
	}
	var id = win.$("#id").val();
	var newTit = win.$("#name").val();
	var type = win.$("#type").val();
	var appid = win.$("#appId").val();
	if (isWs) {
		$(".button").attr("disabled", true);
		$(".button").addClass("disable");
	} else {
		$(".awsui-btn").attr("disabled", true);
		$(".awsui-btn").addClass("disable");
	}
	
	awsui.ajax.request({
		url: './jd',
		loading: true,
		async: false,
		method: "POST",
		data: {
			sid: sid,
			cmd: 'CONSOLE_I_CC_DESIGN_SAVE',
			id: id,
			appId: appid,
			type: type,
			name: newTit,
			profile: profile,
			group: win.$("#group").val(),
			desc: win.$("#desc").val(),
			debug: win.$("#debug").prop("checked"),
			isManaged: win.$("#managed").prop("checked")
		},
		success: function (r) {
			//Secret Identity 如果密钥有错误信息模型会保存不成功，这是不跳转进入edit页面
			if (type == "sysidentity" && r.result == "error") {
				restoreButtonCanUse();
				return false;
			}
			if (isWs && r.result == "error") {
				restoreButtonCanUse();
				return false;
			}
			var id = r.data.id;
			win.$("#id").val(id);
			if (callback) {
				callback(r);
			}
			//ws需要特殊处理
			if (!isWs) {
				//location.reload();
				var cctype = type;
				var name = newTit;
				var appid = appid;
				var url = "./w?sid=" + sid + "&cmd=CONSOLE_I_CC_DESIGN_OPEN&operat=edit&id=" + id;
				if (appid != null && appid != undefined) {
					url += "&appid=" + appid;
				}
				if (type != null && type != "") {
					url += "&type=" + type;
				}
				location.href = url;
			}
		}
	});
}

function restoreButtonCanUse() {
	$(".button").attr("disabled", false);
	$(".button").removeClass("disable");
	$(".awsui-btn").attr("disabled", false);
	$(".awsui-btn").removeClass("disable");
}

//转义字符，替换　
function replaceHtml(str) {
	//var RexStr = /\<|\>|\"|\'|\&/g  ; //emoji 需要显示所以去掉&
	var RexStr = /\<|\>|\"|\'/g;
	str = str.replace(RexStr, function (MatchStr) {
		switch (MatchStr) {
			case "<":
				return "&lt;";
				break;
			case ">":
				return "&gt;";
				break;
			case "\"":
				return "&quot;";
				break;
			case "'":
				return "&#39;";
				break;
			/*
		case "&":
				return "&amp;";
			break;
			*/
			default:
				break;
		}
	});
	return str;
}

function htmlEscape(text) {
	return text.replace(/[<>"&]/g, function (match, pos, originalText) {
		switch (match) {
			case "<":
				return "&lt;";
			case ">":
				return "&gt;";
			case "&":
				return "&amp;";
			case "\"":
				return "&quot;";
		}
	});
}