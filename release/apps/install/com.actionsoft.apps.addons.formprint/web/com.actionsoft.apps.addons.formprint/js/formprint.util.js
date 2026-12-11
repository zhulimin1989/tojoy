/**
 * 获取一个uuid
 * @returns {string | *}
 */
function getUUID() {
	uuid = Math.uuidFast().toLowerCase();
	return uuid;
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