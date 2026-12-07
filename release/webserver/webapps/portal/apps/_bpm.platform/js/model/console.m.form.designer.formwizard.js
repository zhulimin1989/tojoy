var wizard;
var uploadHtmlName = "";
var uploadMobileHtml = "";
var uploadTabletHtml = "";
var isShowNext = true;
var isCreate = true;
var formItemDefId = "";
var openAppId = "";
// 全局scrollTop
var scrollTopVal = 0;

function init() {
	initThemeMove();
	deviceItemHover();
	// 设置设备选中样式
	setSelectIcon();
	// 主题列表hover
	themeItemHover();
	// 布局列表hover
	formLayoutItemHover();
	// 布局列表选中样式
	setLayoutSelectIcon();
	//初始化默认选中pc和手机表单
	$("div[name='deviceItem']").trigger("click");
	// 初始化让默认第一个风格选中
	$("div[name='themeItem']:first").trigger("click");
	// 窗口滚动事件
	$(".awsui-wizard-content-item").on("scroll", function () {
		scrollTopVal = $(this).scrollTop();
	});
	//
	$(".columnOpt").on("click", function () {
		setColumnToTheme(this);
	});
	try {
		if ($("#AWS_FormModel_Page_10").get(0).contentWindow.isURLForm) {
			$("#formURLType").check("option", "checked", true);
			changeFormType(true);
		}
	} catch (e) {
	}
	try {
		if ($("#AWS_FormModel_Page_9").get(0).contentWindow.isURLForm) {
			$("#formURLType").check("option", "checked", true);
			changeFormType(true);
		}
	} catch (e) {
	}
	$("#formURLType").on("ifClicked", function () {
		var val = $(this).check("option", "checked");
		changeFormType(!val);
	});
	//
	$("input[name='mechanism']").on("ifChanged", function () {
		var type = $("input[name='mechanism']:checked").val();
		openType(type, null, items.length < 4);
	});
}

// 添加hover样式
function deviceItemHover() {
	$("div[name='deviceItem']").hover(function () {
		$(this).removeClass("deviceUnSelected").addClass("deviceSelected");
	}, function () {
		$(this).removeClass("deviceSelected").addClass("deviceUnSelected");
	});
}

// 添加hover样式
function themeItemHover() {
	$("img[name='previewImg']").hover(function () {
		$(this).removeClass("themeUnSelected").addClass("themeSelected");
	}, function () {
		$(this).removeClass("themeSelected").addClass("themeUnSelected");
	});
}

// 添加表单布局模型 hover样式
function formLayoutItemHover() {
	$("div[name='formLayoutImg']").hover(function () {
		$(this).removeClass("formLayoutUnSelected").addClass("formLayoutSelected");
	}, function () {
		$(this).removeClass("formLayoutSelected").addClass("formLayoutUnSelected");
	});
}

// 设置选中图标
function setSelectIcon() {
	$("div[name='deviceItem']").off("click").on("click", function () {
		var item = $(this).children("div[name='selectIcon']");
		if (item.hasClass("selectedIcon")) {
			item.removeClass("selectedIcon");
		} else {
			item.addClass("selectedIcon");
		}
	});
}

// 设置主题选中图标
function setColumnToTheme(obj) {
	var item = $(obj).prev().children("div[name='selectThemeIcon']");
	$("div[name='selectThemeIcon']").each(function () {
		var cla = $(this).hasClass("themeSelectedIcon");
		if (item.attr('id') == $(this).attr("id")) {
			if (!cla) {
				$(this).addClass("themeSelectedIcon");
			}
		} else {
			$(this).removeClass("themeSelectedIcon");
		}
	});
}

// 设置选中图标
function setLayoutSelectIcon() {
	$("div[name='layoutItem']").off("click").on("click", function () {
		var item = $(this).children("div[name='layoutSelectIcon']");
		$("div[name='layoutSelectIcon']").each(function () {
			var cla = $(this).hasClass("selectedIcon");
			if (item.attr('id') == $(this).attr("id")) {
				if (!cla) {
					$(this).addClass("selectedIcon");
				}
			} else {
				$(this).removeClass("selectedIcon");
			}
		});
	});
}

function getOptions() {
	var wh = (window.innerHeight - 200);
	if (wh > 0) {
		if (wh > 346) {
			wh = 346;
		}
	} else {
		wh = 100;
	}
	var options = {
		width: 800,
		animate: false,
		height: wh,
		title: 新建表单模型,
		items: items,
		onNext: function (options) {
			var type = $("input[name='mechanism']:checked").val();
			var isInner = false;
			// 当前不需要第一步
			if (items.length < 4) {
				isInner = true;
				if (options.currentStep == 0) {// 第二步
					// 检查必填
					return checkClient(options.currentStep, isInner, options);
				}
				if (options.currentStep == 2) {
					if (isURL) {
						//校验url表单
						return checkURLForm();
					} else {
						if (type == "bo") {// 选择数据源生成或设计器生成 //|| type == "designer"
							var tmp = $("div[class='themeSelectedIcon']").attr("themeId");
							if (tmp == undefined) {
								$.simpleAlert(选择一个表单风格, 'info', 2000, {
									model: true
								});
								return false;
							}
						} else if (type == "template") {// 选择由平台表单生成
							// 验证
							return checkTemplate();
						} else if (type == "upLoadhtml") {// 上传生成表单
							return checkUploadHtml();
						} else {
							return checkTempTal();
						}
					}
				}
				if (options.currentStep == 1) {
					// 根据第三步选择的类型打开下一步展示的界面
					openType(type, options, isInner);
				}
			} else {
				if (options.currentStep == 0) {// 第一步
					var formTitle = $("#formName").val();
					if (formTitles != undefined && formTitles != "" && formTitle != "") {
						var array = eval(formTitles);
						for (var i = 0; i < array.length; i++) {
							var tit = array[i];
							if (tit != "") {
								if ($("#formName").attr("disabled") == "disabled") {
									break;
								}
								if (tit == formTitle) {
									$.simpleAlert(表单名称已存在请重新输入, 'info', 2000, {
										model: true
									});
									return false;
								}
							}
						}
						// return checkForm(true);
					}// else {
					return checkForm(true);
					// }
				}
				if (options.currentStep == 1) {// 第二步
					// 检查必填
					return checkClient(options.currentStep, isInner, options);
				}
				if (options.currentStep == 3) {
					var isURL = getURLFormIsCheck();
					if (isURL) {
						//校验url表单
						return checkURLForm();
					} else {
						if (type == "bo") {// 选择数据源生成或设计器生成 //|| type ==
							// "designer")
							var tmp = $("div[class='themeSelectedIcon']").attr("themeId");
							if (tmp == undefined) {
								$.simpleAlert(选择一个表单风格, 'info', 2000, {
									model: true
								});
								return false;
							}
						} else if (type == "template") {// 选择由平台表单生成
							return checkTemplate();
						} else if (type == "upLoadhtml") {// 上传生成表单
							return checkUploadHtml();
						} else {
							return checkTempTal();
						}
					}
				}
				if (options.currentStep == 2) {
					if ($("#formURLType").prop("checked")) {
						//URL表单校验
						if (!checkURLForm()) {
							return false;
						}
					}
					// 根据第三步选择的类型打开下一步展示的界面
					openType(type, options, isInner);
				}
			}
			return true;
		},
		onPrev: function (options) {
			var isURL = getURLFormIsCheck();
			var p = 4;
			if (isURL) {
				p = 3;
				if (items.length < 4) {
					p = 2;
				}
			}
			if (options.currentStep == p) {
				if (isURL) {
					//当前为URL表单时上一步按钮动作
					// options.currentStep = options.currentStep - 1;
					$("#themes").css("display", "none");
					$("div[itemindex='" + (p) + "']").children("span").removeClass('active');
					$("div[itemindex='" + (p) + "']").children("div").removeClass('active');
					$("div[itemindex='" + p + "']").children("span").removeClass('active');
					$("div[itemindex='" + p + "']").children("div").removeClass('active');
					// setTimeout(function(){
					$(".awsui-wizard-bottom").children("span[alt='prev']").css("display", "");
					$(".awsui-wizard-bottom").children("span[alt='next']").css("display", "");
					$(".awsui-wizard-bottom").children("span[alt='finish']").css("display", "none");
					$(".awsui-wizard-content-item[alt='" + p + "']").css("display", "none");
					$(".awsui-wizard-content-item[alt='" + (p - 1) + "']").css("display", "");
					$("#uploadForm").css("display", "none");
					$("#formTemplate").css("display", "none");
					$("#formLayout").css("display", "none");
				} else {
					if (items.length < 4) {
						p = 2;
					}
					var type = $("input[name='mechanism']:checked").val();
					if (type == "bo") {// 选择由数据源生成
						// 当前设备不为pc则跳转到完成页面
						var clientTy = getClientType();
						/*
						 * $("div[name='selectIcon'][class='selectedIcon']").each(function(i) {
						 * var type = $(this).parent().attr("ty"); if (i == 0) {
						 * clientTy = type; } else { clientTy += " " + type; } });
						 */
						if (clientTy.indexOf("pc") == -1) {
							// options.currentStep = options.currentStep - 2;
							$("#themes").css("display", "none");
							$("div[itemindex='" + (p - 1) + "']").children("span").removeClass('active');
							$("div[itemindex='" + (p - 1) + "']").children("div").removeClass('active');
							$("div[itemindex='" + p + "']").children("span").removeClass('active');
							$("div[itemindex='" + p + "']").children("div").removeClass('active');
							// setTimeout(function(){
							$(".awsui-wizard-bottom").children("span[alt='prev']").css("display", "");
							$(".awsui-wizard-bottom").children("span[alt='next']").css("display", "");
							$(".awsui-wizard-bottom").children("span[alt='finish']").css("display", "none");
							$(".awsui-wizard-content-item[alt='" + p + "']").css("display", "none");
							$(".awsui-wizard-content-item[alt='" + (p - 2) + "']").css("display", "");
							// },100);
							return false;
						} else {
							$("#themes").css("display", "");
						}
						$("#uploadForm").css("display", "none");
						$("#formTemplate").css("display", "none");
						$("#formLayout").css("display", "none");
					}
				}
			}
			return true;
		},
		onFinish: function (options) {
			if (saveForm('CONSOLE_M_FORM_DESIGN_CREATE_AND_MAPS_SAVE', false) !== false) {
				// 关闭表单对应的对话框
				$("#creatFormDialog").dialog("close");
				return true;
			}
			return false;
		}
	};
	if (typeof addNewTab != "undefined" && addNewTab) {
		options.currentStep = 2;
		try {
			if ($("#AWS_FormModel_Page_10").get(0).contentWindow.isURLForm) {
				options.currentStep = 0;
				window.items = [
					{
						"title": "基本信息"
					},
					{
						"title": "选择设备"
					},
					{
						"title": "表单设置"
					},
					{
						"title": "完成表单创建"
					}
				];
			}
		} catch (e) {
		}
		try {
			if ($("#AWS_FormModel_Page_9").get(0).contentWindow.isURLForm) {
				options.currentStep = 0;
				window.items = [
					{
						"title": "基本信息"
					},
					{
						"title": "选择设备"
					},
					{
						"title": "表单设置"
					},
					{
						"title": "完成表单创建"
					}
				];
			}
		} catch (e) {
		}
	}
	return options;
}

// 返回当前客户端集合
function getClientType() {
	var clientTy = "";
	$("div[name='selectIcon'][class='selectedIcon']").each(function (i) {
		if ($(this).parent().parent().is(":visible")) {
			var type = $(this).parent().attr("ty");
			if (i == 0) {
				clientTy = type;
			} else {
				if (clientTy != "") {
					clientTy += " " + type;
				} else {
					clientTy = type;
				}
			}
		}
	});
	return clientTy;
}

// 返回当前客户端集合(可见的)
function getVisibleClientType() {
	var clientTy = "";
	$("div[name='selectIcon'][class='selectedIcon']").each(function (i) {
		if ($(this).parent().parent().css('display') === 'none') {
			return true;
		}
		var type = $(this).parent().attr("ty");
		if (clientTy == "") {
			clientTy = type;
		} else {
			clientTy += " " + type;
		}
	});
	return clientTy;
}

function checkTemplate() {
	var arrayClient = getClientType().split(" ");
	for (var i = 0; i < arrayClient.length; i++) {
		var client = arrayClient[i];
		if (client == "pc") {
			var val = $("#pcFormTemplates").combobox("option", "value");
			if (val == null || val == "" || val == 请选择模板) {
				$.simpleAlert(选择一个表单模板, 'info', 2000, {
					model: true
				});
				return false;
			}
		} else if (client == "mobile") {
			var mobileFormTemplate = $("#mobileFormTemplates").combobox("option", "value");
			if (mobileFormTemplate == null || mobileFormTemplate == "") {
				$.simpleAlert(选择一个手机表单模板, "info", 2000);
				return false;
			}
		} else {
			var tabletFormTemplate = $("#tabletFormTemplates").combobox("option", "value");
			if (tabletFormTemplate == null || tabletFormTemplate == "") {
				$.simpleAlert(选择一个平板表单模板, "info", 2000);
				return false;
			}
		}
	}
	return true;
}

function checkUploadHtml() {
	var arrayClient = getClientType().split(" ");
	for (var i = 0; i < arrayClient.length; i++) {
		var client = arrayClient[i];
		if (client == "pc") {
			if (uploadHtmlName == "") {
				$.simpleAlert(请先上传一个表单, "info", 2000);
				return false;
			}
		} else if (client == "mobile") {
			if (uploadMobileHtml == "") {
				$.simpleAlert(请先上传一个手机表单, "info", 2000);
				return false;
			}
		} else {
			if (uploadTabletHtml == "") {
				$.simpleAlert(请先上传一个平板表单, "info", 2000);
				isSuccess = false;
				return false;
			}
		}
	}
	return true;
}

// 检查空白表单时生成表格选择
function checkTempTal() {
	var selectLength = $("div[name='layoutSelectIcon'][class='selectedIcon']").length;
	if (selectLength == 0) {
		$.simpleAlert(选择表格, "info", 2000);
		return false;
	} else {
		return true;
	}
}

// 检查设备必填
function checkClient(currentStep, isInner, options) {
	var selecteds = $("div[class='selectedIcon']").length;
	if (selecteds == 0) {
		$.simpleAlert(请选择设备, 'info', 2000, {
			model: true
		});
		return false;
	} else {
		var clientType = getClientType();
		var isURL = getURLFormIsCheck();
		if (isURL) {
			//直接跳转表单设置
			var i = 2;
			if (isInner) {
				i = 1;
			}
			// options.currentStep++;
			//设置空白模板选项页面隐藏 URL选择页面显示
			$("#createMethodType").css("display", "none");
			$("#createMethodSetting").css("width", "100%");
			$("#formLayout").css("display", "none");
			$("#themes").css("display", "none");
			$("#formTemplate").css("display", "none");
			$("#uploadForm").css("display", "none");
			$("#URLForm_Div").css("display", "");
			$("#createMethodSetting").css('overflow', "unset");
			$("div[itemindex='" + (i - 1) + "']").children("span").addClass('active');
			$("div[itemindex='" + (i - 1) + "']").children("div").addClass('active');
			$("div[itemindex='" + i + "']").children("span").addClass('active');
			$("div[itemindex='" + i + "']").children("div").addClass('active');
			//渲染@公式
			//setTimeout(function() {
			var clientTy = getClientType();
			//手机电脑都选中了
			$('div[ty=mobileURLType]').hide();
			$('div[ty=pcURLType]').hide();
			var sidVal = $("input[name='sid']").val();
			if (clientTy.indexOf("pc") > -1 && clientTy.indexOf("mobile") > -1) {
				//$('#pcURL').css("width", "98%");
				$('div[ty=mobileURLType]').show();
				$('div[ty=pcURLType]').show();
				$('#pcURL').atFormula({
					sid: sidVal
				});
				$('#mobileURL').atFormula({
					sid: sidVal
				});
			} else if (clientTy.indexOf("pc") > -1 && clientTy.indexOf("mobile") == -1) {
				//电脑
				//$('#pcURL').css("width", "98%");
				$('div[ty=pcURLType]').show();
				$('#pcURL').atFormula({
					sid: sidVal
				});
			} else if (clientTy.indexOf("pc") == -1 && clientTy.indexOf("mobile") > -1) {
				//手机
				//$('#mobileURL').css("width", "98%");
				$('div[ty=mobileURLType]').show();
				$('#mobileURL').atFormula({
					sid: sidVal
				});
			}
			//}, 100);
			// setTimeout(function(){
			$(".awsui-wizard-bottom").children("span[alt='prev']").css("display", "none");
			// },100);
			return true;
		} else {
			$("#createMethodType").css("display", "");
			$("#createMethodSetting").css("width", "680px");
			$("#createMethodSetting").find("#themes").css("display", "");
			$("#URLForm_Div").css("display", "none");
			if (clientType.indexOf("pc") == -1) {
				$("#designer_div").hide();
			} else {
				$("#designer_div").show();
			}
		}
		return true;
	}
}

function saveNewForm() {
	// saveForm('CONSOLE_M_FORM_DESIGNER_PLUS', false)
	var formDefId = $("input[name='formDefId']").val();
	openFormCardPlus(formDefId, $("#formName").val(), "", true, $("input[name='appId']").val(), $("#groupName").val())
	$("#creatFormDialog").dialog("close");
}

// 保存表单
function saveForm(mycmd, isContinueNew) {
	var themeAppIds = "";
	var programType = $("input[name='mechanism']:checked").val();
	// 方案类型
	var gridData = "";
	// getGridData(); //MainStructureZone.
	// if (!gridData&&isCreate) {
	// return false;
	// }
	//URL表单
	var isURL = $("#formURLType").prop("checked");
	var urlJson = {};
	var urlHeightJson = {};
	urlJson.pc = "";
	urlJson.mobile = "";
	urlHeightJson.pc = "100%";
	urlHeightJson.mobile = "100%";
	if (isURL) {
		if (!checkURLForm()) {
			return false;
		}
		programType = "url";
		var pcURL = $("#pcURL").val();
		var mobileURL = $("#mobileURL").val();
		if (pcURL) {
			urlJson.pc = pcURL;
		}
		if (mobileURL) {
			urlJson.mobile = mobileURL;
		}
	}
	if (!isCreate) {
		if (!isURL) {
			// 内部创建出来的表单
			gridData = "";
			gridData += "false::_AWSFORMMODIFYCOUNT{" + formCount + "}AWSFORMMODIFYCOUNT_";
			if (mastFormItemId) {
				gridData += "_AWSFORMMODIFYRECORD0{_BO_NAME{" + mastFormItemId + "}BO_NAME_ _BO_TYPE{主表}BO_TYPE_ }AWSFORMMODIFYRECORD0_";
			}
			for (var i = 0; i < subJson.length; i++) {
				var subId = subJson[i];
				var num = (i + 1);
				gridData += "_AWSFORMMODIFYRECORD" + num + "{_BO_NAME{" + subId + "}BO_NAME_ _BO_TYPE{子表}BO_TYPE_ }AWSFORMMODIFYRECORD" + num + "_  ";
			}
			if (mastFormItemId == 0) {
				try {
					gridData = getGridData();
				} catch (e) {
				}
			}
		}
	} else {
		if (!isURL) {
			gridData = getGridData();
			// MainStructureZone.
			if (!gridData && isCreate) {
				return false;
			}
		}
	}
	var params = gridData.split(":");
	var targetAppId = "_bpm.platform";
	var templateName = "";
	var mobileTemplateName = "";
	var tabletTemplateName = "";
	var layoutType = "";
	var uploadHtmls = "";
	var data = params[2];
	// var clientTy = getClientType();
	var clientTy = getVisibleClientType();
	var json = {};
	var columnType = "";
	/*
	 * $("div[name='selectIcon'][class='selectedIcon']").each(function(i) { var
	 * type = $(this).parent().attr("ty"); if (i == 0) { clientTy = type; } else {
	 * clientTy += " " + type; } });
	 */
	var arrayClient = clientTy.split(" ");
	if (programType == "bo") {
		var tmpObj = $("div[class='themeSelectedIcon']");
		if (clientTy.indexOf("pc") == -1) {
			themeAppIds = "";
			for (var i = 0; i < arrayClient.length; i++) {
				if (i == 0) {
					themeAppIds += "_bpm.platform";
				} else {
					themeAppIds += " _bpm.platform";
				}
			}
		} else {
			var tmp = tmpObj.attr("themeId");
			if (tmp) {
				themeAppIds = "";
				for (var i = 0; i < arrayClient.length; i++) {
					if (i == 0) {
						themeAppIds += tmp.split("|")[0];
					} else {
						themeAppIds += " " + tmp.split("|")[0];
					}
				}
				var inputId = tmpObj.parent().next("div").children("div[class='apply']").children("input").attr("id");
				var val = $("#" + inputId.replaceAll("\\.", "\\\.")).val();
				if (!isNaN(parseInt(val))) {
					columnType = getColumnType(parseInt(val));
				} else {
					columnType = val;
				}
				// columnType = val;
			}
		}
	} else if (programType == "template") {
		var v = $("#pcFormTemplates").combobox("option", "value");
		var mv = $("#mobileFormTemplates").combobox("option", "value");
		var tv = $("#tabletFormTemplates").combobox("option", "value");
		// 选择表单模板名称PC
		if (v) {
			var array = v.split("|");
			templateName = array[0];
			themeAppIds += " " + array[1];
		}
		// 选择表单模板名称Mobile
		if (mv) {
			var marray = mv.split("|");
			mobileTemplateName = marray[0];
			themeAppIds += " " + marray[1];
		}
		// 选择表单模板名称Tablet
		if (tv) {
			var tarray = tv.split("|");
			tabletTemplateName = tarray[0];
			themeAppIds += " " + tarray[1];
		}
		themeAppIds = themeAppIds.trim();
	} else if (programType == "designer") {
		// var array=clientTy.split(" ");
		themeAppIds = "";
		for (var i = 0; i < arrayClient.length; i++) {
			if (i == 0) {
				themeAppIds += "_bpm.platform";
			} else {
				themeAppIds += " _bpm.platform";
			}
		}
		layoutType = $("div[name='layoutSelectIcon'][class='selectedIcon']").attr("layoutType");
		json.type = layoutType;
		if (layoutType == "columnN") {
			json.row = $("#row").val();
			json.column = $("#column").val();
		}
	} else {
		themeAppIds = "";
		for (var i = 0; i < arrayClient.length; i++) {
			if (i == 0) {
				themeAppIds += "_bpm.platform";
			} else {
				themeAppIds += " _bpm.platform";
			}
		}
	}
	// 检查表单合法性
	checkForm(isCreate);
	var clientType = clientTy;
	// $("input[name='terminal']:checked").val(); //设备类型
	var formType = $("#groupName").val();
	var formName = $("#formName").val();
	var appId = $("input[name='appId']").val();
	var formDefId = $("input[name='formDefId']").val();
	var crateFormData = {
		data: data,
		clientType: clientType, // 设备类型
		programType: programType, // 方案类型
		templateName: templateName, // 选择表单模板名称
		mobileTemplateName: mobileTemplateName, // 选择mobile表单模板名称
		tabletTemplateName: tabletTemplateName, // 选择tablet表单模板名称
		uploadHtml: uploadHtmlName, // 上传的表单
		mobileUploadHtml: uploadMobileHtml, // 上传的表单
		tabletUploadHtml: uploadTabletHtml, // 上传的表单
		targetAppId: themeAppIds, // 主题app的Id
		formDefId: formDefId,
		formItemId: formItemDefId,
		urlJson: urlJson,
		urlHeightJson: urlHeightJson,
		isURL: isURL,
		layoutType: awsui.encode(json)
	};
	var paramss = {
		sid: sessionId,
		cmd: mycmd,
		appId: appId,
		formName: formName.trim(),
		formType: formType,
		isCreate: isCreate,
		createFormData: awsui.encode(crateFormData),
		columnType: columnType
	};
	// 外部按钮创建
	if (isCreate) {
		try {
			sendAjaxRequest(paramss, isContinueNew);
		} catch (e) {
			$.simpleAlert(正在创建, "loading", "no");
			awsui.ajax.request({
				url: './jd',
				type: 'POST',
				data: paramss,
				dataType: "json",
				success: function (r) {
					$.simpleAlert("close");
					var msg = r.msg;
					if (r.result != 'ok') {
						$.simpleAlert(msg, 'error', 2000);
						return false;
					}
					$.simpleAlert(r.msg, r.result, 2000);
					loadForm();
				}
			});
		}
	} else {
		// 设计器内部创建
		$.simpleAlert(正在创建, "loading", "no");
		awsui.ajax.request({
			url: './jd',
			type: 'POST',
			data: paramss,
			dataType: "json",
			success: function (r) {
				$.simpleAlert("close");
				var msg = r.msg;
				if (r.result != 'ok') {
					$.simpleAlert(msg, 'error', 2000);
					return false;
				}
				$.simpleAlert(r.msg, r.result, 2000);
				//alert(clientType);
				loadForm(clientType);
			}
		});
	}
}

/*
 * function getLastIframeName(clientType) { if (clientType.indexOf(" ")) { var
 * clientArray = clientType.split(" "); var clientLength = clientType.length;
 * var client = clientArray[clientLength - 1]; return getIframeName(client); }
 * else { return getIframeName(clientType); } }
 */

// 返回选择的列
function getColumnType(val) {
	var col;
	if (val == 1) {
		col = "columnOne";
	} else if (val == 2) {
		col = "columnTwo";
	} else if (val == 3) {
		col = "columnThree";
	} else if (val == 4) {
		col = "columnFour";
	} else {
		col = val;
	}
	return col;
}

// 返回tab对应iframe名称
function getIframeName(client) {
	var iframName = "";
	if (client == "pc") {
		iframName = "AWS_FormModel_Page_9";
	} else if (client == "mobile") {
		iframName = "AWS_FormModel_Page_10";
	} else {
		iframName = "AWS_FormModel_Page_11";
	}
	return iframName;
}

// 加载设计器外框架
function loadForm(client) {
	formDefId = $("input[name='formDefId']").val();
	var index = 0;
	if (client == "mobile") {
		index = 1;
	}
	var url = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_FORM_DESIGN_OPEN&formDefId=" + formDefId + "&pageType=&selectIndex=" + index + "&appId=" + openAppId;
	parent.$("iframe[name='AWS_BM_Tab_Form_" + formDefId + "']").attr("src", url);
	setTimeout(function () {
		var groupName = $('input[name="groupName"]').val();
		var appId = $('input[name="appId"]').val();
		var url = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_FORM_DESIGN_LIST&groupName=" + encodeURI(groupName) + "" + "&appId=" + appId;
		parent.$("#AWS_BM_Main_Workspace_Frame_ID").attr("src", url);
		if (parent.refreshLastList != undefined) {
			parent.refreshLastList();
		}
		$("input[type='checkbox']").check("uncheck");
	}, 10);
}

function openTab(id) {
	// var
	// url="./w?sid="+sessionId+"&cmd=&formDefId="++"&htmlName="+htmlName+"&formItemDefId="+formItemDefId+"&targetAppId="+targetAppId+"&clientType="+clientType+"&boName=";
	// $(".awsui-tabs-items[index='"+id+"']").attr("src",url);
}

// 检查新建表单
function checkForm(isCreate) {
	var formName = $("#formName").val().trim();
	var groupName = $("#groupName").val();
	if (formName == "") {
		$.simpleAlert(表单名称不允许为空, 'info', 2000, {
			model: true
		});
		return false;
	}
	if (formName != "") {
		// 去掉左右两侧的空格
		formName = trim(formName);
	}
	// if (!validateLengthAndSpace('表单名称', formName)) {
	// return false;
	// }
	if (formName.length > 20) {
		$.simpleAlert(表单名称长度不能超过20个字符, 'info', 2000);
		return false;
	}
	//if (!validateLengthAndSpace('表单名称', formName, 20)) {
	//	return false;
	//}
	if (checkSymbols(formName)) {
		$.simpleAlert(表单名称不允许包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$" + 等字符, 'info', 2000, {
			model: true
		});
		return false;
	}
	if (groupName == "") {
		$.simpleAlert(模型分类不允许为空, 'info', 2000, {
			model: true
		});
		return false;
	}
	var isURL = getURLFormIsCheck();
	//$("#formType").check("option", "checked");
	if (!isURL) {
		if (isCreate) {
			// 首先检测当前
			var gridData = getGridData();
			// MainStructureZone.
			if (!gridData) {
				return false;
			}
		}
	}
	return true;
}

// 不同的类型显示不同的样式
function openType(type, options, isInner) {
	if (type == "upLoadhtml") {// 上传生成表单
		$("#uploadForm").css("display", "");
		$("#themes").css("display", "none");
		$("#formLayout").css("display", "none");
		$("#formTemplate").css("display", "none");
		// 根据之前选择的设备类型控制上传类型
		showOrHideUpload();
		var uploadType = "pc";
		if ($("#mobileFileUpload").css("display") == 'none' && $("#fileUpload").css("display") != 'none') {
			uploadType = 'pc';
			uploadForm(uploadType);
		} else if ($("#mobileFileUpload").css("display") != 'none' && $("#fileUpload").css("display") == 'none') {
			uploadType = 'mobile';
			uploadForm(uploadType);
		} else {
			uploadForm("mobile");
			uploadForm("pc");
		}
	} else if (type == "template") {// 根据已经存在模板生成 选择平台自带模板
		$("#uploadForm").css("display", "none");
		$("#themes").css("display", "none");
		$("#formLayout").css("display", "none");
		$("#formTemplate").css("display", "");
		// 根据之前选择的设备类型控制平台模版类型
		showOrHideByType();
	} else if (type == "bo") {// 选择由数据源生成
		// 当前设备不为pc则跳转到完成页面
		var clientTy = getClientType();
		/*
		 * $("div[name='selectIcon'][class='selectedIcon']").each(function(i) {
		 * var type = $(this).parent().attr("ty"); if (i == 0) { clientTy =
		 * type; } else { clientTy += " " + type; } });
		 */
		if (clientTy.indexOf("pc") == -1) {
			var i = 3;
			if (isInner) {
				i = 2;
			}
			if (options)
			// options.currentStep++;
			$("#themes").css("display", "none");
			$("div[itemindex='" + i + "']").children("span").addClass('active');
			$("div[itemindex='" + i + "']").children("div").addClass('active');
			// setTimeout(function(){
			$(".awsui-wizard-bottom").children("span[alt='prev']").css("display", "none");
			// },100);
			return false;
		} else {
			$("#themes").css("display", "");
		}
		$("#uploadForm").css("display", "none");
		$("#formTemplate").css("display", "none");
		$("#formLayout").css("display", "none");
		// 默认让第一列选中
		// for (var i = 0; i < comboxApps.length; i++) {
		// 	var app = comboxApps[i];
		// 	var appData = comboxAppsData[i];
		// 	var id = app.replaceAll("\\.", "\\\.");
		// 	$("#" + id).val(appData.label);
		// }
	} else {
		// 设计器生成进入几行几列选择
		$("#formLayout").css("display", "");
		$("#themes").css("display", "none");
		$("#uploadForm").css("display", "none");
		$("#formTemplate").css("display", "none");
	}
}

// 根据设备类型隐藏模板下拉
function showOrHideByType() {
	$("div[ty='pcTemplateList']").hide();
	$("div[ty='mobileTemplateList']").hide();
	$("div[ty='tabletTemplateList']").hide();
	$("div[class='selectedIcon']").each(function () {
		var type = $(this).parent().attr("ty");
		$("div[ty='" + type + "TemplateList']").show();
	});
}

// 根据设备类型隐藏模上传按钮部分
function showOrHideUpload() {
	$("#pcUpload").hide();
	$("#mobileUpload").hide();
	$("#tabletUpload").hide();
	$("div[class='selectedIcon']").each(function () {
		var type = $(this).parent().attr("ty");
		$("#" + type + "Upload").show();
	});
}

// 重置向导所有数据
function resetForm() {
	$("#formName").val("");
	$("div[name='selectIcon']").removeClass("selectedIcon");
	// $("input[name='mechanism']").eq(1).attr("checked", true);
	$("#createMethodSetting").children("div").hide();
	$("input[name='mechanism']").attr("checked", false);
	$("#bo").check("option", "checked", true);
	$("div[name='selectThemeIcon']").removeClass("themeSelectedIcon");
	$("#pcFormTemplates").val();
	$("#pcFormTemplates").combobox("option", "value", "");
	$("#mobileFormTemplates").val(请选择手机模板);
	$("#mobileFormTemplates").combobox("option", "value", "");
	$("#tabletFormTemplates").val(请选择平板模板);
	$("#tabletFormTemplates").combobox("option", "value", "");
	$("div[name='uploadTip']").hide();
	$("#toolbar").show();
	$("#centerPanel").show();
	$("#formURLType").check("option", "checked", false);
	uploadMobileHtml = "";
	uploadHtmlName = "";
	uploadTabletHtml = "";
	isShowNext = true;
	isCreate = true;
	formDefId = "";
	$("#AWS_MetaData_Map_Grid").awsGrid("destroy");
	gridData = [];
	// 重置上传图标
	$("#pcUploadFileName").children("div").hide();
	$("#mobileUploadFileName").children("div").hide();
	$("#tabletFileUpload").children("div").hide();
	$("#pcURL").val("");
	$("#mobileURL").val("");
}

// 打开表单创建步骤页面
function openCreateFormDialog(groupname, appid, callback, isNext, formName, formId, isCre, formItemId) {
    var disabled = false;
	// 重置所有数据
	try {
		resetForm();
	} catch (e) {
	}
	var options = getOptions();
	var appId = "";
	var groupName = "";
	try {
		appId = currentBMParam.appid;
	} catch (e) {
	}
	try {
		groupName = currentBMParam.category;
	} catch (e) {
	}
	if (appid) {
		appId = appid;
	}
	if (groupname) {
		groupName = groupname;
	}
	if (groupName == "") {
		groupName = $("input[name=groupName]").val();
	}
	if (appId == "") {
		appId = $("input[name=appId]").val();
	}
	// 新版表单机制，但是新机制改为新旧应用隔离，先注释掉，恢复旧版本
    awsui.ajax.request({
        url: './jd',
        type: 'POST',
        async: false,
        alert: false,
        data: {
            sid: sessionId,
            cmd: 'CONSOLE_M_APP_JQUERY_FORM',
            appId: appId
        },
        error: function (XMLHttpRequest, textStatus, errorThrown) {
            openFormDialog();
        },
        success: function (r) {
            var jqueryForm = false;
            if (typeof(r.data.jQueryForm) != undefined) {
                jqueryForm = r.data.jQueryForm;
            }
            openFormDialog(jqueryForm);
        }
    });

	function openFormDialog(jqueryForm) {
        if (!jqueryForm) {
            var img = "<i class='awsui-iconfont' style='color:#57c6bc;font-size: 16px;'>&#xe706;</i>";
            var tabTitle = img + " " + "表单模型";
            var url = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_FORM_DESIGN_LIST&groupName=" + groupName + "" + "&appId=" + appId+"&isShowCreateDlg=true";
            openInfixedTab(tabTitle, 'iframe', bmMainWorkspaceFrameID, navtab, navtab.tabContentPanel, url, true);
        } else {
            var success = true;
            awsui.ajax.request({
                url: './jd',
                type: 'POST',
                async: false,
                alert: false,
                data: {
                    sid: sessionId,
                    cmd: 'CONSOLE_M_FORM_DESIGN_CREATEPAGE_JSON',
                    appId: appId,
                    groupName: groupName,
                    formId: formId
                },
                error: function (XMLHttpRequest, textStatus, errorThrown) {
                    $.simpleAlert(网络有问题请求失败, 'info', 2000, {
                        model: true
                    });
                    return false;
                },
                success: function (r, options) {
                    if (r.result == "error") {
                        $.simpleAlert(r.msg + "\n" + r.data.desc, r.result);
                        success = false;
                        return;
                    }
                    var data = r.data;
                    var appIcon = data.appIcon;
                    var imgDisplay = data.imgDisplay;
                    if (!imgDisplay) {
                        var iconColor = data.iconColor;
                        var iconCode = data.iconCode;
                        $("#appIcon").hide();
                        $("#formIconBg").css("background", iconColor).show();
                        $("#formIconCode").html(iconCode);
                    } else {
                        $("#formIconBg").hide();
                        $("#appIcon").show();
                    }
                    var selectData = data.selectData;
                    var selected = data.selected;
                    var appName = data.appName;
                    var themes = data.themes;
                    var appId = data.appId;
                    var comboxDatas = data.comboxDatas;
                    var mobileComboxDatas = data.mobileComboxDatas;
                    var tabletComboxDatas = data.tabletComboxDatas;
                    var array = data.hashStepName;
                    for (var i = 0; i < array.length; i++) {
                        var item = array[i];
                        var id = item.boId;
                        var title = item.boTitle;
                        hashStepName.add(id, title);
                    }
                    metaDatas = data.BoTypeGroupSelect == "" ? [] : eval('(' + data.BoTypeGroupSelect + ')');
                    formTitles = data.formTitles;
                    openAppId = data.appId;
                    if (formName) {
                        $("#formName").val(formName);
                        $("#formName").attr("disabled", true);
                        $("#formName").attr("readonly", "readonly");
                        $("#formName").removeClass("disabled").addClass("disabled");
                        $("#groupName").attr("disabled", true);
                        disabled = true;
                    }
                    $("input[name='appId']").val(appId);
                    $("#appIcon").attr("src", appIcon);
                    var newAppName = appName;
                    //newAppName=newAppName.substring(0,19)+"...";
                    $("#appNameSpan").html(newAppName);
                    $("#appNameSpan").attr("title", appName);
                    $("#themes").html(themes);
                    var lang = "zh-CN";
                    if (AWS_LANGUAGE == "en") {
                        lang = "en";
                    } else if (AWS_LANGUAGE == "big5") {
                        lang = "zh-TW";
                    }
                    $("#groupName").select2({
                        data: comDataToSelect2(selectData),
                        tags: true,
                        language: lang
                    });
                    $("#pcFormTemplates").combobox({
                        multiple: false,
                        editable: false,
                        placeholder: 请选择表单模板,
                        listHeight: 100,
                        source: mobileComboxDatas == "" ? [] : eval('(' + comboxDatas + ')')
                    });
                    $("#mobileFormTemplates").combobox({
                        multiple: false,
                        editable: false,
                        placeholder: 请选择表单模板,
                        listHeight: 100,
                        source: mobileComboxDatas == "" ? [] : eval('(' + mobileComboxDatas + ')')
                    });
                    $("#tabletFormTemplates").combobox({
                        multiple: false,
                        editable: false,
                        placeholder: 请选择表单模板,
                        listHeight: 100,
                        source: tabletComboxDatas == "" ? [] : eval('(' + tabletComboxDatas + ')')
                    });
                    if (selected == "") {
                        if (selectData.length > 0) {
                            selected = selectData[0].value;
                        }
                    }
                    $("#groupName").val(selected);
                    $("#groupName").trigger("change")
                    //alert(selected);
                    //alert(selectData[0].value);
                    //$("#groupName").combobox("option", "value", selected);
                    // $("#groupName").prev().attr("placeholder", selected);
                    //$("#groupName").prev().val(selected);
                    // 创建完毕后初始化
                    if (isNext == false) {
                        isShowNext = isNext;
                    }
                    if (formId) {
                        $("input[name='formDefId']").val(formId);
                    } else {
                        $("input[name='formDefId']").val("");
                    }
                    if (formItemId) {
                        formItemDefId = formItemId;
                    }
                    if (isCre == false) {
                        isCreate = isCre;
                    }
                    init();
                    setTimeout(function () {
                        // 初始化grid
                        buildGrid();
                        $("#URLForm_Div").hide();
                    }, 100);
                }
            });
            if (success) {
                // 在dialog中直接配置，如果需要销毁则先进行销毁操作
                if (callback) {
                    callback();
                } else {
					//$("#creatFormDialog").dialog({onClose: resetForm});
					var newHeight = $(".awsui-wizard-content-item").height() - $("#formTop").height() - $("#toolbar").height() - 30;
					$("#centerPanel").height(newHeight);
					try {
						if ($("#AWS_FormModel_Page_10").get(0).contentWindow.isURLForm) {
							options.items = [
								{
									"title": "基本信息"
								},
								{
									"title": "选择设备"
								},
								{
									"title": "表单设置"
								},
								{
									"title": "完成表单创建"
								}
							];
						}
					} catch (e) {
					}
					try {
						if ($("#AWS_FormModel_Page_9").get(0).contentWindow.isURLForm) {
							options.items = [
								{
									"title": "基本信息"
								},
								{
									"title": "选择设备"
								},
								{
									"title": "表单设置"
								},
								{
									"title": "完成表单创建"
								}
							];
						}
					} catch (e) {
					}
				}
                $("#awsui-wizard").wizard(options);
            }
        }
    }
}

// 表单上传
function uploadForm(type) {
	var obj = $("#fileUpload");
	if (type == "mobile") {
		obj = $("#mobileFileUpload");
	} else if (type == "tablet") {
		obj = $("#fileUpload");
	}
	setTimeout(function () {
		obj.upfile({
			sid: sessionId,
			appId: openAppId,
			groupValue: "TemplateUp",
			fileValue: "FormDesigner",
			filesToFilter: [["表单模板文件 (*.htm)", "*.htm"]],
			repositoryName: "!appresource",
			add: function (e, data) {
				var name = data.files[0].name;
				if (type == "mobile") {
					if (!name.endWith("_m.htm") && !name.endWith("_m.html")) {
						$.simpleAlert(请上传手机表单模板, "info", 2000);
						return false;
					}
				} else if (type == "tablet") {
					if (!name.endWith("_t.htm") && !name.endWith("_t.html")) {
						$.simpleAlert(请上传平板表单模板, "info", 2000);
						return false;
					}
				} else {
					if (!name.endWith(".htm") && !name.endWith(".html")) {
						$.simpleAlert(请上传电脑表单模板, "info", 2000);
						return false;
					}
				}
			},
			done: function (e, data) {
				var name = data.files[0].name;
				var result = data.result.data.result;
				var msg = data.result.data.msg;
				if (result == "ok") {
					$.simpleAlert(上传成功, "ok", 2000);
				} else {
					$.simpleAlert(msg, result, 2000);
				}
				var ok = "<div style=\"width: 27px;height: 27px; margin-left: -10px; float:left; background: url('../apps/_bpm.platform/img/model/form_designer/mark.png') no-repeat;\"></div>";
				var divStart = "<div name='uploadTip' style='padding-top: 5px;'>";
				var divEnd = "</div>";
				if (type == "pc") {
					uploadHtmlName = name;
					$("#pcUploadFileName").html(ok + divStart + uploadHtmlName + divEnd);
				} else if (type == "mobile") {
					uploadMobileHtml = name;
					$("#mobileUploadFileName").html(ok + divStart + uploadMobileHtml + divEnd);
				} else {
					uploadTabletHtml = name;
					$("#tabletUploadFileName").html(ok + divStart + uploadTabletHtml + divEnd);
				}
			}
		});
	}, 500);
}

function initThemeMove() {
	$(".themeItem").on("mouseenter", function () {
		var obj = $(this).next();
		var left = $(this).position().left + 22;
		var scroTop = $("#createMethodSetting").scrollTop();
		var top = $(this).position().top + 18 + scrollTopVal + scroTop;
		// 添加垂直滚动条偏移量
		var opacity = {
			position: "absolute",
			zIndex: 3,
			left: left,
			top: top,
			backgroundImage: "url(../apps/_bpm.platform/img/model/form_designer/bg.png)"
		};
		var hid = {
			left: -1132,
			top: -10000
		};
		$(".columnOpt").css(hid);
		obj.css(opacity);
	});
}

// 数据源区域
var gridData = [];

function buildGrid() {
	var obj = {
		width: 768, // 宽度
		// flexHeight: true,
		height: 173,
		editable: true,
		sortable: false, // 禁止排序
		wrap: false, // 单元格内容超出后内容隐藏显示
		scrollModel: {
			horizontal: false,
			vertical: true
		}, // 是否开启水平滚动
		numberCellWidth: 30,
		bottomVisible: false,
		topVisible: false,
		roundCorners: false,
		hoverMode: 'row',
		selectionModel: {
			type: 'row'
		}
	};
	obj.toolbar = {
		cls: 'ui-grid-toolbar',
		items: [{
			type: 'button',
			id: 'gridAdd',
			cls: 'blue',
			label: 新增,
			group: "ad",
			render: function () {
				handleAdd();
			}
		}, {
			type: 'button',
			id: 'gridDelete',
			cls: 'red',
			label: 删除,
			group: "ad",
			render: function () {
				handleDelete();
			}
		}]
	};
	var saveMenuCell = function (ui) {
		var $cell = ui.$cell;
		var row = ui.rowIndx;
		var allData = ui.data[row];
		var dataModel = ui.dataModel;
		var val = $cell.find("select").select2("data")[0].text;
		//ui.data[row].BO_NAME;//
		// 改变目标cell的值
		var target = $grid.awsGrid("getCell", {
			rowIndx: row,
			colIndx: 2
		});
		if (val == "") {
			val = 请选择实体模型;
			target.children("div").text(类型);
		}
		if (val == 请选择实体模型) {
			target.children("div").text(类型);
		} else {
			var tmpVal = val.substring(0, val.indexOf("【"));
			var isLocal = isLocalByName(tmpVal);
			var isMainForm = true;
			for (var i = 0; i < ui.data.length; i++) {
				var botype = ui.data[i]["BO_TYPE"];
				if (botype == 主表 && ui.rowIndx != i) {
					isMainForm = false;
					break;
				}
			}
			if (isMainForm) {
				target.children("div").text(主表);
				allData["BO_TYPE"] = 主表;
				if (val != "" && val != 请选择实体模型) {
					allData["BO_NAME"] = val;
					allData["isLocal"] = isLocal;
				}
			} else {
				if (val == "") {
					target.children("div").text(类型);
					val = 请选择实体模型;
				} else {
					target.children("div").text(子表);
					allData["BO_TYPE"] = 子表;
					if (val != "" && val != 请选择实体模型) {
						allData["BO_NAME"] = val;
						allData["isLocal"] = isLocal;
					}
				}
			}
		}
		dataModel.data[row] = allData;
		return val;
	};
	// 列名设置
	obj.colModel = [{
		title: "",
		dataIndx: 1,
		checkbox: true,
		id: "ck_parent",
		resizable: false,
		align: "center",
		sortable: false,
		width: 30
		/*,

		 render : function(ui) {
		 var rowData = ui.rowData, dataIndx = ui.dataIndx;
		 var val = rowData[dataIndx];
		 str = "";
		 if (val) {
		 str = "checked='checked'";
		 }
		 return "<input pid='ck_parent' " + str + " id='ck_" + ui.rowIndx
		 + "' type='checkbox'/>";
		 }*/
	}, {
		title: 数据模型,
		dataIndx: "BO_NAME",
		width: 593,
		editable: true,
		render: function (ui) {
			var local = !ui.rowData["isLocal"] ? "<span class='awsui-iconfont' style='margin-right: 4px;' title='" + 外部数据源 + "'>&#59354;</span>" : "";
			return "" + ui.rowData["BO_NAME"];
		},
		editor: function (ui) {
			initSelect(ui, metaDatas);
		},
		getEditCellData: saveMenuCell
	}, {
		title: 类型,
		width: 113,
		editable: false,
		align: "center",
		dataType: "string",
		dataIndx: "BO_TYPE"
	}];
	obj.dataModel = {
		data: gridData
	};
	if (typeof addNewTab != "undefined" && addNewTab) {
		$("#createMethodSetting").find("#themes").css("display", "");
		$(".awsui-wizard-content-item:first").show();
	}
	$grid = $("#AWS_MetaData_Map_Grid").awsGrid(obj);
	$grid.on("awsgridrowselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = true;
		$grid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	$grid.on("awsgridrowunselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = false;
		$grid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	$grid.on("awsgridcellclick", function (evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				$grid.awsGrid("selection", {
					type: 'row',
					method: 'remove',
					rowIndx: rowIndx
				});
			} else {
				$grid.awsGrid("selection", {
					type: 'row',
					method: 'add',
					rowIndx: rowIndx
				});
			}
			evt.stopPropagation();
			return false;
		}
	});
	$grid.on("awsgridquiteditmode", function (evt, ui) {
		if (evt.keyCode != 27 || evt.keyCode != 9) {
			// 保存当前正在编辑的单元格
			$grid.awsGrid("saveEditCell");
			//将gridoverflow重置
			reSetGridOverflow();
		}
	});
	$grid.on("load", function (evt, ui) {
	});
	if (isShowNext) {
		handleAdd();
	}
	$(".awsui-wizard-bar").remove()
}

function handleAdd() {
	var addData = {
		BO_NAME: 请选择实体模型,
		BO_TYPE: 类型
	};
	$grid.awsGrid("addRow", addData, "bottom");
}

function handleDelete() {
	var data = $grid.awsGrid("getRows");
	if (data.length >= 1) {
		var options = {
			title: 提示,
			content: 确定要删除选定的记录吗,
			onConfirm: function () {
				// 删除grid中所选中的行
				$grid.awsGrid("deleteRows", data);
			},
			onCancel: function () {
				return 1;
			}
		};
		$.confirm(options);
	} else {
		$.simpleAlert(请选择要删除的数据模型, "info", 2000);
	}
}

// 检测当前表明是否在app中
function checkBoName(boName) {
	for (var i = 0; i < metaDatas.length; i++) {
		var tempLabel = metaDatas[i][1];
		// var tempValue = metaDatas[i][0];
		if (boName == tempLabel) {
			return true;
		}
		// sources.push({label:tempLabel,value:tempValue});
	}
	return false;
}

// 初始化select
function initSelect(ui, arr) {
	if (typeof addNewTab != "undefined" && addNewTab) {
		addNewTab = false;
		$(".awsui-wizard-content-item:first").hide();
	}
	var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
	var sources = [];
	for (var i = 0; i < arr.length; i++) {
		var tempLabel = arr[i][1];
		var tempValue = arr[i][0];
		var isLocal = arr[i][2];
		sources.push({
			text: tempLabel,
			isLocal: isLocal,
			id: tempValue
		});
	}
	//var cellVal=$cell.
	var val = "";
	val = getSelectData(sources, data[rowIndx].BO_NAME);
	$cell.append("<select class='awsui-select2' style='width:99%;height:20px;' value='" + val + "' id='grid-tags'></select>");
	//value='"++"'
	var dataCell = $.trim(data[rowIndx][colIndx]);
	if (dataCell == "") {
		// 改变目标cell的值
		var target = $grid.awsGrid("getCell", {
			rowIndx: rowIndx,
			colIndx: 2
		});
		target.children("div").text(类型);
	}
	if (dataCell == 请选择实体模型 || dataCell == "") {
		dataCell = "";
	}
	//$("#grid-tags").val(dataCell);
	var w = 100;
	w = $("#grid-tags").parent().width() - 3;
	//selectVal:val,
	$("#grid-tags").select2({
		width: '100%',
		data: sources,
		templateResult: formatState,
		dropdownCssClass: "awsui-select2-dropdown-height"
	});
	$("#grid-tags").parent().find(".select2-selection--single").height(24);
	$("#grid-tags").on("select2:select", function (e) {
		var data = $grid.awsGrid("option").dataModel.data;
		var rowIndx = $grid.awsGrid("getSelectRowIndx");
		var record = $grid.awsGrid("getRowData", rowIndx);
		var isMainForm = true;
		for (var i = 0; i < data.length; i++) {
			var botype = data[i]["BO_TYPE"];
			if (botype == 主表 && rowIndx != i) {
				isMainForm = false;
				break;
			}
		}
		record["BO_TYPE"] = isMainForm ? 主表 : 子表;
		$grid.awsGrid("setEditData", record);
		$grid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: "BO_TYPE"
		});
	});
}

function getSelectData(datasource, title) {
	for (var i = 0; i < datasource.length; i++) {
		var data = datasource[i];
		var label = data.text;
		if (title == label) {
			return data.id;
		}
	}
	return "";
}

/**
 *设置Grid滚动条
 */
function setGridOverflow() {
	$("#AWS_MetaData_Map_Grid").removeClass("aws-grid-new").addClass("aws-grid-new");
}

/**
 *恢复grid的 滚动条
 */
function reSetGridOverflow() {
	$("#AWS_MetaData_Map_Grid").removeClass("aws-grid-new");
}

/**
 * 获取数据
 */
function getGridData() {
	var isCreate = true;
	// $('#AUTO_CREATE').prop("checked");
	var formstyle = "";
	// $('#FORM_STYLE').combobox("value");
	var barData = isCreate + ":" + formstyle;
	// 获取所有未保存的数据
	$grid.awsGrid("quitEditMode");
	var m = $grid.awsGrid("getEditData");
	var data = $grid.awsGrid("option").dataModel.data;
	var hasMainForm = false;
	for (var i = 0; i < data.length; i++) {
		var record = data[i];
		var botype = record["BO_TYPE"];
		if (botype == 主表) {
			hasMainForm = true;
			if (record['BO_NAME'] == undefined || record['BO_NAME'] == '' || record['BO_NAME'].indexOf(请选择实体模型) > -1) {
				$.simpleAlert(请设置主表数据模型, "info", 2000);
				return;
			}
			break;
		}
	}
	if (!hasMainForm) {
		$.simpleAlert(请先设置主表, "info", 2000);
		return;
	}
	if (m == null) {
		return false;
	}
	if (m.length == 0) {
		$.simpleAlert(请选择数据模型, "info", 2000);
		return false;
	}
	// 添加表单数据源重复校验
	var allData = data;
	var filedName = isRepeat(allData);
	if (filedName) {
		$.simpleAlert(存储 + "[" + filedName + "]" + 已经存在请重新选择, "info", 2000);
		return false;
	}
	for (var i = 0; i < m.length; i++) {
		var rec = m[i];
		var newFieldName = rec["BO_NAME"];
		/*var DM = $grid.awsGrid("option", "dataModel");
		 var count = DM.data.length;
		 // 遍历所有已经存在的字段
		 for (var j = 0; j < count - 1; j++) {

		 var record = $grid.awsGrid("getRowData", j);
		 if (i != j && record["BO_NAME"] == newFieldName) {// rowid不等于0时，并且自己不和自己去比
		 var fieldName = record["BO_NAME"];
		 // if (newFieldName.toUpperCase() == fieldName) {
		 $.simpleAlert("存储[" + newFieldName+ "]已经存在，请重新选择", "info", 2000);
		 return false;
		 // }
		 }

		 }
		 // 检查当前未保存元素是否有重复元素
		 var c = 0;
		 for (var x = 0; x < m.length; x++) {
		 var r = m[x];
		 var boName = r["BO_NAME"];
		 if (i != x && newFieldName == boName) {
		 c++;
		 }
		 }
		 if (c > 1) {
		 $.simpleAlert("存储[" + newFieldName
		 + "]已经存在，请重新选择", "info", 2000);
		 return false;
		 }*/
		// 检查手填写的表名称是否存在
		if (!checkBoName(newFieldName)) {
			$.simpleAlert(存储 + "[" + newFieldName + "]" + 不存在请重新选择, "info", 2000);
			return false;
		}
	}
	var bindDataStr1 = '_AWSFORMMODIFYCOUNT{' + m.length + '}AWSFORMMODIFYCOUNT_ ';
	var colM = $grid.awsGrid("option", "colModel");
	for (var i = 0, len = m.length; i < len; i++) {
		var rec = m[i];
		bindDataStr1 = bindDataStr1 + '_AWSFORMMODIFYRECORD' + i + '{';
		for (var colIndex = 0; colIndex < colM.length; colIndex++) {
			var fieldName = colM[colIndex].title;
			if (fieldName != '') {
				var dataIndx = colM[colIndex].dataIndx;
				var cellValue = rec[dataIndx];
				if (colIndex == 2) {
					if (String.valueOf(cellValue) != '') {
						bindDataStr1 = bindDataStr1 + '_' + dataIndx + '{' + cellValue + '}' + dataIndx + '_ ';
					}
				} else if (colIndex == 1) {
					for (var j = 0; j < metaDatas.length; j++) {
						var tempLabel = metaDatas[j][1];
						var tempValue = metaDatas[j][0];
						if (cellValue == tempLabel) {
							if (String.valueOf(tempValue) != '') {
								bindDataStr1 = bindDataStr1 + '_' + dataIndx + '{' + tempValue + '}' + dataIndx + '_ ';
							}
						}
					}
				}
			}
		}
		bindDataStr1 = bindDataStr1 + '}AWSFORMMODIFYRECORD' + i + '_ ';
	}
	return barData + ":" + bindDataStr1;
}

function isRepeat(array) {
	var hash = {};
	for (var i in array) {
		if (hash[array[i].BO_NAME]) {
			return array[i].BO_NAME;
		}
		hash[array[i].BO_NAME] = array[i].BO_NAME;
	}
	return false;
}

//改变表单类型
function changeFormType(isURL) {
	//var val=$(obj).val();
	if (isURL) {
		///$("#groupLabel").hide();
		//$("#groupNameSpan").hide();
		$("#toolbar").hide();
		$("#centerPanel").hide();
	} else {
		//$("#groupLabel").show();
		//$("#groupNameSpan").show();
		$("#toolbar").show();
		$("#centerPanel").show();
	}
}

function getURLFormIsCheck() {
	return $("#formURLType").check("option", "checked");
}

//检查表单URL
function checkURLForm() {
	var selectLength = $("div[name='layoutSelectIcon'][class='selectedIcon']").length;
	var clientType = getClientType();
	var pcURL = $("#pcURL").val();
	var mobileURL = $("#mobileURL").val();
	if (clientType.indexOf("pc") > -1 && clientType.indexOf("mobile") > -1) {
		if (pcURL == "") {
			$.simpleAlert(请填写表单链接地址, "info", 2000);
			return false;
		} else if (mobileURL == '') {
			$.simpleAlert(请填写手机表单链接地址, "info", 2000);
			return false;
		}
	} else if (clientType.indexOf("pc") == -1 && clientType.indexOf("mobile") > -1) {
		if (mobileURL == "") {
			$.simpleAlert(请填写手机表单链接地址, "info", 2000);
			return false;
		}
	} else if (clientType.indexOf("pc") > -1 && clientType.indexOf("mobile") == -1) {
		if (pcURL == "") {
			$.simpleAlert(请填写表单链接地址, "info", 2000);
			return false;
		}
	}
	return true;
}

String.prototype.trim = function () {
	return this.replace(/(^\s*)|(\s*$)/g, "");
};
/* 重写replaceall方法 */
String.prototype.replaceAll = function (reallyDo, replaceWith, ignoreCase) {
	if (!RegExp.prototype.isPrototypeOf(reallyDo)) {
		return this.replace(new RegExp(reallyDo, (ignoreCase ? "gi" : "g")), replaceWith);
	} else {
		return this.replace(reallyDo, replaceWith);
	}
};

function comDataToSelect2(selectData) {
	var datas = [];
	for (var i = 0, size_i = selectData.length; i < size_i; i++) {
		var da = selectData[i];
		datas.push({
			id: da.value,
			text: da.label
		});
	}
	return datas;
}

function isLocalByName(val) {
	for (var i = 0, size_i = metaDatas.length; i < size_i; i++) {
		var metaDatum = metaDatas[i];
		if (metaDatum[1].indexOf(val) == 0) {
			return metaDatum[2];
		}
	}
}

function formatState(data) {
	if (!data.id) {
		return "";
	}
	var isLocal = data.isLocal;
	var text = data.text;
	var option = "<div>";
	var local = !isLocal ? "<span class='awsui-iconfont' style='margin-right: 4px;font-size: 12px;' title='" + 外部数据源 + "'>&#59354;</span>" : "";
	option += "" + text;
	option += "</div>";
	return $(option);
}