$(document).ready(function () {
	var backEditor;
	initPop();
	rule = rule != "" ? JSON.parse(unescape(rule)) : rule;
	initComboxConfig(rule.type, rule, javaEventInterface);
	initeditui();
	var func = "";
	if (rule != "" && rule.cmconfig != null) {
		func = rule.cmconfig.func;
	}
	$("#eventscript").val(func);
	$("#awsui-tabs div[index='custom']").on("click.customOnce", function () {
		initCustom(func);
	});
	//附加设置
	var dstype = parent.$("input[name='dataSourceType']:checked").val();
	if (dstype == "sql") {
		$("#javaMust").show();
	}
	var opt1 = $("#dictkey").find("option");
	if ($("#key").val() != "") {
		$("#dictkey").val($("#key").val()).trigger("change");
		UIUtil.getFieldData(parent.$("#appId").val(), $("#key").val(), rule.dictkeyField);
	} else if (opt1.length > 0) {
		UIUtil.getFieldData(parent.$("#appId").val(), opt1.eq(0).val(), rule.dictkeyField);
	}
	if (rule.selecttype == 'KEYDICT') {
	 	$("#dkFieldS").val(rule.dkFieldS).trigger("change");
 		$("#dkFieldValue").val(rule.dkFieldValue).trigger("change");
	 }
	$("#dkFieldValue").removeAttr("title");
});

function getDisplayUpdateValue(rowData) {
	var radioValues = document.getElementsByName('upType');
	var json = {};
	var data = parent.grid.awsGrid("option").dataModel.data;
	var rowData = data[rowIndx];
	var length = rowData["COLUMN_LENGTH"];
	json["type"] = $('#UI').val();
	if (json["type"] == "tx") {
		json["required"] = $("#allowNull").prop("checked");
		json["length"] = $("#maxLength").val();
		if (json["length"] != "") {
			if (json["length"] == "0" || !/^[1-9][0-9]*$/.test(json["length"])) {
				$.simpleAlert("[" + 允许最大长度 + "]" + 需要输入正整数, "info", 2000);
				$("#awsui-tabs div[index='editui']").click();
				return;
			}
			if (parseInt(length, 10) < parseInt(json["length"], 10)) {
				$.simpleAlert("[" + 允许最大长度 + "]" + 可设置最大长度为 + " " + length, "info", 2000);
				$("#awsui-tabs div[index='editui']").click();
				return;
			}
		}
	} else if (json["type"] == "date") {
		json["required"] = $("#allowNull").prop("checked");
		json["fmtdate"] = $("#fmtdate").val();
	} else if (json["type"] == "val") {
		json["required"] = $("#allowNull").prop("checked");
		json["length"] = $("#maxLength").val();
		json["fmtnum"] = $("#fmtnum").val();
		if (json["length"] != "") {
			if (json["length"] == "0" || !/^[1-9][0-9]*$/.test(json["length"])) {
				$.simpleAlert("[" + 允许最大长度 + "]" + 需要输入正整数, "info", 2000);
				$("#awsui-tabs div[index='editui']").click();
				return;
			}
			if (parseInt(length, 10) < parseInt(json["length"], 10)) {
				$.simpleAlert("[" + 允许最大长度 + "]" + 可设置最大长度为 + " " + length, "info", 2000);
				$("#awsui-tabs div[index='editui']").click();
				return;
			}
		}
		if (json["fmtnum"] != "") {
			if (json["fmtnum"] == "0" || !/^[1-9][0-9]*$/.test(json["fmtnum"])) {
				$.simpleAlert("[" + 保留小数位 + "]" + 需要输入正整数, "info", 2000);
				$("#awsui-tabs div[index='editui']").click();
				return;
			}
		}
	} else if (json["type"] == "sel") {
		json["required"] = $("#allowNull").prop("checked");
		for (var i = 0; i < radioValues.length; i++) {
			if (radioValues[i].checked == true) {
				if (radioValues[i].value == SQL数据) {
					var sqlget = $('#AWS_COMBOX_SQLGET').val();
					var sqlshow = $('#AWS_COMBOX_SQLSHOW').val();
					var sqlselect = $('#AWS_COMBOX_SQLSELECT').val();
					if (sqlshow.trim() == "") {
						$.simpleAlert("[" + 显示字段 + "]" + 不允许为空, "info", 2000, {
							model: true
						});
						$("#awsui-tabs div[index='editui']").click();
						return false;
					}
					if (sqlget.trim() == "") {
						$.simpleAlert("[" + 取值字段 + "]" + 不允许为空, "info", 2000, {
							model: true
						});
						$("#awsui-tabs div[index='editui']").click();
						return false;
					}
					if (sqlselect.trim() == "") {
						$.simpleAlert("[" + SQL语句 + "]" + 不允许为空, "info", 2000, {
							model: true
						});
						$("#awsui-tabs div[index='editui']").click();
						return false;
					}
					json["selecttype"] = "sql";
					json["sqlget"] = sqlget;
					json["sqlshow"] = sqlshow;
					json["sqlselect"] = sqlselect;
					json["dbsource"] = $('#DBSOURCE').val();
				} else if (radioValues[i].value == 'KEYDICT') {
					json["selecttype"] = "KEYDICT";
					if ($.trim($("#dictkey").val()) == "") {
						$.simpleAlert("[" + 配置 + "]" + 不允许为空, "info", 2000, {
							model: true
						});
						return false;
					}
					json["keydict"] = $("#dictkey").val();
					var dval = frmMain.dictkeyField.value;
					var dkfval = frmMain.dkFieldValue.value;
					if (dval != null && dval != "") {
						json["dictkeyField"] = frmMain.dictkeyField.value;
						json["dkFieldS"] = frmMain.dkFieldS.value;
						json["dkFieldValue"] = frmMain.dkFieldValue.value;
					} else {
						if (dkfval != "") {
							$.simpleAlert("[" + 数据过滤 + "]" + 信息配置不完整, "info", 2000, {
								model: true
							});
							return false;
						}
					}
				} else {
					json["selecttype"] = "cons";
					json["cons"] = $('#AWS_COMBOX_CONS').val();
				}
			}
		}
	}
	var javaface = $('#eventInterface').val().trim();
	var dstype = parent.$("input[name='dataSourceType']:checked").val();
	if (dstype == "sql" && javaface == "") {
		$.simpleAlert("[" + Java事件接口 + "]" + 不允许为空, "info", 2000);
		$("#awsui-tabs div[index='javaface']").click();
		return false;
	}
	if (javaface != "" && !checkClassLink(javaface)) {
		$.simpleAlert("[" + Java事件接口 + "]" + 格式不正确, "info", 2000);
		$("#awsui-tabs div[index='javaface']").click();
		return false;
	}
	//自定义
	var customvalue = javascriptEditor != null ? escape(javascriptEditor.getValue()) : $("#eventscript").val();
	if (customvalue != "") {
		var jsonCustom = {};
		jsonCustom["func"] = customvalue;
		json["cmconfig"] = jsonCustom;
	}
	rowData['COLUMN_UPSHOWRULE'] = json;
	rowData['COLUMN_UPSHOWRULECLASSNAME'] = $('#eventInterface').val();
	parent.FrmDialog.close();
}

// 对列表进行'显示'配置
function visableCombox(name) {
	try {
		var radio = document.getElementsByName(name);
		for (var i = 0; i < radio.length; i++) {
			if (radio[i].checked) {
				var returnTagValue = radio[i].value;
				// 这里得到单选按钮值
				if (returnTagValue == 常量参考) {
					consText.style.display = '';
					consTrea.style.display = '';
					sqlTrea.style.display = 'none';
					sel_tbodyKEYDICT.style.display = 'none';
				}
				if (returnTagValue ==  SQL数据) {
					sqlTrea.style.display = '';
					consText.style.display = 'none';
					consTrea.style.display = 'none';
					sel_tbodyKEYDICT.style.display = 'none';
					if(typeof (backEditor) !='undefined'){
						backEditor.setValue(backEditor.getValue());
					}else {
						backEditor = $("#AWS_COMBOX_SQLSELECT").awsfullsql({
							codeMirrorDef:{
								lineNumbers:false,
								theme:'eclipse'
							},
							fullSqlDef:{
								isFull:false
							}
						});
					}
				}
				if (returnTagValue == 'KEYDICT') {
					consText.style.display = 'none';
					consTrea.style.display = 'none';
					sqlTrea.style.display = 'none';
					sel_tbodyKEYDICT.style.display = '';
				}
			}
		}
	} catch (e) {
		$.simpleAlert(方法 + "：function visableRadio(name)\n" + e.description, "error", "no");
	}
}

String.prototype.replaceAll = function (s1, s2) {
	return this.replace(new RegExp(s1, "gm"), s2);
};

// 对列表进行初始化回填
function initComboxConfig(uitype, cb, javaeventinterface) {
	try {
		//如果多行，排版则只显示文本
		var data = parent.grid.awsGrid("option").dataModel.data;
		var rowData = data[rowIndx];
		if (rowData["BOTYPE"] == "AWSUI.Textarea" || rowData["BOTYPE"] == "AWSUI.HTMLEditor") {
			$("#UI").find("option").each(function () {
				var va = $(this).attr("value");
				if (va == "date" || va == "val" || va == "sel") {
					$(this).remove();
				}
			});
		}
		if (uitype != "" && uitype != null) {
			//$("#UI").customSelect(uitype);
			$("#UI").val(uitype);
		}
		if (cb == "") {
			//$("#UI").customSelect("rd");
			$("#UI").val("rd");
			$("#eventInterface").val(javaeventinterface);
			return false;
		}
		if (cb.type == "sel") {
			if (cb.required) {
				$("#allowNull").check("checked");
			} else {
				$("#allowNull").check("uncheck");
			}
			if (cb.selecttype == 'sql') {
				sqlTrea.style.display = '';
				$("#radio2").check("option", "checked", true);
				frmMain.AWS_COMBOX_SQLSELECT.value = cb.sqlselect;
				frmMain.AWS_COMBOX_SQLSHOW.value = cb.sqlshow;
				frmMain.AWS_COMBOX_SQLGET.value = cb.sqlget;
				$("#DBSOURCE").customSelect(cb.dbsource);
				if(typeof (backEditor) =='undefined'){
					backEditor = $("#AWS_COMBOX_SQLSELECT").awsfullsql({
						codeMirrorDef:{
							lineNumbers:false,
							theme:'eclipse'
						},
						fullSqlDef:{
							isFull:false
						}
					});
				}
				
				
			} else if (cb.selecttype == 'KEYDICT') {
				$("#radio3").check("option", "checked", true);
				$("#dkFieldS").customSelect(cb.dkFieldS);
				$("#dkFieldValue").val(cb.dkFieldValue);
			} else {
				frmMain.AWS_COMBOX_CONS.value = cb.cons;
				$("#radio1").check("option", "checked", true);
				consText.style.display = '';
				consTrea.style.display = '';
			}
		} else if (cb.type == "val") {
			if (cb.required) {
				$("#allowNull").check("checked");
			} else {
				$("#allowNull").check("uncheck");
			}
			$("#maxLength").val(cb.length);
			$("#fmtnum").val(cb.fmtnum);
		} else if (cb.type == "date") {
			if (cb.required) {
				$("#allowNull").check("checked");
			} else {
				$("#allowNull").check("uncheck");
			}
			$("#maxLength").val(cb.length);
			//$("#fmtdate").customSelect(cb.fmtdate);
			$("#fmtdate").val(cb.fmtdate);
		} else if (cb.type == "tx") {
			if (cb.required) {
				$("#allowNull").check("checked");
			} else {
				$("#allowNull").check("uncheck");
			}
			$("#maxLength").val(cb.length);
		}
		if(typeof (backEditor) !='undefined'&&typeof (backEditor) =='object'){
			backEditor.setValue(cb.sqlselect);
		}
		$("#eventInterface").val(javaeventinterface);
	} catch (e) {
		$.simpleAlert(方法 + "：function initComboxConfig(name)\n" + e.description, "error", "no");
	}
}

function storeCaret(textEl) {
	if (textEl.createTextRange)
		textEl.caretPos = document.selection.createRange().duplicate();
}

function insertAtCaret(textEl, text) {
	if (textEl.createTextRange && textEl.caretPos) {
		var caretPos = textEl.caretPos;
		caretPos.text = caretPos.text.charAt(caretPos.text.length - 1) == ' ' ? text + ' ' : text;
	} else
		textEl.value = text;
}

// 对列表进行配置
function creatComboxConfig(cbType, cbId) {
	try {
		if (cbType == '0') {
			var inputValue = document.getElementById(cbId).value;
			if (inputValue.length == 0) {
				$.simpleAlert(请填写配置信息, "info", 2000);
				return false;
			}
			frmMain.displayUpEditor.value = inputValue;
		} else if (cbType == '1') {
			var inputValue = 'SQL>' + document.getElementById('AWS_COMBOX_SQLGET').value + '|' + document.getElementById('AWS_COMBOX_SQLSHOW').value + '|' + document.getElementById('AWS_COMBOX_SQLSELECT').value;
			frmMain.displayUpEditor.value = inputValue;
		}
	} catch (e) {
		$.simpleAlert(方法 + "：function creatComboxConfig(name)\n" + e.description, "error", "no");
	}
}

//根据UI组件隐藏参考值
function isHiddenReferenceValue() {
	var uival = $("#UI").val();
	//下拉列表配置
	if (uival != "sel") {
		$("#UIReferenceValue").hide();
		$("#AWS_RADIOTR").hide();
	} else {
		$("#UIReferenceValue").show();
		$("#AWS_RADIOTR").show();
	}
	//允许为空
	if (uival == "rd") {
		$("#allowNullDiv").hide();
	} else {
		$("#allowNullDiv").show();
	}
	//长度
	if (uival == "tx" || uival == "val") {
		$("#maxLengthDiv").show();
	} else {
		$("#maxLengthDiv").hide();
	}
	//日期格式
	if (uival == "date") {
		$("#dateDiv").show();
	} else {
		$("#dateDiv").hide();
	}
	//数值格式
	if (uival == "val") {
		$("#numDiv").show();
	} else {
		$("#numDiv").hide();
	}
}

//接口提示信息
function showUseInfo() {
	var auto = parent.autoWinSize();
	parent.$("#showUseInfo").dialog({
		height: auto.height,
		width: auto.width,
		buttons: [{
			text: 秒懂,
			cls: "blue",
			handler: parent.closeShowInfo
		}],
		model: false
	});
	parent.$("#content").css({
		height: auto.height - 111,
		padding: "11px"
	});
	parent.$("#showUseInfo").find(".dlg-close").unbind("click").bind("click", parent.closeShowInfo);
}

function initPop() {
	var navtab;
	navtab = awsui.tabs.init($("#awsui-tabs"), {
		contentPanel: $("#awsui-tabs-content"),
		height: 30,
		onClick: function (obj) {
			if (obj.index == "editui") {
				navtab.focusTab(navtab.getTabFirst());
				$("#customdiv").hide();
				$("#javafacediv").hide();
				$("#edituidiv").show();
			} else if (obj.index == "javaface") {
				navtab.focusTab(navtab.getTabItem("javaface"));
				$("#customdiv").hide();
				$("#edituidiv").hide();
				$("#javafacediv").show();
			} else {
				navtab.focusTab(navtab.getTabLast());
				$("#javafacediv").hide();
				$("#edituidiv").hide();
				$("#customdiv").show();
			}
		},
		noborder: false
	});
	var setting = {
		item: {
			index: "editui",
			title: "UI" + 组件
		},
		close: false
	};
	var setting2 = {
		item: {
			index: "javaface",
			title: Java事件接口
		},
		close: false
	};
	var setting3 = {
		item: {
			index: "custom",
			title: 自定义规则
		},
		close: false
	};
	navtab.addTab(setting);
	navtab.addTab(setting2);
	navtab.addTab(setting3);
	var obj = navtab.getTabFirst();
	navtab.focusTab(obj);
	$("#awsui-tabs-content").css({
		height: $(window).height() - $("#awsui-tabs").height(),
		"overflow": "auto"
	});
}

function initeditui() {
	isHiddenReferenceValue();
	visableCombox('upType');
	$("#AWS_COMBOX_CONS").atFormula({
		sid: frmMain.sid.value,
		height: 100
	});
	$("#AWS_COMBOX_SQLSELECT").atFormula({
		sid: frmMain.sid.value,
		height: 100
	});
	$("#AWS_COMBOX_SQLSHOW").atFormula({
		sid: frmMain.sid.value
	});
	$("#AWS_COMBOX_SQLGET").atFormula({
		sid: frmMain.sid.value
	});
	$("#radio1").on("ifChecked", function () {
		visableCombox('upType');
		changeSelectW();
	});
	$("#radio2").on("ifClicked", function () {
		var oldId = $("#AWS_RADIOTR .awsui-radio:checked").attr("id");
		if(window.isDingDingDaRuntime){
			openUpgradeService("SQL数据源",true);
			setTimeout(function(){
				$("#"+oldId).check("check");
			},50);
			return false;
		}
		visableCombox('upType');
		changeSelectW();
	});
	$("#radio3").on("ifChecked", function () {
		visableCombox('upType');
		changeSelectW();
	});
	changeSelectW();
	//设置默认的校验参数
	var data = parent.grid.awsGrid("option").dataModel.data;
	var rowData = data[rowIndx];
	var required = rowData["COLUMN_ISREQUIRED"];
	var length = rowData["COLUMN_LENGTH"];
	if (required == "1") {
		$("#allowNull").check("uncheck");
		$("#allowNull").check("disable");
	}
	if (length != "" && $("#maxLength").val() == "") {
		if (length.indexOf(",") > -1) {
			var temp = length.split(",");
			$("#maxLength").val(temp[0]);
			$("#fmtnum").val(temp[1]);
		} else {
			$("#maxLength").val(length);
		}
	}
	//日期不支持数值，数值不支持日期
	var dateType = rowData["COLUMN_DATATYPE"];
	if (dateType == "NUMBER") {
		$("#UI option[value='date']").remove();
	}
	if (dateType == "DATE") {
		$("#UI option[value='tx']").remove();
		$("#UI option[value='val']").remove();
		$("#fmtdate option[value='HH:mm:ss']").remove();
		$("#maxLengthDiv").remove();
	}
}

function changeSelectW(DICTKEY) {
	var select2Opt = {
		width: "100%"
	}
	$("#UI").select2(select2Opt);
	
	var uio = $("#UI");
	var widthpu = uio.parent().parent().outerWidth();
	//parent.fixedSelect(uio, widthpu + 8);
	/*
	var uio2 = $("#DBSOURCE");
	parent.fixedSelect(uio2, uio2.parent().parent().outerWidth() + 7);
	*/
	var select2Opt = {
		width: "100%"
	}
	$("#DBSOURCE").select2(select2Opt);
	var uio3 = $("#fmtdate");
	var select2Opt = {
		width: "100%",
		tags: true
	}
	uio3.select2(select2Opt);
	//parent.fixedSelect(uio3, widthpu + 8);
	//var sqlget = $('#AWS_COMBOX_SQLGET');
	//var sqlshow = $('#AWS_COMBOX_SQLSHOW');
	var sqlselect = $('#AWS_COMBOX_SQLSELECT');
	var baseWith = uio.width() - 65;
	//sqlget.width(baseWith);
	//sqlshow.width(baseWith);
	sqlselect.width(baseWith);
	$("#dictkey").select2({
		width: '100%'
	});
	$("#dkFieldS").select2({
		width: '100%'
	});
	
}

function initCustom(val) {
	initDwJavaScript({
		width: $("#awsui-tabs-content").width(),
		height: $("#awsui-tabs-content").height(),
		showInfo: showInfo,
		title: 修改规则 + "-" + 自定义规则
	});
	javascriptEditor.setValue(unescape(val));
	$("#awsui-tabs div[index='custom']").off("click.customOnce");
}

//检查类名是否合法
function checkClassLink(classNam) {
	classNam = $.trim(classNam);
	var classes = classNam.split(".");
	var exp = /^[A-Za-z\$]+.*/;
	var exp2 = /[~!@#%\^\&\*\(\)\-\=\{\}\[\]\+\\|:;"'<>,\.\/\?]/g;
	var isok = true;
	for (var i = 0; i < classes.length; i++) {
		if (!exp.test(classes[i]) || exp2.test(classes[i])) {
			isok = false;
			break;
		}
	}
	return isok;
}
