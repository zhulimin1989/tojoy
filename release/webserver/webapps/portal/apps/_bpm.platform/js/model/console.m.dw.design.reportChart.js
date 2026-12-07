$(function () {
	var dataSetting = setting.dataSetting;
	// 加载地图文件
	if (dataSetting != null) {
		var paths = [];
		for (var i = 0, size = dataSetting.length; i < size; i++) {
			var data = dataSetting[i].coordinateData;
			if (data != null && dataSetting[i].type == "map") {
				if (data != null && data.mapType != null && data.mapJSPath != null && data.mapType != 'china') {
					paths.push(data.mapJSPath);
				}
			}
		}
		if (paths.length > 0) {
			loadMap(paths, 0, readyDo);
			return;
		}
	}
	readyDo();
	if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
		$(".node").unbind('click').addClass("disable");
		$("#saveBtn").remove();
	}
});

// 同步加载保持异步
function loadMap(paths, i, fnLast) {
	if (paths.length == i) {
		fnLast();
		return;
	}
	$.getScript(paths[i], function () {
		loadMap(paths, i + 1, fnLast);
	});
}

function readyDo() {
	initElementTool.init();
	$("#saveBtn").on("click", function () {
		saveDatas();
	});
	$("#testBtn").on("click", function () {
		previewDatas();
	});
	dwChartBuilder.buildChartBefore = function () {
		if (this.once) {
			this.extendJSON = escape($("#extendJSON").val());
			if (setting.dataSetting != null) {
				this.seriesExtendJSON = $.map(setting.dataSetting, function (obj) {
					return $.extend(true, {}, obj);
				});
			}
		} else {
			// 处理图表继承参数
			if ($("#extendJSON").val() != "") {
				var temp;
				eval("temp = " + $("#extendJSON").val());
				this.extendJSON = temp;
			} else {
				this.extendJSON = {};
			}
			if (setting.dataSetting != null) {
				this.seriesExtendJSON = $.map(setting.dataSetting, function (obj) {
					return $.extend(true, {}, obj);
				});
			}
			// 处理数据继承参数
			for (var i = 0, size = this.seriesExtendJSON.length; i < size; i++) {
				var extend = this.seriesExtendJSON[i];
				if (extend.extendJSON != null && extend.extendJSON != "") {
					try {
						var temp;
						eval("temp = " + unescape(extend.extendJSON));
						extend.extendJSON = temp;
					} catch (e) {
						extend.extendJSON = {};
					}
				}
			}
			this.buildExtendJSON();
			this.changeToOptionObj();
		}
	}
	dwChartBuilder.option = $.extend(true, {}, option);
	dwChartBuilder.runDWChart();
	$(window).on('resize', function (e) {
		initElementTool.initElements();
		dwChartBuilder.refreshChart();
	});
	bindMenu();
	try {
		parent.getDesignViewList($('#dwViewId').val());
		parent.urltool.init({
			dwViewId: $("#dwViewId").val(),
			button: $("#urlBtn")
		});
	} catch (e) {
	}
}

var initElementTool = {
	once: false,
	initElements: function () {
		var mh = $(window).height();
		$("#mainTable").height(mh);
		var ccontenth = mh - $(".chartTitle").outerHeight();
		$(".paramDiv").height(ccontenth);
		$(".chartshow").height(ccontenth);
		$(".rightParam").height(ccontenth - $(".rightMenu").outerHeight() - 10);
		$("#extendJSON").height(ccontenth - $(".rightMenu").outerHeight() - 27);
		$("#dataArea").height(ccontenth - $("#dataTool").outerHeight() - 34);
		var cw = $(".chartTitle").width();
		var btnsw = 0;
		$(".chartTitle button").each(function () {
			btnsw += $(this).outerWidth() + 19;
		});
		if (cw - btnsw < 730) {
			$("#selectRType").addClass("small");
			$("#selectRType .node span").each(function () {
				var text = $(this).text();
				if (text != "") {
					$(this).parent().attr("awsui-qtip", text);
					$(this).text("");
				}
			});
			if (cw - btnsw < 333) {
				$("#selectRType").width(cw - btnsw);
			} else {
				$("#selectRType").width("auto");
			}
		} else {
			$("#selectRType").removeClass("small");
			$("#selectRType .node span").each(function () {
				if ($(this).text() == "") {
					var tp = $(this).parent();
					$(this).text(tp.attr("awsui-qtip"));
					tp.removeAttr("awsui-qtip");
				}
			});
		}
		effectEvent.initLeftAndRight();
	},
	initOnceElements: function () {
		dataManager.initReportType();
		dataManager.initTypeSettingBtn($("#type").val())
		this.buildRightParamEle();
		dataManager.init(); // build Left
		this.initValue();
		effectEvent.initLRBtn();
		// setTimeout(function () {
		dataManager.showParamByType($("#type").val());
		// }, 1);
		this.once = true;
	},
	initValue: function () {
		var opt = noAtOption;
		var that = this;
		// 标题
		if (getVarByPath(opt, "title,show") === false) {
			this.setCloseState($("#style-title").find("tr:first"));
		} else {
			$("#style-titleSwitch").data("switcho").changeStatus(true)
		}
		$("#titleName").val(getVarByPath(opt, "title,text"));
		$("#subtext").val(getVarByPath(opt, "title,subtext"));
		$("#titleTop").val(getVarByPath(opt, "title,top"));
		var talign = getVarByPath(opt, "title,left");
		$("#titleAlign").customSelect(talign == "" ? "left" : talign);
		$("#titleTextSize").val(getVarByPath(opt, "title,textStyle,fontSize"));
		$("#titleTextColor").val(getVarByPath(opt, "title,textStyle,color"));
		// 图形
		$("#backgroundColor").val(getVarByPath(opt, "backgroundColor"));
		$("#toolformatter").val(this.getFunctionVal(getVarByPath(opt, "tooltip,formatter")));
		var tipboxType = getVarByPath(opt, "tooltip,trigger");
		$("#tipboxType").customSelect(tipboxType == "" ? "item" : tipboxType);
		// 标注
		if (getVarByPath(opt, "legend,show") === false) {
			this.setCloseState($("#style-legend").find("tr:first"));
		} else {
			$("#style-legendSwitch").data("switcho").changeStatus(true)
		}
		var legendArray = getVarByPath(opt, "legend,orient");
		if (legendArray == "vertical") {
			$("input[name=arrayType][value=vertical]").check("option", "checked", true);
		}
		var legendAlign = getVarByPath(opt, "legend,x");
		$("#legendAlign").customSelect(legendAlign == "" ? "left" : legendAlign);
		$("#legendColor").val(getVarByPath(opt, "legend,textStyle,color"));
		$("#legendTop").val(getVarByPath(opt, "legend,top"));
		$("#legendRight").val(getVarByPath(opt, "legend,right"));
		$("#legendBottom").val(getVarByPath(opt, "legend,bottom"));
		$("#legendLeft").val(getVarByPath(opt, "legend,left"));
		// 颜色选择器
		initColorPicker($("#titleTextColor"));
		initColorPicker($("#backgroundColor"));
		initColorPicker($("#legendColor"));
		// javascript编辑器
		initScriptEditor($("#toolformatter"), "提示框格式");
		// @公式
		$("#titleName").atFormula({
			sid: $("#sid").val(),
			width: 400,
			height: 150
		});
		$("#subtext").atFormula({
			sid: $("#sid").val(),
			width: 400,
			height: 150
		});
	},
	getValue: function (opt) {
		// 标题
		setOrCreater(opt, $("#style-titleSwitch").prop("checked"), "title,show");
		setOrCreater(opt, $("#titleName").val(), "title,text");
		setOrCreater(opt, $("#subtext").val(), "title,subtext");
		setOrCreater(opt, $("#titleTop").val(), "title,top");
		setOrCreater(opt, $("#titleAlign").val(), "title,left");
		setOrCreater(opt, $("#titleTextSize").val(), "title,textStyle,fontSize");
		setOrCreater(opt, $("#titleTextColor").val(), "title,textStyle,color");
		// 图形
		setOrCreater(opt, $("#backgroundColor").val(), "backgroundColor");
		setOrCreater(opt, this.builderFunctionVal($("#toolformatter").val()), "tooltip,formatter");
		setOrCreater(opt, $("#tipboxType").val(), "tooltip,trigger");
		// 标注
		setOrCreater(opt, $("#style-legendSwitch").prop("checked"), "legend,show");
		setOrCreater(opt, $("input[name=arrayType]:checked").val(), "legend,orient");
		setOrCreater(opt, $("#legendAlign").val(), "legend,x");
		setNullOrCreater(opt, $("#legendColor").val(), "legend,textStyle,color");
		setNullOrCreater(opt, $("#legendTop").val(), "legend,top");
		setNullOrCreater(opt, $("#legendRight").val(), "legend,right");
		setNullOrCreater(opt, $("#legendBottom").val(), "legend,bottom");
		setNullOrCreater(opt, $("#legendLeft").val(), "legend,left");
		return opt;
	},
	getFunctionVal: function (obj) {
		if (typeof obj == "object" && obj != null) {
			return obj.val;
		} else {
			return obj;
		}
	},
	builderFunctionVal: function (val) {
		try {
			if ($.trim(val).indexOf("function") == 0) {
				eval("var sd=" + val);
				return {
					isFunc: true,
					val: val
				}
			}
		} catch (e) {
			return val;
		}
		return val;
	},
	init: function () {
		if (!this.once) {
			this.initOnceElements();
		}
		this.initElements();
		if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
			$("svg[name=removeNode],svg[name=add]").remove();
		}
	},
	setCloseState: function (obj) {
		var objn = obj.next().find("div:first");
		if (objn.data("close")) {
			objn.attr("height", objn.height());
			objn.height(0);
			objn.data("close", true);
		} else {
			this.openOrClose(obj);
		}
	},
	openOrClose: function (objtr) {
		obj = objtr.next().find("div:first");
		if (obj.data("close") == null || obj.data("close") == false) {
			obj.attr("height", obj.height());
			obj.stop(true, false).animate({
				height: 0
			}, 300);
			obj.data("close", true);
		} else {
			var parentO = objtr.parent();
			if (parentO.attr("switch") == "true") { // 开关控制
				if (objtr.find("#" + parentO.attr("id") + "Switch").prop("checked") === false) {
					return;
				}
			}
			if (obj.attr("height") < 6) {
				obj.attr("height", obj.height("auto").height()).height(0);
			}
			obj.stop(true, false).animate({
				height: obj.attr("height")
			}, 300);
			obj.data("close", false);
		}
	},
	buildRightParamEle: function () {
		var html = "<tr><td colspan=\"2\" ><div class=\"childParam\"><table width=\"100%\"></table></td></tr>";
		var that = this;
		$(".paramBlock").each(function () {
			var trs = $(this).find("tr");
			// var isSwitch = $(this).attr("style-titleSwitch");
			var isSwitch = $(this).attr("switch");
			$(this).append(html);
			$(this).removeClass("init");
			var tablec = $(this).find(".childParam table");
			trs.each(function (k) {
				if (k == 0) {
					if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
					} else {
						$(this).on("click", function () {
							that.openOrClose($(this))
						});
					}
					if (isSwitch == "true") {
						var switchObj = $("<input type=\"checkbox\" id=\"" + $(this).parent().attr("id") + "Switch\" class=\"js-check-click\">").appendTo($(this).find("td:first"));
						var thattr = this;
						initSwitch(switchObj, false, function (a, b) {
							if (switchObj.prop("checked")) {
								that.openOrClose($(thattr));
							} else {
								that.setCloseState($(thattr));
							}
							$(this).data("upperStrataEvent").stopPropagation();
							return false;
						}, {
							w: 47,
							h: 18
						});
						switchObj.next().css("float", "right");
					}
				} else {
					$(this).appendTo(tablec);
				}
			});
		});
	}
}

function quickpreviewDatas() {
	previewDatas();
};

// 根据参数路径获取值
function getVarByPath(setObj, params) {
	if (params == null) {
		return;
	}
	var paramsPath = params.split(",");
	var temp = setObj;
	for (var i = 0, size = paramsPath.length; i < size; i++) {
		if (temp == null) {
			return "";
		}
		var key = paramsPath[i];
		if (/^array[0-9]+$/.test(key)) {
			// 数组
			key = parseInt(key.replace("array", ""), 10);
			temp = temp[key];
			continue;
		}
		temp = temp[key];
	}
	if (temp == null) {
		return "";
	} else {
		return temp;
	}
}

// 根据参数路径设置值(如果值为空则删除属性)，如果路径不在则创建
function setNullOrCreater(setObj, val, params) {
	var paramsPath = params.split(",");
	if (val == "") {
		var willDelF = paramsPath[paramsPath.length - 1];
		var temp = getVarByPath(setObj, params.replace("," + willDelF, ""));
		if (temp == null) {
			return;
		}
		delete temp[willDelF]
	} else {
		setOrCreater(setObj, val, params)
	}
}

// 根据参数路径设置值，如果路径不在则创建
function setOrCreater(setObj, val, params) {
	if (params == null) {
		return;
	}
	var paramsPath = params.split(",");
	var temp = setObj;
	for (var i = 0, size = paramsPath.length; i < size; i++) {
		var key = paramsPath[i];
		if (/^array[0-9]+$/.test(key)) {
			// 数组
			key = parseInt(key.replace("array", ""), 10);
			temp = temp[key];
			continue;
		}
		if (i == paramsPath.length - 1) {
			temp[key] = val;
			return;
		}
		if (typeof temp != "object") {
			temp = {};
			temp[key] = {};
		} else if (!temp[key]) {
			temp[key] = {};
		}
		temp = temp[key];
	}
}

// 公共属性
function buildElementJSON(isSave) {
	var opt = {};
	if (isSave) {
		// 避免预览时，会带出多余的数据
		$.extend(true, opt, option);
	}
	initElementTool.getValue(opt);
	// var seriesName= $("#seriesName").val();
	// setOrCreater(opt,seriesName,"series,array0,name");
	// var radius= $("#radius").val();
	// setOrCreater(opt,radius,"series,array0,radius");
	// String seriesName = option.getJSONArray(ReportConst.SERIES).getJSONObject(0).getString(ReportConst.NAME);
	return opt;
}

function getSaveOptions(isSave) {
	var opt = buildElementJSON(isSave);
	changeObjToJsonData(opt);
	var extendJSONstr = $("#extendJSON").val();
	var extendJSON;
	if (extendJSONstr != "") {
		try {
			eval("extendJSON = " + extendJSONstr);
		} catch (e) {
			$.simpleAlert("[扩展属性]格式不正确", "info", 2000);
			return false;
		}
	}
	// 精简存入
	var newOption = $.extend(true, {}, opt);
	newOption.series = null;
	newOption.toolbox = null;
	delete newOption.isDemo;
	var options = {
		chartOption: newOption,
		extendJSON: extendJSONstr
	};
	var dataSetting = dataManager.getAllJson();
	if (dataSetting == null || dataSetting == false) {
		return false;
	}
	setting.dataSetting = dataSetting;// 跟新页面缓存
	// if (value == "") {
	// $.simpleAlert("[值]不允许为空，请检查数据源配置信息");
	// return false;
	// }
	// if (name == "") {
	// $.simpleAlert("[系列]不允许为空，请检查数据源配置信息");
	// return false;
	// }
	options.type = dataManager.getChartType();
	options.chartDataSet = {
		dataSetting: dataSetting,
		pluginsParams: plugsManager.typePluginsParams[options.type]
	};
	return escape(JSON.stringify(options));
}

function changeObjToJsonData(opt) {
	if (typeof opt != "object") {
		return;
	}
	for (var i in opt) {
		var o = opt[i];
		if (typeof o == "function") {
			var k = {
				isFunc: true,
				val: o.toString()
			}
			opt[i] = k;
		} else {
			changeObjToJsonData(o);
		}
	}
}

function previewDatas() {
	doPOrSAjax({
		cmd: 'CONSOLE_M_DW_DESIGN_REPORT_CHART_PREVIEW'
	});
}

function saveDatas() {
	doPOrSAjax({
		cmd: 'CONSOLE_M_DW_DESIGN_REPORT_CHART_SAVE',
		save: true
	});
}

function doPOrSAjax(params) {
	var options = getSaveOptions(params.save);
	if (options === false) {
		return;
	}
	params['options'] = options;
	$(".button").attr("disabled", true);
	$(".button").addClass("disable");
	$.simpleAlert(params.save ? "正在保存..." : "正在获取数据...", "loading");
	params['dwViewId'] = $('#dwViewId').val();
	params['processGroupId'] = $('#processGroupId').val();
	params['appId'] = $('#appId').val();
	params['sid'] = $('#sid').val();
	awsui.ajax.request({
		url: './jd',
		type: 'POST',
		data: params,
		dataType: "json",
		alert: false,
		success: function (ro) {
			$.simpleAlert("close");
			$(".button").removeAttr("disabled");
			$(".button").removeClass("disable");
			if (ro.result == "ok") {
				if (params.save) {
					if (parent.changeList) {
						parent.changeList($('#dwViewId').val(), $('#processGroupId').val(), "");
					}
					$.simpleAlert('保存成功', 'ok', 2000);
				}
				dwChartBuilder.option = option = ro.option;
				dwChartBuilder.events = ro.events;
				dwChartBuilder.runDWChart();
			} else {
				$.simpleAlert(ro.msg, ro.result);
				setTimeout(function () {
					parent.errorAfertRefresh(ro.msg, window);
				}, 2000);
			}
		}
	});
}

function bindMenu() {
	var menuTbody = $("#rightParamTable>tbody");
	rtab.init($(".rtab.rightMenu"), 0, function (objs, thisobj) {
		var index = thisobj.attr("index");
		dataManager.showParamByType($("#type").val());
		menuTbody.each(function () {
			var reg = new RegExp("^" + index + "-");
			if (reg.test($(this).attr("id"))) {
				$(this).show();
			} else {
				$(this).hide();
			}
		});
	});
}

var showRulePlug = {
	option: {},
	openSet: function (opt) {
		var rule = opt.showRule;
		var buttons = [];
		if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
		} else {
			buttons.push({
					text: '确定',
					cls: "blue",
					handler: function () {
						if (opt.getValue) {
							var rowData = {
								"COLUMN_SHOWRULE": ""
							};
							FrmDialog.win().getDisplayValue(rowData)
							opt.getValue(rowData.COLUMN_SHOWRULE);
						}
					}
				}
			);
			if (rule) {
				buttons[1] = {
					text: '清除',
					cls: "green",
					handler: function () {
						$.confirm({
							title: "提示",
							content: "确定要清除该配置吗？",
							onConfirm: function () {
								if (opt.getValue) {
									opt.getValue("");
								}
								FrmDialog.close();
							}
						});
					}
				};
			}
		
		}
		buttons[buttons.length] = {
			text: '取消',
			handler: function () {
				FrmDialog.close();
			}
		};
		var winSize = autoWinSize();
		rule = typeof (rule) == "object" ? escape(JSON.stringify(rule)) : "";
		FrmDialog.open({
			height: winSize.height,
			width: winSize.width,
			buttons: buttons,
			title: "显示规则配置",
			url: './w',
			data: {
				rule: rule,
				rowIndx: -1,
				cmd: 'CONSOLE_M_DW_DESIGN_DATAGRID_SHOWRULE_CONFIG_OPEN',
				sid: $('#sid').val(),
				appId: $('#appId').val(),
				dataType: opt.dataType,
				valueType: opt.valueType,
				length: opt.length,
				boItemName: "ab",
				boName: $('#datasource').val(),
				processGroupName: $('#processGroupName').val(),
				processGroupId: $('#processGroupId').val()
			},
			id: "showRuleDialog"
		});
	}
}
var expressionPlug = {
	option: {},
	isUseCustom: function (val) {
		if (val == "" || val == null) {
			if (!(typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth)) {
				$("#customExpression").removeClass("disabled");
				$("#customExpression").removeAttr("disabled");
			}
		} else {
			$("#customExpression").addClass("disabled");
			$("#customExpression").attr("disabled", "disabled");
		}
	},
	openSet: function (opt) {
		var dialog = $("#expressionDialog");
		var rule = opt.expRule;
		if (opt.dataType != "DATE") {
			$("#dateExpression").parent().addClass("disable");
			$("#dateExpression").attr("disabled", "disabled");
			$("#dateExpression").customSelect(null);
			this.isUseCustom(null);
		} else {
			$("#dateExpression").parent().removeClass("disable");
			$("#dateExpression").removeAttr("disabled");
		}
		var buttons = [{
			text: '确定',
			cls: "blue",
			handler: function () {
				if (opt.getValue) {
					if (opt.getValue) {
						var nrule = null;
						var cval = $("#customExpression").val();
						var dval = $("#dateExpression").val();
						if (cval != "") {
							nrule = {
								customExpression: cval
							};
						}
						if (dval != "") {
							if (nrule == null) {
								nrule = {
									dateExpression: dval
								};
							} else {
								nrule.dateExpression = dval;
							}
						}
						opt.getValue(nrule);
					}
					dialog.dialog("close");
				}
			}
		}];
		if (rule) {
			buttons[1] = {
				text: '清除',
				cls: "green",
				handler: function () {
					$.confirm({
						title: "提示",
						content: "确定要清除该配置吗？",
						onConfirm: function () {
							if (opt.getValue) {
								opt.getValue(null);
							}
							dialog.dialog("close");
						}
					});
				}
			};
			if (rule.dateExpression != null && rule.dateExpression != "") {
				$("#dateExpression").customSelect(rule.dateExpression);
				this.isUseCustom(rule.dateExpression);
			} else {
				$("#dateExpression").customSelect("");
				this.isUseCustom(null);
			}
			$("#customExpression").val(rule.customExpression == null ? "" : rule.customExpression);
		} else {
			$("#dateExpression").customSelect("");
			this.isUseCustom(null);
			$("#customExpression").val("");
		}
		if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
			buttons = [];
		}
		buttons[buttons.length] = {
			text: '取消',
			handler: function () {
				dialog.dialog("close");
			}
		};
		dialog.dialog({
			title: "配置SQL表达式",
			buttons: buttons
		});
	}
}

// grid中select修改时onblur退出编辑
function selectblur() {
	grid.awsGrid("quitEditMode");
}

function isIE() {
	if (!!window.ActiveXObject || "ActiveXObject" in window)
		return true;
	else
		return false;
}

function getExplorer() {
	var explorer = window.navigator.userAgent;
	if (isIE()) {
		return "IE";
	}
	// firefox
	else if (explorer.indexOf("Firefox") >= 0) {
		return "Firefox";
	}
	// Chrome
	else if (explorer.indexOf("Chrome") >= 0) {
		return "Chrome";
	}
	// Opera
	else if (explorer.indexOf("Opera") >= 0) {
		return "Opera";
	}
	// Safari
	else if (explorer.indexOf("Safari") >= 0) {
		return "Safari";
	}
}

function autoWinSize() {
	var clientHeight = document.documentElement.clientHeight - 100;
	var clientWidth = document.documentElement.clientWidth * 0.85;
	var ex = getExplorer();
	var exheight = 24;
	if ("Firefox" == ex) {
		exheight += 10;
	}
	if ("IE" == ex) {
		exheight += 15;
	}
	if (clientWidth < 600) {
		clientWidth = 600;
	}
	if (clientWidth > 800) {
		clientWidth = 800;
	}
	if (clientHeight < 200) {
		clientHeight = 200;
	}
	if (clientHeight > 496) {
		clientHeight = 496 + exheight;
	}
	return {
		height: clientHeight,
		width: clientWidth
	}
}

// var setting = {
// dataSetting:[{
// type:"pie",
// data:{showColumn:"123",valueColumn:"55"}
// }]
// }
var dataManager = {
	oldOption: {},// 存储旧数据
	init: function () {
		plugsManager.init();
		var dataSetting = setting.dataSetting;
		this.add(dataSetting);
	},
	initReportType: function () {
		var that = this;
		$("#selectRType .node").each(function () {
			$(this).on("click", function () {
				var oldSel = $("#selectRType .node.sel");
				if (oldSel.is($(this))) {
					return false;
				}
				that.prevType = oldSel.attr("value");
				oldSel.removeClass("sel");
				var oldimg = oldSel.find("img");
				oldimg.attr("src", oldimg.attr("src").replace(/\-sel\.png$/, ".png"));
				$(this).addClass("sel");
				var newimg = $(this).find("img");
				newimg.attr("src", newimg.attr("src").replace(/\.png$/, "-sel.png"));
				dataManager.changeType();
			});
		});
	},
	getChartType: function () {
		return $("#selectRType .node.sel").attr("value");
	},
	add: function (dataSetting) {
		if (dataSetting == null) {
			var type = this.getChartType();
			this.buildTemplate(type, null);
		} else {
			for (var i = 0, size = dataSetting.length; i < size; i++) {
				var data = dataSetting[i];
				var node = this.buildTemplate(data.type, data);
				node.data("nodeSetting", data);
				node.data("showRule", data.showRule);
				node.data("expRule", data.expRule);
			}
		}
	},
	findParentObj: function (obj) {
		var p = $(obj).parent();
		if (p.attr("index")) {
			return p;
		} else {
			return this.findParentObj(p);
		}
	},
	// 寻找显示规则对应的字段类型
	findColumnByBtn: function (obj) {
		var selector = obj.parent().find("select");
		return this.findColumnByField(selector.val());
	},
	// 寻找对应的字段
	findColumnByField: function (field) {
		var field = field.push ? field[0] : field;//雷达多个值时取到数组，暂时规避错误
		for (var i = 0, size = columns.length; i < size; i++) {
			var value = columns[i].COLUMN_FIELD;
			if (columns[i].COLUMN_TABLE != null && columns[i].COLUMN_TABLE != "") {
				if (columns[i].COLUMN_FIELD.indexOf(".") == -1) {//有表名，但未有表名命名空间
					value = columns[i].COLUMN_TABLE + "." + columns[i].COLUMN_FIELD;
				}
			}
			if (field.replace(/.*\((.*)\)/, "$1") == value) {
				return columns[i];
			}
			if(field.indexOf(".") == -1 && value.indexOf(field) > -1){//field无表名命名空间
					return columns[i];
			}
		}
	},
	renderCombox: function (obj, defaultValue, otherConfig) {
		var data = [];
		for (var i = 0, size = getValues.length; i < size; i++) {
			var value = getValues[i][0];
			var name = getValues[i][1];
			data.push({
				value: value,
				text: name
			});
		}
		var optCom = {
			width: 177,
			height: 25,
			menuMaxHeight: 230,
			multiple: true,
			editable: false,
			sep: ",",
			data: data
		}
		if (defaultValue != null && defaultValue != "") {
			optCom.selectVal = defaultValue;
		}
		if (otherConfig != null) {
			$.extend(true, optCom, otherConfig);
		}
		obj.combobox(optCom);
	},
	buildOptionHtml: function (array, type, defaultValue, firstSelect) {
		var html = "";
		if (array.length > 0) {
			var isCheck = false;
			var selected = "selected";
			for (var i = 1, size = array.length; i < size; i++) {
				var value = array[i][0];
				var name = array[i][1];
				if (defaultValue == value) {
					isCheck = true;
				}
				html += "<option " + (defaultValue == value ? selected : "") + " value=\"" + value + "\">" + name + "</option>";
			}
			if (defaultValue == array[0][0]) {
				isCheck = false;
				firstSelect = true;
			}
			html = "<option " + (isCheck || !firstSelect ? "" : selected) + " value=\"" + array[0][0] + "\">" + array[0][1] + "</option>" + html;
		}
		if (html != "") {
			html = "<optgroup label=\"" + (type == 1 ? "分组字段" : "统计字段") + "\">" + html + "</optgroup>";
		}
		return html;
	},
	buildColumnsOptionHtml: function (defaultValue) {
		var html = "";
		for (var i = 0, size = columns.length; i < size; i++) {
			var value = columns[i].COLUMN_FIELD;
			var name = columns[i].COLUMN_LABEL;
			html += "<option " + (defaultValue == value ? "selected" : "") + " value=\"" + value + "\">" + name + "</option>";
		}
		return html;
	},
	getAllJson: function () {
		var that = this;
		var jsonArray = [];
		$("div[name=nodes]").each(function () {
			var seriesName = $(this).find("input[name=seriesName]").val();
			var dataJson = that.getJsonByNode($(this));
			if (dataJson == false) {
				return;
			}
			if (dataJson == null) {
				dataJson = {};
			}
			var nodeSetting = $(this).data("nodeSetting");
			var showRule = $(this).data("showRule");
			var expRule = $(this).data("expRule");
			if (nodeSetting != null) {
				$.extend(true, nodeSetting, dataJson);
				dataJson = nodeSetting;
			}
			dataJson.showRule = showRule;
			dataJson.expRule = expRule;
			dataJson.seriesName = seriesName;
			dataJson.type = $(this).attr("type");
			jsonArray.push(dataJson);
		});
		return jsonArray;
	},
	// 控制按钮的显示隐藏
	initTypeSettingBtn: function (type) {
		if (this[type].isAdd === false) {
			$("#dataTool svg[name=add]").remove();
		} else if ($("#dataTool svg[name=add]").length == 0) {
			var html = "<svg name=\"add\" class=\"icon icon-plus\"  onclick=\"dataManager.add()\" style=\"margin-right:6px;\" ><use xlink:href=\"#icon-plus\"/></svg>";
			$("#dataTool span").append(html);
		}
		$("#dataTool svg[name=typeSetting]").remove();
		var range = plugsManager.getRange();
		if (range != null && range.length > 0) {
			var html = "		<svg name=typeSetting class=\"icon icon-extension\" title=\"组件管理\"  style=\"margin-top: 2px;margin-right:6px;\" onclick=\"plugsManager.openPlugIn()\"><use xlink:href=\"#icon-extension\"/></svg>";
			$("#dataTool span").append(html);
		}
	},
	// 控制属性的显示隐藏
	showParamByType: function (type) {
		if (type == "map" || type == "gauge" || type == "treemap") {
			$("#style-legend").hide();
			$("#style-legendSwitch").data("switcho").changeStatus(false);
		} else {
			$("#style-legend").show();
			$("#style-legendSwitch").data("switcho").changeStatus(true);
		}
		if (type == "bar" || type == "scatter" || type == "line") {
			$("#tipboxType option[value=axis]").show();
		} else {
			if ($("#tipboxType").val() == "axis") {
				$("#tipboxType").customSelect("item");
			}
			$("#tipboxType option[value=axis]").hide();
		}
	},
	changeType: function (obj) {
		// 获取之前配置 暂时不做
		// $("div[name=nodes]").each(function(){
		// var seriesName = $(this).find("input[name=seriesName]").val();
		// var dataJson = dataManager.getJsonByNode($(this));
		// });
		this.oldOption[this.prevType] = this.getAllJson();
		option.series = [];
		// clear
		$("#dataArea").empty();
		var type = this.getChartType();
		// 请求默认配置
		this.add(this.oldOption[type]);
		this.initTypeSettingBtn(type);
		this.showParamByType(type);
		quickpreviewDatas();
	},
	getDefaultParams: function (params) {
		this.params = params;
		this.getStrValue = function (val, key) {
			var params = this.params;
			var dval = params[key] == null ? "" : params[key];
			return val != null && (val + "") != "" ? val : dval;
		}
		this.getValue = function (option, key) {
			// 如果option中的属性为null，则使用默认值，如果为“”则不使用
			var params = this.params;
			var dval = params[key] ? params[key] : "";
			if (option == null || option[key] == null) {
				return dval;
			}
			return option[key];
		}
		this.getArrayStrValue = function (val, key) {
			var params = this.params;
			var dval = params[key] ? params[key] : "";
			if (val == null) {
				return dval;
			}
			if (typeof val == "array") {
				return val.join();
			}
			return val != null && val != "" ? val : dval;
		}
		this.getHtmlStrByObj = function (obj, key) {
			if (obj == null && key != null) {
				return this.getStrValue(null, key);
			}
			// 如果是jsonObject 526 295
			if (typeof obj === 'object') {
				if (obj.isFunc != null) {// 如果是函数
					return obj.val;
				}
				return JSON.stringify(obj);
			}
			return obj;
		}
		this.buildObjByHtml = function (obj) {
			if (obj == null) {
				return null;
			}
			var val = obj.val();
			if (/^[0-9]*$/g.test(val)) {
				return val;
			}
			try {
				return JSON.parse(val);
			} catch (e) {
				return {
					isFunc: true,
					val: val
				};
			}
		}
		/*
		 * 设置参数，如果属性都为空则返回空 option={ params 需要设置的json setValue : {"key","value"} } params需要设置的json
		 */
		var that = this;
		this.setParam = function (option) {
			var params = option.params ? option.params : {};
			if (option.setValue != null) {
				for (var k in option.setValue) {
					var value = option.setValue[k];
					if (value != null && $.trim(value) != "") {
						params[k] = value;
					}
				}
			}
			if (option.setNumValue != null) {
				for (var k in option.setNumValue) {
					var value = itemStyleManager.parseNum($.trim(option.setNumValue[k]));
					if (value != null) {
						params[k] = value;
					}
				}
			}
			if (option.setStrArrayValue != null) {
				for (var k in option.setStrArrayValue) {
					var value = option.setStrArrayValue[k];
					if (value != null && $.trim(value) != "") {
						params[k] = value.split(",");
					}
				}
			}
			if (option.setNumArrayValue != null) {
				for (var k in option.setNumArrayValue) {
					var value = option.setNumArrayValue[k];
					if (value != null && $.trim(value) != "") {
						var values = value.split(",");
						var array = new Array();
						for (var i = 0, size = values.length; i < size; i++) {
							var val = itemStyleManager.parseNum($.trim(values[i]));
							if (val != null) {
								array.push(val);
							}
						}
						if (array.length > 0) {
							params[k] = array;
						}
					}
				}
			}
			if ($.isEmptyObject(params)) {
				return null;
			}
			return params;
		}
	}
}

function initColorPicker(obj) {
	obj.colorPicker({
		readOnly: false,
		init: function (elm, colors) { // colors is a different instance (not connected to colorPicker)
			elm.style.backgroundColor = elm.value;
			elm.style.color = colors.rgbaMixCustom.luminance > 0.22 ? '#222' : '#ddd';
		},
		draggable: false,
		appendTo: $("#frmMain").get(0)
	});
}

function initScriptEditor(obj, title) {
	var op = obj.parent();
	var icon = op.find(".scriptEditor.icon");
	if (icon.length == 0) {
		icon = $("<div class=\"scriptEditor icon\"><svg viewBox=\"0,0,40,30\"><path d=\"M26 23l3 3 10-10-10-10-3 3 7 7z M14 9l-3-3-10 10 10 10 3-3-7-7z M21.916 4.704l2.171 0.592-6 22.001-2.171-0.592 6-22.001z\"></path></svg></div>").appendTo(op);
		icon.attr("title", "打开编辑窗口");
	}
	obj.css({
		"min-width": 10,
		"width": obj.width() - icon.width() - 3,
		"margin-right": icon.width() + 3
	});
	// javaScript窗口
	if (initElementTool.javascriptEditor == null) {
		// 初始化code
		initElementTool.javascriptEditor = CodeMirror.fromTextArea($("#scriptEditor").get(0), {
			lineNumbers: true,
			matchBrackets: true,
			styleActiveLine: true,
			tabSize: 4,
			theme: 'night',
			mode: {
				name: "javascript",
				globalVars: true
			}
		});
		initElementTool.javascriptEditor.setSize(520, 272);
	}
	icon.off("click.script").on("click.script", function () {
		var buttons = [];
		if (!(typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth)) {
			buttons.push({
				text: '确定',
				cls: "blue",
				handler: function () {
					obj.val(initElementTool.javascriptEditor.getValue());
					sed.dialog("close");
				}
			}, {
				text: '清空',
				cls: "green",
				handler: function () {
					initElementTool.javascriptEditor.setValue("");
				}
			});
		}
		buttons.push({
			text: '取消',
			handler: function () {
				sed.dialog("close");
			}
		});
		var sed = $("#scriptEditorDialog");
		sed.dialog({
			title: title,
			buttons: buttons,
		});
		initElementTool.javascriptEditor.setValue(obj.val());
	});
}

// 单页布局
// 左侧静态图，
// 图形 改 样式
function initSwitch(obj, value, fn, opt) {
	var switchObj = obj.switchButton({
		swwidth: opt != null && opt.w ? opt.w : 60,
		swheight: opt != null && opt.h ? opt.h : 25,
		change: fn
	});
	if (switchObj) {
		obj.data("switcho", switchObj);
	}
	obj.data("switcho").changeStatus(value);
	if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
		switchObj.disable();
	}
}

function setSelect2Val(obj, values) {
	if (values == null) {
		return;
	}
	var valArray = values.split(",");
	var isTags = obj.data("select2").options.options.tags;
	if (isTags == "true" || isTags === true) {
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
	obj.val(valArray).trigger("change");
}

function getSelect2Val(obj, key, fn) {
	var ydatas = obj.select2('data')
	var y = [];
	for (var i = 0, size = ydatas.length; i < size; i++) {
		var value;
		if (fn) {
			value = fn(ydatas[i]);
		} else {
			value = ydatas[i][key];
		}
		y.push(value);
	}
	return y;
}

function fixedSelect(selobj, width) {
	var lew = 0;
	if (isIE()) {
		iew = -2;
	}
	selobj.width(width - 12 + lew);
	selobj.prev().width(width - 19 + lew);
	selobj.parent().width(width - 10 + lew);
}

var effectEvent = {
	leftHide: true,
	rightHide: true,
	CWIDTH: 1500,
	chartMin: 1500,
	initLRBtn: function () {
		var leftbtn = $(".backButton.left");
		var rightbtn = $(".backButton.right");
		var leftP = $(".paramDiv.left");
		var rightP = $(".paramDiv.right");
		var duration = 420;
		var that = this;
		var lw = leftP.outerWidth();
		var rw = rightP.outerWidth();
		leftbtn.click(function () {
			if ($(this).attr("state") == "close") {
				leftP.stop(true, false).animate({
					left: 0
				}, duration);
				$(this).stop(true, false).animate({
					left: 272
				}, {
					duration: duration,
					done: function () {
						leftbtn.find("svg").html("<use  xlink:href='#icon-double-left' \>");
						leftbtn.attr("state", "open");
					}
				});
			} else {
				leftP.stop(true, false).animate({
					left: that.leftMin
				}, duration);
				$(this).stop(true, false).animate({
					left: lw + that.leftMin
				}, {
					duration: duration,
					done: function () {
						leftbtn.find("svg").html("<use  xlink:href='#icon-double-right' \>");
						leftbtn.attr("state", "close");
					}
				});
			}
		});
		rightbtn.click(function () {
			if ($(this).attr("state") == "close") {
				rightP.stop(true, false).animate({
					right: 0
				}, duration);
				$(this).stop(true, false).animate({
					right: 317
				}, {
					duration: duration,
					done: function () {
						rightbtn.find("svg").html("<use  xlink:href='#icon-double-right' \>");
						rightbtn.attr("state", "open");
					}
				});
			} else {
				rightP.stop(true, false).animate({
					right: that.rightMin
				}, duration);
				$(this).stop(true, false).animate({
					right: rw + that.rightMin
				}, {
					duration: duration,
					done: function () {
						rightbtn.find("svg").html("<use  xlink:href='#icon-double-left' \>");
						rightbtn.attr("state", "close");
					}
				});
			}
		});
	},
	initLeftAndRight: function () {
		var leftP = $(".paramDiv.left");
		var rightP = $(".paramDiv.right");
		var leftbtn = $(".backButton.left");
		var rightbtn = $(".backButton.right");
		// 初始状态
		rightbtn.hide().css("right", 278)
		rightbtn.find("svg").html("<use  xlink:href='#icon-double-left' \>");
		rightbtn.attr("state", "close");
		leftbtn.hide().css("left", 233)
		leftbtn.find("svg").html("<use  xlink:href='#icon-double-right' \>");
		leftbtn.attr("state", "close");
		effectEvent.beginL = false;
		effectEvent.beginR = false;
		effectEvent.leftHide = true;
		effectEvent.rightHide = true;
		var lw = leftP.outerWidth();
		var rw = rightP.outerWidth();
		var mw = $(window).width();
		if (mw > this.CWIDTH) {
			// 屏幕足够大
			leftP.css("left", 0);
			rightP.css("right", 0);
			$(".chartshow").css({
				width: mw - lw - rw,
				left: lw
			});
			// 删除收缩事件
			leftP.off("mouseover.left");
			leftP.off("mouseout.left");
			rightP.off("mouseover.right");
			rightP.off("mouseout.right");
			leftP.css({
				"border-right-width": "1px"
			});
			rightP.css({
				"border-left-width": "1px"
			});
			// leftbtn.hide();
			// rightbtn.hide();
		} else {
			// 屏幕不足够大
			this.leftMin = 0;
			this.rightMin = 0;
			$(".backButton svg").css("margin-top", leftbtn.height() / 2 - 40);
			if (mw > this.chartMin) {
				// 如果窗体大于最小图形宽度
				var twosidew = (mw - this.chartMin) / 2
				$(".chartshow").css({
					width: this.chartMin - 32,
					left: twosidew + 16
				});
				this.leftMin = 0 - (lw - twosidew);
				this.rightMin = 0 - (rw - twosidew);
			} else {
				// 如果窗体小于等于最小图形宽度，则让图形占全屏
				$(".chartshow").css({
					width: mw - 30,
					left: 15
				});
				this.leftMin = 0 - (lw);
				this.rightMin = 0 - (rw);
			}
			leftP.css({
				"left": this.leftMin,
				"border-right-width": "0px"
			});
			rightP.css({
				"right": this.rightMin,
				"border-left-width": "0px"
			});
			leftbtn.css("left", lw + this.leftMin).show();
			rightbtn.css("right", rw + this.rightMin).show();
			// 绑定收缩事件
			leftbtn.off("mouseover.left").on("mouseover.left", function () {
				return;
				if (effectEvent.beginL) {
					// 防止多次处理
					return;
				}
				effectEvent.beginL = true;
				$(this).stop(true, false).animate({
					left: 0
				}, {
					duration: 420,
					step: function (a, b) {
						if (a > -20 && effectEvent.leftHide) {
							effectEvent.leftHide = false;
							leftbtn.show().stop(true, false).animate({
								left: 273
							}, 100);
						}
					},
					done: function () {
						effectEvent.beginL = false;
					}
				});
			});
			rightP.off("mouseover.right").on("mouseover.right", function (e) {
				return;
				if (effectEvent.beginR) {
					// 防止多次处理
					return;
				}
				effectEvent.beginR = true;
				$(this).stop(true, false).animate({
					right: 0
				}, {
					duration: 420,
					step: function (a, b) {
						if (a > -20 && effectEvent.rightHide) {
							if (effectEvent.beginR) { // 解决窗口最大化时会莫名调用mouseover（仅right调用）
								effectEvent.rightHide = false;
								rightbtn.show().stop(true, false).animate({
									right: 318
								}, 100);
							}
						}
					},
					done: function () {
						effectEvent.beginR = false;
					}
				});
			});
		}
		leftP.show();
		rightP.show();
	}
}

function noSupport() {
	$.simpleAlert("请在运行时执行此功能", "info", 2000);
}

function AWSDWExportDataPop(obj, event) {
	noSupport();
}

function printFormDataBySingleRecord() {
	noSupport();
}

var showChartDataView = {
	open: function () {
		noSupport();
	}
}
