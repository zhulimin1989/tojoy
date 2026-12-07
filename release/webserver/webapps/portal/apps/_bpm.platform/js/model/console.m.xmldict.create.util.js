/**
 * 判断XML数据字典在dictionary文件夹下是否已存在
 * @param {} dictName
 */
function isDictionaryFileExists(dictName) {
	awsui.ajax.request({
		type : "POST",
		url : "./jd",
		data : {
			sid : frmMain.sid.value,
			cmd : "CONSOLE_M_XMLDICT_EDIT_FILEEXISTS",
			dictName : dictName,
			appId : frmMain.appId.value
		},
		dataType : "json",
		success : function(r) {
			return r.data.s;
		}
	});
}

/**
 *  新建一个有效的XML数据字典
 * @param {} btn
 * @param {} txt
 * @param {} type //新建按钮的位置
 * @return {Boolean}
 */
function dictEditNew(dictName, type) {
	var validationExpression = "^[a-zA-Z_\u4e00-\u9fa5][a-zA-Z_0-9\u4e00-\u9fa5]*$";
	var txt = dictName.trim();
	if (type == undefined)
		type = '';
	if (txt.length == '') {
		$.simpleAlert(XML数据字典不允许为空);
		return false;
	}
	if (!isChinese(txt)) {
		$.simpleAlert(字典名称不允许为中文);
		return false;
	}
	if (!isTrueName(txt.trim())) {
		$.simpleAlert(请输入合法字典名称);
		return false;
	}

	//XML数据字典名称校验
	if (txt.lastIndexOf('.') == -1) {
		txt += '.xml';
	} else {
		if (txt.substring(txt.lastIndexOf('.')) != '.xml' && txt.substring(txt.lastIndexOf('.')) != '.XML') {
			$.simpleAlert(非法的XML数据字典文件名称);
			return false;
		}
	}
	if (this.isDictionaryFileExists(txt) == 'true') {
		$.simpleAlert(txt + 数据字典已存在);
		return false;
	}
	awsui.ajax.request({
		type : "POST",
		url : "./jd",
		data : {
			sid : frmMain.sid.value,
			cmd : "CONSOLE_M_XMLDICT_EDIT_FILEOPERATE", //按钮操作
			dictName : txt,
			type : 'new',
			appId : frmMain.appId.value
		},
		dataType : "json",
		success : function(r) {
			if (r.msg == "failure") {
				$.simpleAlert(txt + " " + 数据字典已存在, "warning", 2000);
			} else {
				var htmlSrc = './w?sid=' + frmMain.sid.value + "&cmd=CONSOLE_M_XMLDICT_EDIT_WEB&type=" + frmMain.type.value + "&appId=" + frmMain.appId.value + "&dictName=" + dictName + ".xml&boId=" + frmMain.boId.value+"&isHiddenDataSource=false";
				try {
					parent.createViewTab(dictName, dictName, '', htmlSrc, dictName, true);
				} catch (e) {
					window.location = htmlSrc;
				}
				$.simpleAlert(r.msg, "ok", 2000);
			}
		}
	});
}

/**
 * 帐户中英文校验
 *
 * @param {}
 *            temps
 * @return {Boolean}
 */
function isChinese(temps) {
	var re = /[^\u4e00-\u9fa5]/;
	var str_array = new Array();
	for (var i = 0; i < temps.length; i++) {
		str_array[i] = temps.substring(i, i + 1);
	}
	for (var i = 0; i < str_array.length; i++) {
		var temp = str_array[i];
		if (!re.test(temp))
			return false;
	}
	return true;
}

//校验非字母开头的串为不正确的串
function isTrueName(s) {
	var patrn = /^[a-zA-Z]{1}([a-zA-Z0-9]|[._\s]){4,19}$/;
	if (!patrn.exec(s))
		return false;
	return true;
}
