var isVirtual = false;
$(document).ready(function () {
	try {
		parent.$("#id-awsui-win-frm-2013-frmshowRuleDialog").css("height", "99%");
	} catch (e) {
	}
	var backEditor;
	if (rule != "") {
		rule = JSON.parse(unescape(rule));
	}
	setIsVirtual();
	initPop();
	var isFocusTab = initComboxConfig(rule);
	initKeyValue();
	initDataFormat();
	var func = "";
	if (rule.cmconfig != null) {
		func = rule.cmconfig.func;
		if (!isFocusTab) {
			navtab.focusTab(navtab.getTabItem("custom"));
			showDomByType(4);
			isFocusTab = true;
			$("#eventscript").val(func);
			initCustom(func);
		} else {
			$("#eventscript").val(func);
			$("#awsui-tabs div[index='custom']").on("click.customOnce", function () {
				initCustom(func);
			});
		}
		if (isVirtual) {
			virhideDom();
		}
	} else {
		$("#eventscript").val(func);
		$("#awsui-tabs div[index='custom']").on("click.customOnce", function () {
			initCustom(func);
		});
	}
	// 特殊事件
	initSpecial();
});

function getDisplayValue(rowData) {
	var radioValues = document.getElementsByName('upType');
	var json = {};
	var isNull = true;
	for (var i = 0; i < radioValues.length; i++) {
		if (radioValues[i].checked == true) {
			if (radioValues[i].value == 'SQL') {
				if (isVirtual && $('#AWS_COMBOX_SQLSHOW').val() == '' && $('#AWS_COMBOX_SQLGET').val() == '' && $('#AWS_COMBOX_SQLSELECT').val() == '') {
					break;
				}
				json["type"] = "SQL";
				if (checkValueIsNull(显示字段, $('#AWS_COMBOX_SQLSHOW').val()))
					return false;
				json["sqlshow"] = $('#AWS_COMBOX_SQLSHOW').val();
				if (checkValueIsNull(取值字段, $('#AWS_COMBOX_SQLGET').val()))
					return false;
				json["sqlget"] = $('#AWS_COMBOX_SQLGET').val();
				if (checkValueIsNull(SQL语句, $('#AWS_COMBOX_SQLSELECT').val()))
					return false;
				json["sqlselect"] = $('#AWS_COMBOX_SQLSELECT').val();
				json["dbsource"] = $('#DBSOURCE').val();
				isNull = false;
			} else if (radioValues[i].value == 'FK') {
				if (isVirtual && $('#fkFieldName').val() == '' && $('#fkFieldName').val() == '' && $('#fkFieldName').val() == '' && $('#fkFieldName').val() == '') {
					break;
				}
				json["type"] = "linkforeignkey";
				if (checkValueIsNull(外键字段名, $('#fkFieldName').val()))
					return false;
				json["fkFieldName"] = $('#fkFieldName').val();
				if (checkValueIsNull(源表名, $('#pkTableName').val()))
					return false;
				json["pkTableName"] = $('#pkTableName').val();
				if (checkValueIsNull(源表主键字段名, $('#pkFieldName').val()))
					return false;
				json["pkFieldName"] = $('#pkFieldName').val();
				if (checkValueIsNull(源表外键字段名, $('#pkField').val()))
					return false;
				json["pkField"] = $('#pkField').val();
				isNull = false;
			} else if (radioValues[i].value == 'JSON') {
				json["type"] = "json";
				if (checkValueIsNull(数据源, $('#jsonDataSource').val()))
					return false;
				json["jsonDataSource"] = $('#jsonDataSource').val();
				json["jsonKey"] = $('#jsonKey').val();
				json["jsonValue"] = $('#jsonValue').val();
				json["jsonRoot"] = $('#jsonRoot').val();
				isNull = false;
			} else if (radioValues[i].value == 'ORG') {
				json["type"] = "org";
				if (checkValueIsNull(组织结构, $('#orgsel').val()))
					return false;
				json["orgtype"] = $('#orgsel').val();
				isNull = false;
			} else if (radioValues[i].value == 'KEYDICT') {
				json["type"] = "keydict";
				json["keydict"] = $('#dictkey').val();
				// json["dictkeyField"] = frmMain.dictkeyField.value;
				// json["dkFieldS"] = frmMain.dkFieldS.value;
				// json["dkFieldValue"] = frmMain.dkFieldValue.value;
				if (checkValueIsNull(配置, !$('#dictkey').val() ? "" : $('#dictkey').val()))
					return false;
				isNull = false;
			} else {
				var cons = $('#AWS_COMBOX_CONS').val();
				if (cons != "") {
					json["type"] = "NORMAL";
					json["cons"] = cons;
					isNull = false;
				}
			}
			break;
		}
	}
	// 数据校验
	var dftype = $("#dftype").val();
	if (dftype != "") {
		var jsonFormat = {};
		jsonFormat["dftype"] = dftype;
		jsonFormat["prefix"] = $("#prefix").val();
		jsonFormat["suffix"] = $("#suffix").val();
		jsonFormat["zeroHide"] = $("#zeroHide").prop("checked");
		if (dftype == "date") {
			var fmtdate = $("#fmtdate").val();
			if (fmtdate == "") {
				$.simpleAlert("[" + 转化格式 + "]" + 不允许为空, "info", 2000);
				$("#awsui-tabs div[index='dataformat']").click();
				return false;
			}
		}
		if (dftype == "num") {
			jsonFormat["fmtnum"] = $("#fmtnum").val();
		} else if (dftype == "percent" || dftype == "currency") {
			jsonFormat["fmtnum"] = $("#fmtcp").val();
		} else if (dftype == "unitConversion") {
			jsonFormat["unitScript"] = $("#unitScript").val();
			if (jsonFormat["unitScript"] == "") {
				$.simpleAlert("[" + 换算表达式 + "]" + 不允许为空, "info", 2000);
				$("#awsui-tabs div[index='dataformat']").click();
				return false;
			}
			jsonFormat["fmtuc"] = $("#fmtuc").val();
			jsonFormat["thousands"] = $("#thousands").prop("checked");
		}
		jsonFormat["fmtdatebase"] = dftype != "date" ? "" : $("#fmtdatebase").val();
		jsonFormat["fmtdate"] = dftype != "date" ? "" : $("#fmtdate").val();
		json["dfconfig"] = jsonFormat;
		isNull = false;
	}
	// ui组件
	var uitypeval = $("#uitype").val();
	if (uitypeval != "") {
		var jsonUi = {};
		jsonUi["uitype"] = uitypeval;
		jsonUi["blayout"] = $("#blayout").val();
		var b_names = $("#uimodeldiv input[name=b_name]");
		var b_reffuns = $("#uimodeldiv select[name=b_reffun]");
		var b_clss = $("#uimodeldiv input[name=b_cls]");
		var b_array = new Array();
		for (var i = 0; i < b_names.length; i++) {
			var obj = {};
			var b_name = b_names[i].value;
			var b_cls = b_clss[i].value;
			if (b_name == "") {
				$.simpleAlert(按钮列表中 + "[" + 名称 + "]" + 不允许为空, "info", 2000);
				$("#awsui-tabs div[index='uimodel']").click();
				return false;
			}
			if (/[<>'"]/g.test(b_name)) {
				$.simpleAlert(按钮列表中 + "[" + 名称 + "]" + 不允许填写特殊符号, "info", 2000);
				$("#awsui-tabs div[index='uimodel']").click();
				return false;
			}
			if (/[<>'"]/g.test(b_cls)) {
				$.simpleAlert(按钮列表中 + "[" + 样式 + "]" + 不允许填写特殊符号, "info", 2000);
				$("#awsui-tabs div[index='uimodel']").click();
				return false;
			}
			obj.name = b_name;
			obj.cls = b_clss[i].value;
			obj.reffun = b_reffuns[i].value;
			b_array.push(obj);
		}
		jsonUi["buttons"] = b_array;
		json["uiconfig"] = jsonUi;
		isNull = false;
	}
	// 自定义
	var customvalue = javascriptEditor != null ? escape(javascriptEditor.getValue()) : $("#eventscript").val();
	if (customvalue != "") {
		var jsonCustom = {};
		jsonCustom["func"] = customvalue;
		json["cmconfig"] = jsonCustom;
		isNull = false;
	}
	rowData["COLUMN_SHOWRULE"] = isNull ? "" : json;
	parent.FrmDialog.close();
	return rowData;
}

// 对列表进行显示配置
function visableCombox(name) {
	var radio = document.getElementsByName(name);
	for (var i = 0; i < radio.length; i++) {
		if (radio[i].checked) {
			var returnTagValue = radio[i].value;
			// 这里得到单选按钮值
			if (returnTagValue == 'NORMAL') {
				consText.style.display = '';
				consTrea.style.display = '';
				sqlTrea.style.display = 'none';
				ForeignKey.style.display = 'none';
				organization.style.display = 'none';
				keydictbody.style.display = 'none';
				json.style.display = 'none';
			}
			if (returnTagValue == 'SQL') {
				sqlTrea.style.display = '';
				consText.style.display = 'none';
				consTrea.style.display = 'none';
				ForeignKey.style.display = 'none';
				organization.style.display = 'none';
				keydictbody.style.display = 'none';
				json.style.display = 'none';
			}
			if (returnTagValue == 'FK') {
				sqlTrea.style.display = 'none';
				consText.style.display = 'none';
				consTrea.style.display = 'none';
				organization.style.display = 'none';
				keydictbody.style.display = 'none';
				json.style.display = 'none';
				ForeignKey.style.display = '';
			}
			if (returnTagValue == 'JSON') {
				sqlTrea.style.display = 'none';
				consText.style.display = 'none';
				consTrea.style.display = 'none';
				organization.style.display = 'none';
				keydictbody.style.display = 'none';
				ForeignKey.style.display = 'none';
				json.style.display = '';
			}
			if (returnTagValue == 'ORG') {
				sqlTrea.style.display = 'none';
				consText.style.display = 'none';
				consTrea.style.display = 'none';
				ForeignKey.style.display = 'none';
				keydictbody.style.display = 'none';
				organization.style.display = '';
				json.style.display = 'none';
			}
			if (returnTagValue == 'KEYDICT') {
				sqlTrea.style.display = 'none';
				consText.style.display = 'none';
				consTrea.style.display = 'none';
				ForeignKey.style.display = 'none';
				keydictbody.style.display = '';
				organization.style.display = 'none';
				json.style.display = 'none';
			}
		}
	}
}

// 对列表进行初始化回填
function initComboxConfig(cb) {
	var tableObj = $("#b_table");
	var isFocusTab = false;
	if (cb == "") {
		frmMain.AWS_COMBOX_CONS.value = cb;
		$("#upType1").check("option", "checked", true);
		consText.style.display = '';
		consTrea.style.display = '';
		tableObj.append(getBaseHtml(true, null));
		navtab.focusTab(navtab.getTabFirst());
		if (!isVirtual) {
			showDomByType(1);
		} else {
			showDomByType(2);
			virhideDom();
		}
		return false;
	}
	if (cb.dfconfig != null) {
		var dftype = cb.dfconfig.dftype;
		//$("#dftype").customSelect(dftype);
		$("#dftype").val(dftype);
		$("#prefix").val(cb.dfconfig.prefix);
		$("#suffix").val(cb.dfconfig.suffix);
		$("#zeroHide").check("option", "checked", cb.dfconfig.zeroHide);
		if (dftype == "num") {
			$("tr[name='dfdatediv']").hide();
			$("#dfnumdiv").show();
			$("#zeroHideTr").show();
			$("#dfcpdiv").hide();
			$("#dfucdiv").hide();
			$("#fmtnum").val(cb.dfconfig.fmtnum).trigger("change.select2");
		} else if (dftype == "percent" || dftype == "currency") {
			$("tr[name='dfdatediv']").hide();
			$("#dfnumdiv").hide();
			$("#dfcpdiv").show();
			$("#dfucdiv").hide();
			$("#fmtcp").val(cb.dfconfig.fmtnum).trigger("change.select2");
		} else if (dftype == "unitConversion") {
			$("#dfnumdiv").hide();
			$("#dfcpdiv").hide();
			$("#dfucdiv").show();
			$("tr[name='dfdatediv']").hide();
			$("#unitScript").val(cb.dfconfig.unitScript);
			$("#fmtuc").val(cb.dfconfig.fmtuc).trigger("change.select2");
			$("#thousands").check("option", "checked", cb.dfconfig.thousands);
		} else if (dftype == "date") {
			$("#dfnumdiv").hide();
			$("#dfcpdiv").hide();
			$("#dfucdiv").hide();
			$("tr[name='dfdatediv']").show();
			$("#fmtdatebase").val(cb.dfconfig.fmtdatebase);
			$("#fmtdate").val(cb.dfconfig.fmtdate);
		} else {
			$("#dfnumdiv").hide();
			$("#dfucdiv").hide();
			$("#dfcpdiv").hide();
			$("tr[name='dfdatediv']").hide();
		}
		if (!isFocusTab) {
			navtab.focusTab(navtab.getTabFirst());
			showDomByType(1);
			isFocusTab = true;
		}
	}
	if (cb.type != null) {
		if (cb.type == 'SQL') {
			sqlTrea.style.display = '';
			$("#upType2").check("option", "checked", true);
			frmMain.AWS_COMBOX_SQLSHOW.value = cb.sqlshow;
			frmMain.AWS_COMBOX_SQLGET.value = cb.sqlget;
			$("#DBSOURCE").customSelect(cb.dbsource);
			frmMain.AWS_COMBOX_SQLSELECT.value = cb.sqlselect;
		} else if (cb.type == 'linkforeignkey') {
			$("#upType3").check("option", "checked", true);
			frmMain.fkFieldName.value = cb.fkFieldName;
			frmMain.pkTableName.value = cb.pkTableName;
			frmMain.pkFieldName.value = cb.pkFieldName;
			frmMain.pkField.value = cb.pkField;
			sqlTrea.style.display = 'none';
			consText.style.display = 'none';
			consTrea.style.display = 'none';
			ForeignKey.style.display = '';
		} else if (cb.type == 'org') {
			$("#upType4").check("option", "checked", true);
			organization.style.display = '';
			$("#orgsel").customSelect(cb.orgtype);
		} else if (cb.type == 'keydict') {
			$("#upType5").check("option", "checked", true);
			keydictbody.style.display = '';
			if (cb.keydict != null && cb.keydict != "" && $("#dictkey option[value='" + cb.keydict + "']").length > 0) {
				$("#dictkey").customSelect(cb.keydict);
			}
			$("#dictkeyField").customSelect(cb.dictkeyField);
			$("#dkFieldS").customSelect(cb.dkFieldS);
			$("#dkFieldValue").val(cb.dkFieldValue);
		} else if (cb.type == 'json') {
			$("#upType31").check("option", "checked", true);
			json.style.display = '';
			$("#jsonDataSource").customSelect(cb.jsonDataSource);
			$("#jsonKey").val(cb.jsonKey);
			$("#jsonValue").val(cb.jsonValue);
			$("#jsonRoot").val(cb.jsonRoot);
		} else {
			frmMain.AWS_COMBOX_CONS.value = cb.cons;
			$("#upType1").check("option", "checked", true);
			consText.style.display = '';
			consTrea.style.display = '';
		}
		// 判断是否需要keyval
		if (isShowKeyVal) {
			if (!isFocusTab) {
				navtab.focusTab(navtab.getTabItem("keyvalue"));
				showDomByType(2);
				if (typeof (backEditor) != 'undefined') {
					try {
						backEditor.setValue(cb.sqlselect);
					} catch (e) {
					}
				}
				isFocusTab = true;
			}
		} else {
			navtab.focusTab(navtab.getTabFirst());
			showDomByType(1);
			changeSelectW();
		}
	} else {
		$("#upType1").check("option", "checked", true);
		consText.style.display = '';
		consTrea.style.display = '';
	}
	if (cb.uiconfig != null) {
		var uitype = cb.uiconfig.uitype;
		$("#uitype").val(uitype).trigger("change.select2");
		if (uitype == "buttons") {
			$("#blayouttr").show();
			$("#buttonstr").show();
			$("#blayout").val(cb.uiconfig.blayout).trigger("change.select2");
			var buttons = cb.uiconfig.buttons;
			if (buttons != null) {
				for (var i = 0; i < buttons.length; i++) {
					if (i == 0) {
						tableObj.append(getBaseHtml(true, buttons[i]));
					} else {
						tableObj.append(getBaseHtml(false, buttons[i]));
					}
				}
			} else {
				tableObj.append(getBaseHtml(true, null));
			}
		}
		if (!isFocusTab) {
			navtab.focusTab(navtab.getTabItem("uimodel"));
			showDomByType(3);
			isFocusTab = true;
		}
	} else {
		tableObj.append(getBaseHtml(true, null));
	}
	return isFocusTab;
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
	if (cbType == '0') {
		var inputValue = document.getElementById(cbId).value;
		if (inputValue.length == 0) {
			$.simpleAlert(请填写配置信息, "info", 2000);
			return false;
		}
		frmMain.displayEditor.value = inputValue;
	} else if (cbType == '1') {
		// SQL>COMPANYNAME:ID|select * from orgcompany
		var inputValue = 'SQL>' + document.getElementById('AWS_COMBOX_SQLGET').value + ':' + document.getElementById('AWS_COMBOX_SQLSHOW').value + '|' + document.getElementById('AWS_COMBOX_SQLSELECT').value;
		frmMain.displayEditor.value = inputValue;
	}
}

function showmsg(msg) {
	$.simpleAlert(msg, "info", 2000);
	$("#awsui-tabs div[index='keyvalue']").click();
}

var navtab;

function initPop() {
	navtab = awsui.tabs.init($("#awsui-tabs"), {
		contentPanel: $("#awsui-tabs-content"),
		height: 30,
		onClick: function (obj) {
			if (obj.index == "dataformat") {
				navtab.focusTab(navtab.getTabFirst());
				showDomByType(1);
				changeSelectW();
			} else if (obj.index == "keyvalue") {
				navtab.focusTab(navtab.getTabItem("keyvalue"));
				showDomByType(2);
				changeSelectW();
			} else if (obj.index == "uimodel") {
				navtab.focusTab(navtab.getTabItem("uimodel"));
				showDomByType(3);
			} else {
				navtab.focusTab(navtab.getTabLast());
				showDomByType(4);
			}
		},
		noborder: false
	});
	var setting = {
		item: {
			index: "dataformat",
			title: 数据格式化
		},
		close: false
	};
	var setting2 = {
		item: {
			index: "keyvalue",
			title: 数据映射
		},
		close: false
	};
	var setting3 = {
		item: {
			index: "uimodel",
			title: "UI" + 组件
		},
		close: false
	};
	var setting4 = {
		item: {
			index: "custom",
			title: 自定义规则
		},
		close: false
	};
	if (isVirtual) {
		navtab.addTab(setting2);
		navtab.addTab(setting3);
		virhideDom();
	} else {
		navtab.addTab(setting);
		if (!isValue) {
			//图表时value值不作数据映射
			navtab.addTab(setting2);
		}
	}
	if (parent.dwType != 2 && parent.echarts == null) {
		navtab.addTab(setting4);
	}
	$("#awsui-tabs-content").css({
		height: $(window).height() - $("#awsui-tabs").height(),
		"overflow": "auto"
	});
}

function initKeyValue() {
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
	$("#upType1").on("ifChecked", function () {
		visableCombox('upType');
	});
	$("#upType2").on("ifClicked", function () {
		var oldId = $("#AWS_RADIO .awsui-radio:checked").attr("id");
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
	$("#upType3").on("ifChecked", function () {
		visableCombox('upType');
	});
	$("#upType31").on("ifChecked", function () {
		visableCombox('upType');
		changeSelectW();
	});
	$("#upType4").on("ifChecked", function () {
		visableCombox('upType');
		changeSelectW();
	});
	$("#upType5").on("ifChecked", function () {
		visableCombox('upType');
		changeSelectW();
	});
}

var resultScript;

function initDataFormat() {
	if (this.result) {
		// 只渲染一次
		return;
	}
	this.result = true;
	var uio = $("#dftype");
	if (uio.is(":hidden")) {
		// 根据此元素设置宽度，如果隐藏则不渲染
		return;
	}
	var width = uio.parent().parent().outerWidth();
	//parent.fixedSelect(uio, width);
	var comboxwidth = width - 2;
	var optionnum = {
		placeholder: 请选择或输入数值格式,
		data: [{
			id: "#",
			text: 整数
		}, {
			id: "0.0",
			text: 保留一位小数
		}, {
			id: "0.00",
			text: 保留两位小数
		}]
	}
	$("#fmtnum").select2(optionnum);
	$("#fmtnum").val(rule.dfconfig != null && (rule.dfconfig.fmtnum != null && rule.dfconfig.fmtnum != "") ? rule.dfconfig.fmtnum : "#").trigger("change.select2");
	$("#fmtcp").select2();
	$("#fmtuc").select2();
	var optiondatabase = {
		placeholder: 请选择或输入数值格式,
		tags: true,
	}
	optiondatabase.data = ["yyyy-MM-dd", "yyyy-MM-dd HH:mm:ss", "yyyy/MM/dd", "yyyy/MM/dd HH:mm:ss", "yyyy年MM月dd日", "yyyy年MM月dd日HH时mm分ss秒"];
	/*
	 * var d = new Date(); optiondatabase.data = [{ value : "yyyy-MM-dd", text : d.format("yyyy-MM-dd") }, { value :
	 * "yyyy-MM-dd HH:mm:ss", text : d.format("yyyy-MM-dd hh:mm:ss") }, { value : "yyyy/MM/dd", text :
	 * d.format("yyyy/MM/dd") }, { value : "yyyy/MM/dd HH:mm:ss", text : d.format("yyyy/MM/dd hh:mm:ss") }, { value :
	 * "yyyy年MM月dd日", text : d.format("yyyy年MM月dd日") }, { value : "yyyy年MM月dd日HH时mm分ss秒", text :
	 * d.format("yyyy年MM月dd日hh时mm分ss秒") }];
	 */
	$("#fmtdatebase").select2(optiondatabase);
	setSelect2Val($("#fmtdatebase"), rule.dfconfig != null && (rule.dfconfig.fmtdatebase != null && rule.dfconfig.fmtdatebase != "") ? rule.dfconfig.fmtdatebase : "yyyy-MM-dd");
	var optiondata = {
		placeholder: 请选择或输入数值格式,
		tags: true,
	}
	optiondata.data = optiondatabase.data;
	$("#fmtdate").select2(optiondata);
	setSelect2Val($("#fmtdate"), rule.dfconfig != null && (rule.dfconfig.fmtdate != null && rule.dfconfig.fmtdate != "") ? rule.dfconfig.fmtdate : "yyyy-MM-dd");
//		var optionScript = {
//				placeholder : "请选择或输入表达式",
//				arrow : true,
//				height : 23,
//				width : comboxwidth,
//				hiddenName : "scriptEval",
//				selectVal : $("#unitScript").val() == "" ? "value/10" : $("#unitScript").val()
//			}
//		optionScript.data = [{value:"value/10",text:"除以10"},{value:"value/100",text:"除以100"},{value:"value/1000",text:"除以1000"},{value:"value*10",text:"乘以10"},{value:"value*100",text:"乘以100"},{value:"value*1000",text:"乘以1000"}]
//		resultScript = $("#unitScript").select2(optionScript);
	$("#unitScript").atFormula({
		sid: $("#sid").val()
	});
}

function initCustom(val) {
	if (parent.echarts == null) {
		initDwJavaScript({
			width: $("#awsui-tabs-content").width(),
			height: $("#awsui-tabs-content").height(),
			showInfo: showInfo,
			title: 显示规则 + "-" + 自定义规则
		});
		javascriptEditor.setValue(unescape(val));
		$("#awsui-tabs div[index='custom']").off("click.customOnce");
	}
}

function changeDf(obj) {
	if (obj.value == "num") {
		$("tr[name='dfdatediv']").hide();
		$("#dfnumdiv").show();
		$("#dfcpdiv").hide();
		$("#dfucdiv").hide();
		$("#zeroHideTr").show();
	} else if (obj.value == "percent" || obj.value == "currency") {
		$("#dfcpdiv").show();
		$("tr[name='dfdatediv']").hide();
		$("#dfnumdiv").hide();
		$("#dfucdiv").hide();
		$("#zeroHideTr").hide();
		changeSelectW();
	} else if (obj.value == "unitConversion") {
		$("#dfnumdiv").hide();
		$("#dfcpdiv").hide();
		$("#dfucdiv").show();
		$("#zeroHideTr").hide();
		$("tr[name='dfdatediv']").hide();
	} else if (obj.value == "date") {
		$("#dfnumdiv").hide();
		$("#dfcpdiv").hide();
		$("#dfucdiv").hide();
		$("#zeroHideTr").hide();
		$("tr[name='dfdatediv']").show();
	} else {
		$("#dfnumdiv").hide();
		$("#dfcpdiv").hide();
		$("#dfucdiv").hide();
		$("#zeroHideTr").hide();
		$("tr[name='dfdatediv']").hide();
	}
}

function changeUi(obj) {
	if (obj.value == "buttons") {
		$("#blayouttr").show();
		$("#buttonstr").show();
		changeSelectW();
	} else {
		$("#blayouttr").hide();
		$("#buttonstr").hide();
	}
}

function objAddtr(obj) {
	$(obj).parent().parent().parent().append(getBaseHtml(false));
}

function objRemovetr(obj) {
	$(obj).parent().parent().remove();
}

function changeSelectW() {
	var uio = $("#dftype");
	if (uio.is(":visible")) {
		//var width = uio.parent().parent().outerWidth();
		var select2Opt = {
			width: "100%"
		}
		$("#dftype").select2(select2Opt);
		//parent.fixedSelect(uio, width);
		//$("#prefix").width(width-10);
		//$("#suffix").width(width-10);
		//$("#unitScript").width(width-10);
	}
	/*
	var uio2 = $("#DBSOURCE");
	if (uio2.is(":visible")) {
		parent.fixedSelect(uio2, uio2.parent().parent().outerWidth() + 8);
	}
	*/
	var select2Opt = {
		width: "100%"
	}
	$("#DBSOURCE").select2(select2Opt);
	var uio21 = $("#jsonDataSource");
	if (uio21.is(":visible")) {
		var select2Opt = {
			width: "100%"
		}
		uio21.select2(select2Opt);
		// parent.fixedSelect(uio21, uio21.parent().parent().outerWidth() + 8);
	}
	var uio3 = $("#orgsel");
	if (uio3.is(":visible")) {
		var select2Opt = {
			width: "100%"
		}
		uio3.select2(select2Opt);
		//parent.fixedSelect(uio3, uio3.parent().parent().outerWidth() + 8);
	}
	var uio6 = $("#dictkey");
	if (uio6.is(":visible")) {
		setTimeout(function () {
			var uio6 = $("#dictkey");
			uio6.select2({
				width: uio6.parent().outerWidth() + 8//设置下拉框的宽度
			});
		}, 2);
		var a = $("#dictkeyField").parent().outerWidth();
		var b = $("#dkFieldS").parent().outerWidth();
		$("#dkFieldValue").css("margin-left", "4px");
		$("#dkFieldValue").width(uio6.parent().outerWidth() - a - b - 22);
	}
}

function fixDwSel() {
	var uio6 = $("#dictkey");
	uio6.select2({
		width: uio6.parent().outerWidth() + 8//设置下拉框的宽度
	});
	var a = $("#dictkeyField").parent().outerWidth();
	var b = $("#dkFieldS").parent().outerWidth();
	$("#dkFieldValue").css("margin-left", "4px");
	$("#dkFieldValue").width(uio6.parent().outerWidth() - a - b - 22);
}

function checkValueIsNull(name, value) {
	if (value == "" || value == null) {
		$.simpleAlert("[" + name + "]" + 不允许为空, "info", 2000);
		$("#awsui-tabs div[index='keyvalue']").click();
		return true;
	}
	return false;
}

function getBaseHtml(isFirst, values) {
	var valjson;
	var name = "";
	var reffun = "";
	var cls = "";
	var refmodel = parent.dataGridBehavior;
	if (refmodel == null) {
		return "";
	}
	if (values != null && values != "") {
		valjson = values;
		name = valjson.name;
		reffun = valjson.reffun;
		cls = valjson.cls;
	}
	var basehtml = "";
	basehtml += '<tr>';
	basehtml += '<td >';
	basehtml += '<span class="required"><input type="text" class="awsui-input" style="width:96%;" name="b_name" value="' + name + '"/></span>';
	basehtml += '</td>';
	basehtml += '<td >';
	basehtml += '<select name="b_reffun" style="width:164px">';
	for (var i = 0; i < refmodel.length; i++) {
		var data = refmodel[i];
		if (data[0].length > 32 || data[0].length == 0) {
			basehtml += '<option value="' + data[0] + '"' + (reffun == data[0] ? ' selected' : '') + '>' + data[1] + '</option>';
		}
	}
	basehtml += '</select></td>';
	basehtml += '<td >';
	basehtml += '<input type="text" class="awsui-input" style="width:96%;" name="b_cls" placeholder="color:blue;font-size:12px;" value="' + cls + '"/>';
	basehtml += '</td>';
	if (isFirst) {
		basehtml += '<td ></td>';
	} else {
		basehtml += '<td ><span id="span_0" style="cursor:pointer;" onclick="objRemovetr(this)"> <img src="../commons/img/delete1_16.png"></span></td>';
	}
	basehtml += '</tr>';
	return basehtml;
}

function showDomByType(type) {
	$("div[name=seriesDiv]").hide();
	switch (type) {
		case 1 :
			$("#dataformatdiv").show();
			changeSelectW();
			initDataFormat();
			break;
		case 2:
			if (typeof (backEditor) == 'undefined') {
				backEditor = $("#AWS_COMBOX_SQLSELECT").awsfullsql({
					codeMirrorDef: {
						lineNumbers: false,
						theme: 'eclipse'
					},
					fullSqlDef: {
						isFull: false
					}
				})
			}
			$("#keyvaluediv").show();
			changeSelectW();
			break;
		case 3 :
			$("#uimodeldiv").show();
			changeSelectW();
			break;
		case 4 :
			$("#customdiv").show();
			break;
	}
}

Date.prototype.format = function (format) {
	var base = {
		"M+": this.getMonth() + 1, // month
		"d+": this.getDate(), // day
		"h+": this.getHours(), // hour
		"m+": this.getMinutes(), // minute
		"s+": this.getSeconds(), // second
		"q+": Math.floor((this.getMonth() + 3) / 3), // quarter
		"S": this.getMilliseconds() // millisecond
	}
	if (/(y+)/.test(format))
		format = format.replace(RegExp.$1, (this.getFullYear() + "").substr(4 - RegExp.$1.length));
	for (var s in base)
		if (new RegExp("(" + s + ")").test(format))
			format = format.replace(RegExp.$1, RegExp.$1.length == 1 ? base[s] : ("00" + base[s]).substr(("" + base[s]).length));
	return format;
}

function initSpecial() {
	// 存储模型中设置显示规则后此处变为不可用
	if (!isShowKeyVal) {
		$("div[index=keyvalue]").off("click");
		$("div[index=keyvalue]").attr("title", 存储模型中已设置显示规则);
		$("div[index=keyvalue]").css({
			color: "#B0B0B0"
		});
	}
}

function virhideDom() {
	$("#AWS_RADIO input[name=upType]").each(function () {
		if ($(this).attr("id") != "upType3" && $(this).attr("id") != "upType2") {
			$(this).parent().hide();
			$("label[for=" + $(this).attr("id") + "]").hide();
		}
	});
	if ($('#fkFieldName').val() == '' && $('#fkFieldName').val() == '' && $('#fkFieldName').val() == '' && $('#fkFieldName').val() == '') {
		$("#upType2").check("option", "checked", true); // 外键是空的时候，默认选中sql
		sqlTrea.style.display = '';
		consText.style.display = 'none';
		consTrea.style.display = 'none';
		ForeignKey.style.display = 'none';
	} else {
		$("#upType3").check("option", "checked", true); // 外键
		sqlTrea.style.display = 'none';
		consText.style.display = 'none';
		consTrea.style.display = 'none';
		ForeignKey.style.display = '';
	}
	$("#uitype").select2();
	$("#blayout").select2();
}

function setIsVirtual() {
	if (rowIndx == -1) {
		isVirtual = false;
		return;
	}
	var pData = parent.grid.awsGrid("option").dataModel.data;
	var pRowData = pData[rowIndx];
	var handleType = pRowData["HANDLETYPE"];
	if (handleType != 3 && handleType != 2) {
		isVirtual = false;
	} else {
		isVirtual = true;
	}
}

function setSelect2Val(obj, values, force) {
	if (values == null) {
		return;
	}
	var opt = obj.data("select2").options.options;
	var multiple = opt.multiple;
	var separator = opt.separator == null || opt.separator == "" ? "," : opt.separator;
	var valArray = values;
	if (typeof values == "string") {
		valArray = values.split(separator);
		if (obj.attr('id') == 'claimTeamId' && opt.separator == undefined && values.toUpperCase().indexOf("@FORM") > -1) {
			valArray = [];
			valArray.push(values);
		}
	}
	var isTags = opt.tags;
	if (force || isTags == "true" || isTags === true) {
		var html = "";
		for (var i = 0, size = valArray.length; i < size; i++) {
			var val = valArray[i];
			if (val == null || val == "") {
				continue;
			}
			if (obj.find("option[value=\"" + val + "\"]").length == 0) {
				html += "<option  data-select2-tag=\"true\" value=\"" + val + "\">" + val + "</option>";
			}
		}
		obj.append(html);
	}
	var selVal = valArray;
	if (!multiple) {
		if (typeof valArray != "string" && valArray.length > 0) {
			selVal = valArray[0]
		} else {
			selVal = values;
		}
	}
	obj.val(selVal).trigger("change");
}