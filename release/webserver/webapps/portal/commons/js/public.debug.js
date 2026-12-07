/*!
 * =====================================================
 * AWSJS文件公共函数库文件，引入JS文件，Ajax请求封装代码等
 * v1.0 (http://www.actionsoft.com.cn)
 * 发布后文件名：public.js
 * =====================================================
 */
/**
 * 选择checkbox使用
 */
document.write('<script language="JavaScript" type="text/javascript" src="../commons/js/rsa/jsbn.js"></script>');
document.write('<script language="JavaScript" type="text/javascript" src="../commons/js/rsa/prng4.js"></script>');
document.write('<script language="JavaScript" type="text/javascript" src="../commons/js/rsa/rng.js"></script>');
document.write('<script language="JavaScript" type="text/javascript" src="../commons/js/rsa/rsa.js"></script>');
document.write('<script language="JavaScript" type="text/javascript" src="../commons/js/rsa/rsa.pwd.public.js"></script>');//注意如果路径不一致，使用path指定路径
function selectChecked(form) {
	var x = "";
	for (var i = 0; i < form.elements.length; i++) {
		if ((true == form.elements[i].checked) && (form.elements[i].type == 'checkbox') && (false == form.elements[i].disabled)) {
			x = (x + " " + form.elements[i].value);
		}
	}
	if (x != '') {
		var arr = x.split(' ');
		arr.shift();
		//去除第一个空格
		x = arr.join(' ');
	}
	return x;
}

/**
 * 选择checkbox使用
 *
 * 反选
 */
function AutoSelectList(form) {
	for (var i = 0; i < form.elements.length; i++) {
		if (form.elements[i].type == "checkbox") {
			try {
				//icheck
				var val = $(form.elements[i]).check("option", "checked");
				$(form.elements[i]).check("option", "checked", !val);
			} catch (e) {
				console.log(e);
			}
		}
	}
}

/**
 * 选择checkbox使用
 *
 * 全部选中
 */
function selectAll(form) {
	for (var i = 0; i < form.elements.length; i++) {
		if (form.elements[i].type == "checkbox") {
			try {
				$(form.elements[i]).check("option", "checked", true);
			} catch (e) {
				console.log(e);
			}
		}
	}
}

/**
 * 选择checkbox使用
 *
 * 全部不选
 */
function selectNone(form) {
	for (var i = 0; i < form.elements.length; i++) {
		if (form.elements[i].type == "checkbox") {
			try {
				$(form.elements[i]).check("option", "checked", false);
			} catch (e) {
				console.log(e);
			}
		}
	}
}

/**
 * 设置Cookie
 */
function setCookie(cookieName, cookieValue, expires, path, domain, secure) {
	var Days = 30;
	var exp = new Date();
	exp.setTime(exp.getTime() + Days * 24 * 60 * 60 * 1000);
	secure = 'https:' == document.location.protocol;
	document.cookie = cookieName + "=" + escape(cookieValue) + ";expires=" + exp.toGMTString() + (secure ? ";secure" : "");
}

/**
 * 获取Cookie
 * @param {Object} cookieName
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

function checkvalue(prop, txt) {
	for (i = 0; i < txt.length; i++) {
		if (txt.charAt(i) == " " || txt.charAt(i) == "]" || txt.charAt(i) == "[") {
			var title = '[{1}]' + 不允许包含空格等特殊符号;
			title = title.replace('{1}', prop);
			$.simpleAlert(title);
			return false;
		}
	}
	return true;
}

function checkvalue2(prop, txt) {
	if (txt != null) {
		var regEx = new RegExp(/['"]/);
		var result = regEx.test(txt);
		if (result) {
			var title = '[{1}]' + 不允许包含英文单引号或双引号;
			title = title.replace('{1}', prop);
			$.simpleAlert(title);
			return false;
		}
	}
	return true;
}

//判断一个串实际长度（1个中文2个单位）
function lengthActual(txtValue) {
	// if (txtValue!=null) {
	// if (txtValue.indexOf('.')!=-1) {
	// txtValue = txtValue.substring(1,txtValue.indexOf('.'));
	// txtValue = txtValue.split(",").join("");
	// }
	// }
	if (typeof (txtValue) == "string") {
		var cArr = txtValue.match(/[^\x00-\xff]/ig);
		return txtValue.length + (cArr == null ? 0 : cArr.length);
	} else {
		try {
			txtValue = txtValue.join("");
			var cArr = txtValue.match(/[^\x00-\xff]/ig);
			return txtValue.length + (cArr == null ? 0 : cArr.length);
		} catch (e) {
			return txtValue.length;
		}
	}
}

/**
 *
 * @param {} dateString  日期字符串
 * @param {} formate  日期字符串格式  [yyyy-MM-dd HH:mm:ss]或者[yyyy-MM-dd]
 * @return {Date}
 */
function stringToDate(dateString, formate) {
	var date = null;
	var converted = Date.parse(dateString);
	date = new Date(converted);
	if (isNaN(date)) {
		if (formate == "yyyy-MM-dd HH:mm:ss") {
			var dateTime = dateString.split(" ");
			var timeYMD = dateTime[0].split("-");
			var timeHMS = dateTime[1].split(":");
			var month = timeYMD[1];
			month = month.indexOf("0") == 0 ? month.substring(1, 2) : month;
			date = new Date(timeYMD[0], parseInt(month) - 1 + "", timeYMD[2], timeHMS[0], timeHMS[1], timeHMS[2]);
		} else if (formate == "yyyy-MM-dd") {
			var timeYMD = dateString.split("-");
			date = new Date(timeYMD[0], parseInt(timeYMD[1]) - 1 + "", timeYMD[2], "", "", "");
		}
	}
	return date;
}

function compareStringDate(str1, str2) {
	var formate = "yyyy-MM-dd";
	var date1 = stringToDate(str1, formate);
	var date2 = stringToDate(str2, formate);
	if (date1 < date2) {
		return false;
	}
	return true;
}

var Loginpassword = {
	/**
	 * 当 手动打开修改口令的时候，需要显示关闭按钮和取消按钮，将isInit参数传入false
	 * isInit
	 * @param {} id  输入的口令
	 * @param {} isContinue  口令的label
	 * @param {} isInit 值为false时表示手动调用
	 * @return
	 */
	openupdatePasswordDailog: function (id, isContinue, isInit) {
		$('#updatePasswordForm').find('#oldPassword').val("");
		if (window.securityPwdMsg && window.securityPwdMsg.length > 0) {
			$(".force-change-pwd-tips").find("td").html(window.securityPwdMsg);
		}
		var securityPwdMsg = $("#securityPwdMsg").val();
		if (securityPwdMsg && securityPwdMsg.length > 0) {
			$(".force-change-pwd-tips").find("td").html(securityPwdMsg);
		}
		if (isInit == undefined) {
			isInit = true;
		}
		var ok = {
			text: 确定,
			cls: "blue",
			handler: function () {
				if (!isContinue) {
					return;
				}
				var oldPassword = $('#updatePasswordForm').find('#oldPassword').val();
				var password = $('#updatePasswordForm').find('#password').val();
				var confirmPassword = $('#updatePasswordForm').find('#confirmPassword').val();
				if (oldPassword == '') {
					$.simpleAlert(请输入旧口令, "info");
					return false;
				}
				//                    if (validate_password(oldPassword, "[旧口令]")) {
				//                        return false;
				//                    }
				if (password == '') {
					$.simpleAlert(请输入新口令, "info", 2000);
					return false;
				}
				if (Loginpassword.validateUpdateLoginpassword(password, "[" + 新口令 + "]")) {
					return false;
				}
				if (confirmPassword == '') {
					$.simpleAlert(请输入确认口令, "info", 2000);
					return false;
				}
				if (password.length > 32) {
					$.simpleAlert(口令长度不允许超过32位, "info", 2000);
					return false;
				}
				if (oldPassword == password) {
					$.simpleAlert(新口令不能和旧口令相同, "info", 2000);
					return false;
				}
				if (password != confirmPassword) {
					$.simpleAlert(新口令和确认口令不一样, "info", 2000);
					return false;
				}
				isContinue = false;
				// 禁止下次操作
				var params = "oldPassword=" + rsa_pwd(oldPassword) + "&password=" + rsa_pwd(password) + "&confirmPassword=" + rsa_pwd(confirmPassword);
				disableAll();
				$.post('./jd?sid=' + sid + '&cmd=CLIENT_UPDATE_PASSWORD', params, function (responseObject) {
					if (responseObject['result'] == 'ok') {
						enableAll();
						if (forceChangePwd) {
							$('#updatePasswordForm').find('tr').first().remove();
							forceChangePwd = false;
						}
						$.simpleAlert(登录口令修改成功, responseObject['result'], 2000, {
							callback: function () {
								$('#updatePasswordForm').get(0).reset();
								$("#updatePasswordDailog").dialog('close');
								window.location.reload();
							}
						});
					} else {
						enableAll();
						$.simpleAlert(responseObject['msg'] ? responseObject['msg'] : 操作失败, responseObject['result']);
					}
					isContinue = true;
				}, 'json');
			}
		};
		var cancel = {
			text: 取消,
			cls: "white",
			handler: function () {
				$("#updatePasswordDailog").dialog('close');
			}
		};
		var btns = [ok, cancel];
		if (isInit) {
			btns = [ok];
		}
		$("#" + id).dialog({// dialog
			title: 修改登录口令,
			closable: isInit ? false : true,
			draggable: false,
			buttons: btns
		});
	},
	/**
	 * 校验portal/console 端口令修改；
	 * 页面需要有securityMinPwdLength(aws-portal.xml安全配置minPwdLength)、securityMaxPwdLength(aws-portal.xml安全配置maxPwdLength)、isSecurityPwdComplexity(aws-portal.xml安全配置pwdComplexity)参数
	 * @param {} value  输入的口令
	 * @param {} value  口令的label
	 * @return {Boolean}
	 */
	validateUpdateLoginpassword: function (value, labelName) {
		// 允许账户口令最小长度，0表示无限制
		if (securityMinPwdLength > 0) {
			// 允许账户口令最小长度
			if (value.length < securityMinPwdLength) {
				$.simpleAlert(labelName + 不得少于 + securityMinPwdLength + 个字符);
				return true;
			}
			// 允许账户口令最大长度，最多32位长度
			if (value.length > securityMaxPwdLength) {
				$.simpleAlert(labelName + 不允许超过 + securityMaxPwdLength + 个字符);
				return true;
			}
		}
		// 是否要求强度口令
		if (isSecurityPwdComplexity) {
			//自定义密码强度  参数判断在后台实现
			// var reg = new RegExp(pwdComplexityRegular);
			// if (!reg.test(value)) {
			// 	$.simpleAlert(labelName + 必须包含字母大小写和数字);
			// 	return true;
			// }
		}
		return false;
	}
};

/**
 *
 * @param {} text   文本
 * @param {} value  值
 * @param {} length 长度（number）
 * @param {} isInSpace 是否允许空格 false不允许
 * @param {} isNum 只允许数字-true
 * @param {} isInSpaceBothends 允许两端为空 false 不允许
 * @return {Boolean}
 */

function validateLengthAndSpace(text, value, length, isInSpace, isNum) {
	//判读长度
	if (arguments.length == 3) {
		if ((lengthActual(value) > length)) {
			try {
				$.simpleAlert("[" + text + "]" + 长度不能超过 + length + 个字符, 'info', 1000, {
					model: true
				});
			} catch (e) {
				$.simpleAlert("[" + text + "]长度不能超过" + length + "个字符", 'info', 1000, {
					model: true
				});
			}
			return false;
		}
		return true;
	}
	//判读是否为空
	if (arguments.length == 2) {
		if (value.replace(/\s/g, "") == "") {
			try {
				$.simpleAlert("[" + text + "]" + 不允许为空, 'info', 1000, {
					model: true
				});
			} catch (e) {
				$.simpleAlert("[" + text + "]不允许为空", 'info', 1000, {
					model: true
				});
			}
			return false;
		}
		return true;
	}
	if (arguments.length == 5) {
		if (!isInSpace) {
			if (isIncSpace(value)) {
				try {
					$.simpleAlert("[" + text + "]" + 不允许包含空格, 'info', 1000, {
						model: true
					});
				} catch (e) {
					$.simpleAlert("[" + text + "]不允许为空或者包含空格", 'info', 1000, {
						model: true
					});
				}
				return false;
			}
		}
		if ((lengthActual(value) > length)) {
			try {
				$.simpleAlert("[" + text + "]" + 不允许超过 + length + 个字符, 'info', 1000, {
					model: true
				});
			} catch (e) {
				$.simpleAlert("[" + text + "]不允许超过" + length + "个字符", 'info', 1000, {
					model: true
				});
			}
			return false;
		}
		if (isNum) {
			var pattern = /^(\d*,\d*$)|(^\d*$)/;
			if (!pattern.test(value)) {
				try {
					$.simpleAlert("[" + text + "]" + 必须是数字类型, 'info', 1000, {
						model: true
					});
				} catch (e) {
					$.simpleAlert("[" + text + "]必须是数字类型", 'info', 1000, {
						model: true
					});
				}
				return false;
			}
		}
		return true;
	}
}

//是否是手机号码
function validateMobilePhone(text, value, isAlert) {
	//if(! (/^(?:13\d|15[0689])-?\d{5}(\d{3}|\*{3})$/.test(value)) ){
	var msg = "[" + text + "]格式错误";
	try {
		msg = "[" + text + "]" + 格式错误;
	} catch (e) {
	}
	var isOk = true;
	if (value.charAt(0) == '0' && value.length > 12) {
		isOk = false;
	} else if (value.charAt(0) != '0' && value.length > 11) {
		isOk = false;
	}
	if (!(/^\d{11}$/.test(value))) {
		isOk = false;
	}
	if (!isOk) {
		if (isAlert !== false) {
			$.simpleAlert(msg, 'info', 1000, {model: true});
		} else {
			return msg;
		}
	}
	return isOk;
}

//是否是电话号码
function validatePhone(text, value) {
	var RegExp = /(^[0-9]{3,4}\-[0-9]{7,8}$)|(^[0-9]{7,8}$)|(^\([0-9]{3,4}\)[0-9]{7,8}$)|(^[0-9]{3,4}\-[0-9]{7,8}\-[0-9]{1,9}$)|(^[0-9]{7,8}\-[0-9]{1,9}$)|(^\([0-9]{3,4}\)[0-9]{7,8}\-[0-9]{1,9}|(^\+[0-9]{2,4}\-[0-9]{2,4}\-[0-9]{6,8}$)|(^\+\d{2,4}\d{2,4}\d{6,8}$))/ig;
	if (!value.match(RegExp)) {
		if (value.indexOf('+') > -1) {
			try {
				$.simpleAlert("[" + text + "]" + 格式错误 + "<br>" + 国际电话格式 + "86-10-12345678", 'info', 2000, {
					model: true
				});
			} catch (e) {
				$.simpleAlert("[" + text + "]格式错误<br>国际电话格式86-10-12345678", 'info', 2000, {
					model: true
				});
			}
			return false;
		}
		try {
			$.simpleAlert("[" + text + "]" + 格式错误 + "<br>" + 国内电话格式 + "010-12345678" + 或 + "0312-12345678" + 或 + "12345678", 'info', 12000, {
				model: true
			});
		} catch (Exception) {
			$.simpleAlert("[" + text + "]格式错误<br>国内电话格式010-12345678或0312-12345678或12345678", 'info', 2000, {
				model: true
			});
		}
		return false;
	}
	return true;
}

function validateEmail(text, value, isAlert) {
	var re = new RegExp(/^\w+([-+.]{0,3}\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$/g);
	var msg = "[" + text + "]格式错误";
	try {
		msg = "[" + text + "]" + 格式错误;
	} catch (e) {
	}
	var isOk = true;
	if (!re.test(value)) {
		isOk = false;
	}
	if (!isOk) {
		if (isAlert !== false) {
			$.simpleAlert(msg, 'info', 1000, {model: true});
		} else {
			return msg;
		}
	}
	return true;
}

String.prototype.endWith = function (str) {
	if (str == null || str == "" || this.length == 0 || str.length > this.length)
		return false;
	if (this.substring(this.length - str.length) == str)
		return true;
	else
		return false;
	return true;
};
// 扩展js startWith() endWith
String.prototype.startWith = function (str) {
	if (str == null || str == "" || this.length == 0 || str.length > this.length)
		return false;
	if (this.substr(0, str.length) == str)
		return true;
	else
		return false;
	return true;
};

/**
 * 是否包含空格
 */
function isIncSpace(ui) {
	var valid = /\s/;
	return (valid.test(ui));
}

/*是否包含系统禁用的字符*/
function checkSymbols(ui, isEMail, isCheckSpace, isEasy, isDate, isFilterWhy) {
	var valid = /[\|\'\"\+\*\/\%\^\=\\\!\&\:\;\~\`\#\<\>\$]+/;
	if (isEMail) {
		valid = /[\|\'\"\+\*\/\%\^\=\\\!\&\:\;\~\`\#\<\>\$]+/;
	} else if (isCheckSpace) {
		valid = /[\|\'\"\+\*\/\%\^\=\\\!\&\:\;\~\`\#\<\>\$\@]+/;
	}
	if (isCheckSpace) {
		valid = /[\|\'\"\+\*\/\%\^\=\\\!\&\:\;\~\`\#\<\>\s\$]+/;
	}
	if (isEasy && isCheckSpace) {
		valid = /[\|\'\"\+\/\^\\\!\~\<\>\s\$]+/;
	} else if (isEasy) {
		valid = /[\|\'\"\+\/\^\\\!\~\<\>\$]+/;
	} else if (isDate) {
		valid = /[\|\'\"\+\*\/\%\^\=\\\!\&\;\~\`\#\<\>\$]+/;
	}
	if (isFilterWhy) {
		valid = /[\?\|\"\'\+\*\/\%\^\=\\\!\:\;\~\`\#\<\>\$]+/
	}
	return (valid.test(ui));
}

function orgCheckSymbols(ui, isEasy) {
	var valid = /[\？\?\|\'\"\+\*\/\%\^\=\\\!\&\:\;\~\`\#\<\>\$]+/;
	if (isEasy) {
		valid = /[\？\，\?\,\|\'\"\+\/\^\\\!\~\<\>\$]+/;
	}
	return (valid.test(ui));
}

function trim(str) {//删除左右两端的空格
	return str.replace(/(^\s*)|(\s*$)/g, "");
}

/**
 * E-mail值检测
 * @param {Object} name
 */
function isMailAddress(name) {
	if (name == '')
		return true;
	i = name.indexOf("@");
	j = name.lastIndexOf("@");
	if (i == -1)
		return false;
	if (i != j)
		return false;
	if (i == name.length)
		return false;
	return true;
}

/**
 * @description 匹配URL地址
 * @param {} url
 * @author mengq
 * @date 2014-2-26
 */
function isURLAddress(url) {
	var urlreg = /^((https|http|ftp|rtsp|mms)?:\/\/)+[A-Za-z0-9]+\.[A-Za-z0-9]+[\/=\?%\-&_~`@[\]\':+!]*([^<>\"\"])*$/;
	if (!urlreg.test(url)) {
		return false;
	} else {
		return true;
	}
}

function getUrlParam(url, name) {
	var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)", "i");
	var r = url.substr(1).match(reg);  //匹配目标参数
	if (r != null) return unescape(r[2]);
	return null; //返回参数值

}

function getSidValue() {
	var sidvalue = "";
	if (window.sid) {
		if (typeof (sid) == "object") {
			sidvalue = sid.value;
			if (sidvalue == null) {
				sidvalue = sid[0].value;
			}
		} else {
			sidvalue = sid;
		}
	}
	sidvalue = sidvalue == "" ? $("#sid").val() : sidvalue;
	return sidvalue;
}

//快速部署
function deployFunction(url, isParentOpen, appId, categoryName, processDefId) {
	var deployUrl = getUrlParam(url, "url");
	var url = decodeURIComponent(url);
	var functionName = getUrlParam(url, "functionName");
	var sidvalue = getSidValue();
	var params = {
		url: encodeURIComponent(deployUrl),
		functionName: encodeURIComponent(functionName)
	};
	var urlReq = './jd?sid=' + sidvalue + '&cmd=CONSOLE_COMMON_NAVIGATION_CHARGE_DEPLOY_TYPE';
	awsui.ajax.post(urlReq, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			if (responseObject.data.type == "custom") {
				var customUrl = './w?sid=' + sidvalue + '&cmd=CONSOLE_COMMON_NAVIGATION_DESIGN_DEPLOY_OPEN&url=' + encodeURIComponent(deployUrl) + "&functionName=" + encodeURIComponent(functionName) + "&isParentOpen=" + isParentOpen;
				if (typeof (processDefId) != "undefined") {
					customUrl += "&processDefId=" + processDefId;
				}
				deployFunctionOld(customUrl, isParentOpen);
			} else {
				//url = url.replace("CONSOLE_COMMON_NAVIGATION_DESIGN_DEPLOY_OPEN","CONSOLE_COMMON_NAVIGATION_PREV_DEPLOY");
				//url =encodeURIComponent(url);
				var url = './w?sid=' + sidvalue + '&cmd=CONSOLE_COMMON_NAVIGATION_PREV_DEPLOY&url=' + encodeURIComponent(deployUrl) + "&functionName=" + encodeURIComponent(functionName) + "&isParentOpen=" + isParentOpen;
				if (appId != undefined && appId != null && appId != "") {
					url += "&appId=" + appId;
				}
				if (categoryName != undefined && categoryName != null && categoryName != "") {
					url += "&categoryName=" + encodeURIComponent(categoryName);
				}
				if (typeof (processDefId) != "undefined") {
					url += "&processDefId=" + processDefId;
				}
				//one key
				var frmd = isParentOpen ? parent.FrmDialog : FrmDialog;
				frmd.open({
					title: 快速部署,
					width: 800,
					height: 390,
					id: "deployPrev",
					closable: false,
					buttons: [{
						text: "取消",
						handler: function () {
							frmd.get("deployPrev").close();
						}
					}]
				}, url, {}, "deployPrev");
			}
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}


//快速部署
function deployFunctionOld(url, isParentOpen, isdeployed) {
	var frmd = isParentOpen ? parent.FrmDialog : FrmDialog;
	var deployText = 部署;
	if (typeof (isdeployed) != 'undefined' && isdeployed) {
		deployText = 确定;
	}
	frmd.open({
		title: 快速部署,
		width: 800,
		height: 390,
		id: "deploy",
		closable: false,
		buttons: [{
			text: deployText,
			cls: "blue",
			handler: function () {
				frmd.get("deploy").win().deployFunction();
			}
		}, {
			text: 关闭,
			handler: function () {
				var funcId = frmd.get("deploy").$("#functionId").val();
				try {
					removeSecurity(funcId, "nav");
				} catch (e) {
					frmd.get("deploy").win().removeSecurity(funcId, "nav");
				}
				frmd.get("deploy").close();
			}
		}]
	}, url, {}, "deploy");
}

function enableAll(containerId) {
	if (containerId) {
		$("#" + containerId).find("button, .button, input[type='button']").removeAttr("disabled");
		$("#" + containerId).find("button, .button, input[type='button']").removeClass("disable");
	} else {
		$("button, .button, input[type='button']").removeAttr("disabled");
		$("button, .button, input[type='button']").removeClass("disable");
	}
}

function disableAll(containerId) {
	if (containerId && typeof (containerId) == "string") {
		$("#" + containerId).find("button, .button, input[type='button']").attr("disabled", "true");
		$("#" + containerId).find("button, .button, input[type='button']").addClass("disable");
	} else if (containerId) {
		$(containerId).find("button, .button, input[type='button']").attr("disabled", "true");
		$(containerId).find("button, .button, input[type='button']").addClass("disable");
	} else {
		$("button, .button, input[type='button']").attr("disabled", "true");
		$("button, .button, input[type='button']").addClass("disable");
	}
}

//授权
function addSec(id, type) {
	var sidvalue = "";
	if (window.sid) {
		if (typeof (sid) == "object") {
			sidvalue = sid.value;
			if (sidvalue == null) {
				sidvalue = sid[0].value;
			}
		} else {
			sidvalue = sid;
		}
	}
	sidvalue = sidvalue == "" ? $("#sid").val() : sidvalue;
	FrmDialog.open({
		title: 授权,
		closable: false,
		onClose: function () {
			var deploy9521 = parent.parent.openDeploy9521 || parent.openDeploy9521;
			if (deploy9521) {
				deploy9521.exec("toDisableBtn", false);
			}
		},
		width: 650,
		height: 400,
		buttons: [{
			text: 确定,
			cls: 'blue',
			model: false,
			handler: function () {
				disableAll();
				FrmDialog.get("security").win().saveSec();
			}
		}, {
			text: 关闭,
			handler: function () {
				FrmDialog.get("security").close();
			}
		}]
	}, "./w", {
		sid: sidvalue,
		cmd: "CLIENT_M_COMMON_SECURITYGROUP_ADD",
		id: id,
		permissionType: type
	}, "security");
}

//如果没有执行部署操作直接点击关闭，则删除已授权权限组
function removeSecurity(id, type) {
	var sidvalue;
	if (window.sid) {
		if (typeof (sid) == "object") {
			sidvalue = sid.value;
			if (sidvalue == null) {
				sidvalue = sid[0].value;
			}
		} else {
			sidvalue = sid;
		}
	}
	if (sidvalue == null || sidvalue == undefined) {
		sidvalue = $("#sid").val();
	}
	//删除权限
	awsui.ajax.request({
		type: "POST",
		url: "./jd",
		dataType: "json",
		data: {
			sid: sidvalue,
			cmd: "CLIENT_M_NAV_SECURITYGROUP_REMOVE",
			id: id,
			permissionType: type
		}
	});
}

/**
 * 去空格
 */
String.prototype.trim = function () {
	return this.replace(/(^\s*)|(\s*$)/g, "");
};
/**
 *去左空格
 */
String.prototype.ltrim = function () {
	return this.replace(/(^\s*)/g, "");
};
/**
 * 去右空格
 */
String.prototype.rtrim = function () {
	return this.replace(/(\s*$)/g, "");
};

/**
 *浏览器判断
 */

function getExplorer() {
	var explorer = window.navigator.userAgent;
	if (isIE()) {
		return "IE";
	}
	//firefox
	else if (explorer.indexOf("Firefox") >= 0) {
		return "Firefox";
	}
	//Chrome
	else if (explorer.indexOf("Chrome") >= 0) {
		return "Chrome";
	}
	//Opera
	else if (explorer.indexOf("Opera") >= 0) {
		return "Opera";
	}
	//Safari
	else if (explorer.indexOf("Safari") >= 0) {
		return "Safari";
	}
}

function isIE() {//ie?
	if (!!window.ActiveXObject || "ActiveXObject" in window)
		return true;
	else
		return false;
}

/**
 * 判断2个对象是否相等
 *
 * @param obj1
 * @param obj2
 * @returns {Boolean}
 */
function objEquals(obj1, obj2) {
	for (var i in obj1) {
		if (obj1.hasOwnProperty(i)) {
			if (!obj2.hasOwnProperty(i))
				return false;
			if (obj1[i] != obj2[i])
				return false;
		}
	}
	for (var i in obj2) {
		if (obj2.hasOwnProperty(i)) {
			if (!obj1.hasOwnProperty(i))
				return false;
			if (obj1[i] != obj2[i])
				return false;
		}
	}
	return true;
}

// 根据窗口宽按比获得对话框宽
function getWidthOfContentWin(factor, min) {
	if (factor == null) {
		factor = 0.7;
	}
	if (min == null) {
		min = 650;
	}
	var w = $(window).width() * factor;
	return w > min ? w : min;
}

//根据窗口高按比获得对话框宽
function getHeightOfContentWin(factor, min) {
	if (factor == null) {
		factor = 0.7;
	}
	if (min == null) {
		min = 380;
	}
	var h = $(window).height() * factor;
	return h > min ? h : min;
}

//加千分位
function addComma(n) {
	n = n.toString();
	re = /(\d{1,3})(?=(\d{3})+(?:$|\.))/g;
	n1 = n.replace(re, "$1,");
	return n1;
}

//删除千分位
function removeComma(n) {
	var num = n + "";
	num = num.replace(new RegExp(",", "g"), "");
	if (/^[-+]?[0-9]+(\.[0-9]+)?$/.test(num)) {
		return num;
	} else {
		return n;
	}
}

/**
 * 导航气泡同步
 * @param {Object} sum  显示的数值
 * @param {Object} obj  调用页面能定位的主界面的对象
 */
function updateNavBubbleNum(sum, obj) {
	//var functionId=self.frameElement.getAttribute('functionid');
	try {
		var functionId = obj.frameElement.getAttribute('functionid');
		var tile = obj.parent.$("div[func_id='" + functionId + "']");
		if (tile.length > 0) {
			if (0 < sum && sum < 99) {
				tile.find(".nav-area-tile").css("display", "block");
				tile.find(".nav-area-tile").html(sum);
			} else if (sum == undefined || sum == 0) {
				tile.find(".nav-area-tile").css("display", "none");
			} else if (sum > 99) {
				tile.find(".nav-area-tile").css("right", "3px");
				tile.find(".nav-area-tile").html('99<span class="nav-area-tile-add">+</span>');
			}
		}
	} catch (e) {
	}
}

/*
* 屏蔽鼠标右键 ctrl+P ctrl+R F5键*/
function forbideKeys() {
	// document.onkeydown = function (event) {
	// 	var e = event || window.event;
	// 	var keyCode = e.keyCode || e.which;
	// 	try {
	// 		if ((keyCode == 116) || (e.ctrlKey && keyCode == 82) || (e.ctrlKey && keyCode == 80)) {// F5 ctrl+r ctrl+p
	// 			event.returnvalue = false;
	// 			return false;
	// 		}
	// 	} catch (e) {
	// 	}
	// }
	// document.onmousedown = function (e) {
	// 	if (3 == e.which) {//鼠标右键
	// 		event.returnvalue = false;
	// 	}
	// }
}

forbideKeys();//初始化运行
/*替换所有非数字格式的字符支持小数和负数*/
function AWSFilterNumber(val) {
	if (val == null) {
		return;
	}
	var numPointFlag = false;
	var numberVal = val;
	val = val.replace("-.", "-");
	numberVal = val.replace(/\D/g, function (d, s) {
		if (d == "-") {
			return s == 0 ? "-" : ""
		}
		if (d == "." && s > 0 && numPointFlag === false) {
			numPointFlag = true;
			return ".";
		}
		return ""
	});
	return numberVal
}


/*
  *   四舍五入转换数值
  *  num 数值
  *  cent  保留位数
  *  isThousand 是否启用千分位
  *
 */
function numberFormatUtilFunction(num, cent, isThousand) {
	num = num.toString().replace(/\$|\,/g, '');
	if (isNaN(num))
		num = "0";
	// 获取符号(正/负数)
	sign = (num == (num = Math.abs(num)));
	num = Math.floor(num * Math.pow(10, cent) + 0.50000000001); // 把指定的小数位先转换成整数.多余的小数位四舍五入
	cents = num % Math.pow(10, cent);       // 求出小数位数值
	num = Math.floor(num / Math.pow(10, cent)).toString();  // 求出整数位数值
	cents = cents.toString();        // 把小数位转换成字符串,以便求小数位长度
	// 补足小数位到指定的位数
	while (cents.length < cent)
		cents = "0" + cents;
	if (isThousand) {
		// 对整数部分进行千分位格式化.
		for (var i = 0; i < Math.floor((num.length - (1 + i)) / 3); i++)
			num = num.substring(0, num.length - (4 * i + 3)) + ',' + num.substring(num.length - (4 * i + 3));
	}
	if (cent > 0)
		return (((sign) ? '' : '-') + num + '.' + cents);
	else
		return (((sign) ? '' : '-') + num);
}

function getTimeZoneOffset() {
	var d = new Date();
	var offset = -d.getTimezoneOffset();
	return (offset > 0 ? '+' : '') + offset / 60;
}

function getUTCString() {
	var d = new Date();
	var s = d.toTimeString();
	if (s.indexOf("GMT") > -1 && s.indexOf("(") > -1) {
		var utc = s.substring(s.indexOf("GMT") + 3, s.indexOf("("));
		return $.trim(utc);
	}
	return "+0800";
}

function getZonedDateTime() {
	var i = 8;
	if (window.userZoneOffset) {
		i = userZoneOffset;
	}
	//参数i为时区值数字，比如北京为东八区则输进8,西5输入-5
	if (typeof i !== 'number') return;
	var d = new Date();
	//得到1970年一月一日到现在的秒数
	var len = d.getTime();
	//本地时间与GMT时间的时间偏移差
	var offset = d.getTimezoneOffset() * 60000;
	//得到现在的格林尼治时间
	var utcTime = len + offset;
	return new Date(utcTime + 3600000 * i);
}

function AWSZoneTimeHandle() {
	var scriptStr = "var thisdate = Date;\n" +
		"Date = function(){\n" +
		"\tvar a = arguments;\n" +
		"\tif(a.length == 0){ return parent.getZonedDateTime();}\n" +
		"\tif(a.length == 1){ return new thisdate(a[0]);}\n" +
		"\tif(a.length == 2){ return new thisdate(a[0],a[1]);}\n" +
		"\tif(a.length == 3){ return new thisdate(a[0],a[1],a[2]);}\n" +
		"\tif(a.length == 4){ return new thisdate(a[0],a[1],a[2],a[3]);}\n" +
		"\tif(a.length == 5){ return new thisdate(a[0],a[1],a[2],a[3],a[4]);}\n" +
		"\tif(a.length == 6){ return new thisdate(a[0],a[1],a[2],a[3],a[4],a[5]);}\n" +
		"\tif(a.length == 7){ return new thisdate(a[0],a[1],a[2],a[3],a[4],a[5],a[6]);}\n" +
		"}\n";
	return scriptStr;
}

var upgradeServiceInfo = [
	{"id": "sec", "module": "权限组", "msg": "该功能帮助组织实现精准的权限控制，可针对权限、岗位、角色、群组进行授权"},
	{"id": "table", "module": "外部表结构", "msg": "该功能开放外部表结构"},
	{"id": "service", "module": "服务机器人", "msg": "该功能提供高级流程节点控件：系统任务、脚本任务及多种机器人服务"},
	{"id": "sql", "module": "高级数据", "msg": "该功能提供高级数据的读写能力，支持对内外部数据源的读取、引用、分析等操作"},
	{"id": "java", "module": "Java事件", "msg": "该功能提供开放的事件注册入口，可读取自定义Java事件列表"},
	{"id": "job", "module": "调度服务", "msg": "该功能提供JavaJob、SOAPJob、HTTPJob、SQLJob四种定时器类型，以此实现业务流程自动化场景"},
	{"id": "cc", "module": "连接服务", "msg": "该功能提供十余类技术适配器，打通组织业务数据孤岛"},
	{"id": 'limit', "module": "人数限制", "msg": "使用人数已超过版本配额，请升级服务规格或调整授权范围"},
	{"id": 'relation', "module": "关系图", "msg": "该功能查看应用间依赖和关联关系"}
];

function openUpgradeService(module, inDialog, layer) {
	// 现在外部调用的module是："权限组","外部表结构","服务机器人","高级数据","Java事件","调度服务","连接服务","自定义事件",
	// 如果能对应上，取现有的一个，否则使用id进行对应
	if (module == "SQL数据源") {//原来有个叫‘SQL数据源’的模块，现在改成‘高级数据’，外面调用不改了
		module = "高级数据";
	}
	var phone = '400-609-6909';
	var button = '<button  type="button" class="awsui-btn awsui-btn-blue awsui-btn-lg upgrade" >去升级</button>';
	if (!window.isDingDingAdmin) {
		button = '<button type="button" class="awsui-btn awsui-btn-blue awsui-btn-lg noticeadmin">联系管理员</button>';
	}
	//易鲸云WPS2B 升级引导弹窗二维码
	var WPS2B_Qrcode = "";
	if (window.isYijingWPS2B && !window.isYijingOfficial && !window.isYijingYunYiDa) {
		WPS2B_Qrcode = '<div style="position: absolute;left: 200px;top: 0;padding:10px;display:none;" class="awsui-dialog" id="WPS2BQrcode">' +
			'<div class="awsui-iconfont qrcode-close-btn" style="text-align:right;cursor: pointer;">&#xec7b;</div>' +
			'<div style="text-align:center;">' +
			'<span>请用微信扫码，添加专属顾问</span>' +
			'</div>' +
			'<div class="qrcode" style="width: 180px;height: 180px;background-position: center;background-repeat: no-repeat;background-origin: content-box;  background-size: contain;"></div>' +
			'</div>';

		button = '<button class="awsui-button awsui-button--primary noticeadviser" type="button" style="width: 30%;margin-right: 0;margin-top: 10px;height: 35px;border-radius: 5px;">' +
			'<span class="awsui-button-content">联系专属顾问</span>' +
			'</button>';

		phone = '';
	}

	var win = window;
	if (inDialog) {
		win = parent;
		if (layer == 2) {
			win = parent.parent;
		}
	}
	var msg = "";
	for (var i = 0; i < upgradeServiceInfo.length; i++) {
		if (upgradeServiceInfo[i].module == module || upgradeServiceInfo[i].id == module) {
			msg = upgradeServiceInfo[i].msg;
			module = upgradeServiceInfo[i].module;
			break;
		}
	}
	if (win.$("#dialog-upgrade-service").length > 0) {
		win.$("#dialog-upgrade-service").remove();
	}
	var subStr = "<div style='color: #999;font-size:14px;text-align: center;'>当前版本不支持【" + module + "】，升级服务可解锁</div>";
	if (upgradeServiceInfo[i].id == "limit") {
		subStr = "";
	}
	win.$("body").append(" <div  class=\"awsui-size-x-large awsui-hide\" id=\"dialog-upgrade-service\" style='font-size:14px；font-color:#'>\n" +
		WPS2B_Qrcode+
		"<div style='height:100px;text-align:center;padding-top:20px;'><i style='font-size:80px;color:#f3f0f0;' class=\"awsui-iconfont\">&#xe9d7;</i><div style='color:#d7d7d7;font-size:13px'>" + phone + "</div></div>" +
		subStr +
		"<div style='padding:0 30px;color: #999;font-size:14px;text-align: center;margin-top:10px;'>" + msg + "</div>" +
		"<div style='color: #999;font-size:14px;text-align: center;margin-top:35px;'>" + button + "</div>" +
		"<div style='font-size:14px;text-align: center;margin-top:5px;'><button type=\"button\"  class=\"awsui-btn awsui-btn-lg giveup\" onclick='$(\"#dialog-upgrade-service\").dialog(\"close\");'>下次再说</button></div>" +
		" </div>");
	win.$("#dialog-upgrade-service").dialog({
		model: true,
		width: 580,
		height: 330
	});
	win.$("#dialog-upgrade-service .dlg-title,#dialog-upgrade-service .awsui-public-box-close").hide();
	win.$("#dialog-upgrade-service .dlg-content").css("border", "0px solid rgb(233, 233, 233)");
	win.$("#dialog-upgrade-service .dlg-content .awsui-btn").css("padding", "0 61px");
	win.$("#dialog-upgrade-service .dlg-content .awsui-btn.giveup").css("border", "0px solid rgb(233, 233, 233)");
	win.$("#dialog-upgrade-service .dlg-content .awsui-btn.giveup").css("color", "#ccc");

	//添加易鲸云AWS2B升级引导样式
	win.$("#dialog-upgrade-service .dlg-content .qrcode").css("background-image", 'url("../commons/img/WPS2B/noticeadviser.png")');
	win.$("#dialog-upgrade-service .dlg-content .awsui-button.awsui-button--primary").css("background", '#4492fb');
	win.$("#dialog-upgrade-service .dlg-content .awsui-button.awsui-button--primary").css("border-color", '#4492fb');
	win.$("#dialog-upgrade-service .dlg-content .awsui-button.awsui-button--primary").css("color", '#ffffff');

	//升级
	win.$("#dialog-upgrade-service .dlg-content .awsui-btn.upgrade").on("click", function () {
		var url = "https://h5.dingtalk.com/open-market/skuDetail.html?dd_share=false&showmenu=false&bizCode=isv&goodsCode=DD_GOODS-101001048203&funnelsource=dingdingda&ddtab=true";
		try {
			top.window.location.href = url;
			return
		} catch (e) {
		}
		try {
			window.location.href = url;
			return
		} catch (e) {
		}
	});
	var sidTemp = "";
	if (win.$("#sid").length > 0) {
		sidTemp = win.$("#sid").val();
	} else if (win.$("input[name='sid']").length > 0) {
		sidTemp = win.$("input[name='sid']").val();
	} else if (win.$("#sessionId").length > 0) {
		sidTemp = win.$("#sessionId").val();
	} else if (win.sessionId) {
		sidTemp = win.sessionId;
	} else {
		sidTemp = window.sid ? window.sid : window.sessionId;
	}
	//通知管理员
	win.$("#dialog-upgrade-service .dlg-content .awsui-btn.noticeadmin").off("click").on("click", function () {
		// $(this).attr("disabled", "disabled");
		awsui.ajax.request({
			url: './jd',
			method: 'POST',
			dataType: "json",
			data: {
				sid: sidTemp,
				cmd: 'CLIENT_M_BIZMODE_DINGDINGDA_SEND_MSG',
			},
			ok: function (r) {
				// $("#dialog-upgrade-service .dlg-content .awsui-btn.noticeadmin").removeAttr("disabled");
				if (r.result == 'ok') {
					win.$.simpleAlert("发送成功", 'ok');
				}
			},
			err: function () {
			}
		});
	});
	//联系专属顾问
	win.$("#dialog-upgrade-service .dlg-content .awsui-button.noticeadviser").off("click").on("click", function () {
		win.$("#dialog-upgrade-service .dlg-content #WPS2BQrcode").css("display", 'block');
		//设置弹窗功能
	});
	win.$("#dialog-upgrade-service .dlg-content .qrcode-close-btn").off("click").on("click", function () {
		win.$("#dialog-upgrade-service .dlg-content #WPS2BQrcode").hide();
		//设置弹窗功能
	});
}