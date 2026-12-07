$(function () {
});
var dynamicRule = {
	config: window.ruleControl,
	parsedConfig: window.parsedRuleControl,
	collectionFields: [],//合集字段
	displayFields: [],
	requiredFields: [],
	modifyFields: [],
	calcRules: [],
	count:0,
	commonGridChange: [],
	requiredTooltip: {},//必填业务提示
	initConfig: function () {
		if (dynamicRule.config) {
			var displayRule = dynamicRule.config.displayRule;
			var requiredRule = dynamicRule.config.requiredRule;
			var modifyRule = dynamicRule.config.modifyRule;
			for (var i = 0; i < displayRule.length; i++) {
				var expressions = displayRule[i].expressions;
				for (var j = 0; j < expressions.length; j++) {
					if (expressions[j].type == "field") {
						dynamicRule.collectionFields.push(expressions[j].expression);
						dynamicRule.displayFields.push(expressions[j].expression);
					}
				}
				var rules = displayRule[i].rules;
				for (var j = 0; j < rules.length; j++) {
					var domId = rules[j].domId;
					if (domId.indexOf(".") > -1) {
						domId = domId.split(".")[1];
					}
					var item = dynamicRule.findBoItem(domId, "visible");
					var isMobile = $("#isMobile").val() == 'true' ? true : false;
					if (isMobile) {
						var itemUI = dynamicRule.findBoItem(domId, "required");
						if (!itemUI.is(":visible") || item.css("display") == "none") {
							item.data("originVisible", false);
						} else {
							item.data("originVisible", true);
						}
					} else {
						item.data("originVisible", UIValidate.isOriginShow(item));
					}
					if (rules[j].dom == 'field') {
						item.data("originLabel", $("label[for='" + domId + "']").html());
					} else if (rules[j].dom == 'divregion') {
						item.data("originLabel", $("#" + domId).html());
					} else if (rules[j].dom == 'grid') {
						item = $("table[bodefname='" + domId + "']");
						item.data("originVisible", UIValidate.isOriginShow(item));
					}
				}
			}
			for (var i = 0; i < requiredRule.length; i++) {
				var expressions = requiredRule[i].expressions;
				for (var j = 0; j < expressions.length; j++) {
					if (expressions[j].type == "field") {
						dynamicRule.collectionFields.push(expressions[j].expression);
						dynamicRule.requiredFields.push(expressions[j].expression);
					}
				}
				var rules = requiredRule[i].rules;
				for (var j = 0; j < rules.length; j++) {
					if (rules[j].domType == "field") {
						var dom = rules[j].dom;
						if (dom.indexOf(".") > -1) {
							dom = dom.split(".")[1];
						}
						var item = dynamicRule.findBoItem(dom, "required");
						if (item.attr("type") == "text/plain") {
							item.closest("td").data("originRequired", item.parent().hasClass("required"));
						} else {
							item.data("originRequired", item.parent().hasClass("required"));
						}
					}
					if (rules[j].required == "required" && rules[j].domType == "field") {
						if(rules[j].tip!="") {
							dynamicRule.requiredTooltip[rules[j].dom] = rules[j].tip;
						}
					}
				}
			}
			for (var i = 0; i < modifyRule.length; i++) {
				var expressions = modifyRule[i].expressions;
				for (var j = 0; j < expressions.length; j++) {
					if (expressions[j].type == "field") {
						dynamicRule.collectionFields.push(expressions[j].expression);
						dynamicRule.modifyFields.push(expressions[j].expression);
					}
				}
			}
		}
	},
	analysisExpression: function (expressions, field, value, rowData) {//解析表达式
		var flag = true;
		for (var i = 0; i < expressions.length; i++) {
			var expression = expressions[i];
			fieldValue = "";
			if (expression.type == "field" && expression.expression == field) {//符合当前动态字段
				fieldValue = value;
			} else if (expression.type == "field") {//当前动态字段的条件组的其他条件
				var expressionv = expression.expression;
				if (expression.expression.indexOf(".") > -1) {
					expressionv = expression.expression.split(".")[1];
				}
				if (rowData) {
					fieldValue = rowData[expressionv];
				} else {
					fieldValue = ui(expressionv);
				}
			} else {//自定义条件
				fieldValue = expression.expression;
				if (fieldValue.indexOf("@") > -1) {
					fieldValue = dynamicRule.executeAtScript(expression.expression);
				}
				fieldValue = fieldValue.toUpperCase();
			}
			//判断表达式是否成立
			var juge = expression.juge;
			var expressionValue = expression.value;
			if (expressionValue.indexOf("@") > -1) {
				expressionValue = dynamicRule.executeAtScript(expression.value);
			}
			flag = flag && dynamicRule.evalExpression(fieldValue, juge, expressionValue, expression.fieldType);
		}
		return flag;
	},
	analysisDisplayRule: function (rules, expressionResult) {//解析显示规则
		if (expressionResult) {//表达式成立
			for (var i = 0; i < rules.length; i++) {
				var rule = rules[i];
				var display = rule.display;
				var domId = rule.domId;
				if (domId.indexOf(".") > -1) {
					domId = rule.domId.split(".")[1];
				}
				if (rule.dom == "field") {
					var requiredItem = dynamicRule.findBoItem(domId, "required");
					if (requiredItem.attr("type") == "text/plain") {
						if (requiredItem.parent().hasClass("required")) {
							if (display == "hide") {
								requiredItem.parent().addClass("hiderequired");
							} else {
								requiredItem.parent().removeClass("hiderequired");
							}
						} else {
							requiredItem.parent().removeClass("hiderequired");
						}
					} else {
						if (requiredItem.parent().hasClass("required")) {
							if (display == "hide") {
								requiredItem.parent().addClass("hiderequired");
							} else {
								requiredItem.parent().removeClass("hiderequired");
							}
						} else {
							requiredItem.parent().removeClass("hiderequired");
						}
					}
					if (display == "hide") {
						uiVisible(domId, false)
					} else if (display == "show") {
						uiVisible(domId, true);
					} else if (display == "label") {
						//更改标题
						$("label[for='" + domId + "']").html(rule.labelName);
					}
				} else if (rule.dom == "grid") {
					if ($("#" + domId).length > 0) {
						display == "hide" ? $("#" + domId).parent().hide() : $("#" + domId).parent().show();
					} else {
						display == "hide" ? $("[bodefname=" + domId + "]").parent().hide() : $("[bodefname=" + domId + "]").parent().show();
					}
					if (display == "show") {
						var commonGrid = $("[bodefname=" + domId + "]");
						var formItemId = commonGrid.attr("formitemid");
						if (window.AWSCommonGrid) {
							AWSCommonGrid.setGridTableWidth(formItemId);
							AWSCommonGrid.resizeGridContentHeight(formItemId);
						}
					}
				} else {//区域
					if (display == "hide") {
						$("#" + domId).hide();
					} else if (display == "show") {
						$("#" + domId).show();
						//重新自适应组件宽度
						var boItemList = $("#boItemList").val().split(";");
						for (var j = 0; j < boItemList.length; j++) {
							if (boItemList[j] != '') {
								if ($("#" + domId).find("#" + boItemList[j]).length > 0) {
									AWSFormUI.setComponentAutoWidth(boItemList[j]);
								}
							}
						}
						if (window.AWSGrid && AWSGrid.list.length > 0) {//ajax子表
							for (var k1 = 0, k2 = AWSGrid.list.length; k1 < k2; k1++) {
								var gridName = AWSGrid.list[k1];
								if ($("#" + domId).find("div[id='" + gridName + "']").length > 0) {
									grid = AWSGrid.getGrid(gridName);
									if (grid != null) {// Ajax子表的情况
										grid.awsGrid('option', 'width', $("#" + domId).width()).awsGrid('refresh');
									} else {
										AWSGrid.initGrid(gridName);
									}
								}
							}
						}
						$("#" + domId).find("table[commongrid='commongrid']").each(function () {//普通子表
							var commonGrid = $(this);
							var formItemId = commonGrid.attr("formitemid");
							AWSCommonGrid.setGridTableWidth(formItemId);
							AWSCommonGrid.resizeGridContentHeight(formItemId);
						});
					} else if (display == "label") {
						//更改内容
						$("#" + domId).html(rule.labelName);
					}
				}
			}
		} else {//表达式不成立 恢复成原始状态
			var readOnly = $("#readonly").val();
			if (readOnly == "false") {
				for (var i = 0; i < rules.length; i++) {
					var rule = rules[i];
					var domId = rule.domId;
					if (domId.indexOf(".") > -1) {
						domId = rule.domId.split(".")[1];
					}
					var item = dynamicRule.findBoItem(domId, "visible");
					if (rule.dom == 'grid') {
						item = $("table[bodefname='" + domId + "']");
					}
					var originVisible = item.data("originVisible");
					if (originVisible == null) {
						originVisible = true;
					}
					var originLabel = item.data("originLabel");
					if (rule.dom == "field") {
						var requiredItem = dynamicRule.findBoItem(domId, "required");
						if (requiredItem.attr("type") == "text/plain") {
							if (requiredItem.parent().hasClass("required")) {
								if (!originVisible) {
									requiredItem.parent().addClass("hiderequired");
								} else {
									requiredItem.parent().removeClass("hiderequired");
								}
							} else {
								requiredItem.parent().removeClass("hiderequired");
							}
						} else {
							if (requiredItem.parent().hasClass("required")) {
								if (!originVisible) {
									requiredItem.parent().addClass("hiderequired");
								} else {
									requiredItem.parent().removeClass("hiderequired");
								}
							} else {
								requiredItem.parent().removeClass("hiderequired");
							}
						}
						if (rule.display != 'label') {
							originVisible ? uiVisible(domId, true) : uiVisible(domId, false);
						} else {
							//还原标题
							$("label[for='" + domId + "']").html(originLabel);
						}
					} else if (rule.dom == "grid") {
						if ($("#" + domId).length > 0) {
							originVisible ? $("#" + domId).parent().show() : $("#" + domId).parent().hide();
						} else {
							originVisible ? $("[bodefname=" + domId + "]").parent().show() : $("[bodefname=" + domId + "]").parent().hide();
						}
						if (originVisible) {
							if (window.AWSGrid && AWSGrid.list.length > 0) {//ajax子表
								for (var l1 = 0, l2 = AWSGrid.list.length; l1 < l2; l1++) {
									var gridName = AWSGrid.list[l1];
									if ($("div[id='" + gridName + "']").length > 0) {
										var grid = AWSGrid.getGrid(gridName);
										if (grid != null) {// Ajax子表的情况
											if ($("#" + domId).length > 0 && $("#" + domId).width()) {
												grid.awsGrid('option', 'width', $("#" + domId).width()).awsGrid('refresh');
											}
										} else {
											AWSGrid.initGrid(gridName);
										}
									}
								}
							}
							$("#" + domId).find("table[commongrid='commongrid']").each(function () {//普通子表
								var commonGrid = $(this);
								var formItemId = commonGrid.attr("formitemid");
								AWSCommonGrid.setGridTableWidth(formItemId);
								AWSCommonGrid.resizeGridContentHeight(formItemId);
							});
						}
					} else {//区域
						if (rule.display != 'label') {
							originVisible ? $("#" + domId).show() : $("#" + domId).hide();
							if (originVisible) {
								//重新自适应组件宽度
								var boItemList = $("#boItemList").val().split(";");
								for (var j = 0; j < boItemList.length; j++) {
									if (boItemList[j] != '') {
										if (boItemList[j] && $("#" + domId).find("#" + boItemList[j]).length > 0) {
											AWSFormUI.setComponentAutoWidth(boItemList[j]);
										}
									}
								}
								if (window.AWSGrid && AWSGrid.list.length > 0) {//ajax子表
									for (var k1 = 0, k2 = AWSGrid.list.length; k1 < k2; k1++) {
										var gridName = AWSGrid.list[k1];
										if ($("#" + domId).find("div[id='" + gridName + "']").length > 0) {
											grid = AWSGrid.getGrid(gridName);
											if (grid != null) {// Ajax子表的情况
												if ($("#" + domId).length > 0 &&$("#" +gridName ).closest("#table_container")&& $("#" +gridName ).closest("#table_container").width()>0) {
													grid.awsGrid('option', 'width', $("#" +gridName ).closest("#table_container").width()).awsGrid('refresh');
												}
											} else {
												AWSGrid.initGrid(gridName);
											}
										}
									}
								}
								$("#" + domId).find("table[commongrid='commongrid']").each(function () {//普通子表
									var commonGrid = $(this);
									var formItemId = commonGrid.attr("formitemid");
									AWSCommonGrid.setGridTableWidth(formItemId);
									AWSCommonGrid.resizeGridContentHeight(formItemId);
								});
							}
						} else {
							//还原内容
							$("#" + domId).html(originLabel);
						}
					}
				}
			}
		}
		for (var i = 0; i < rules.length; i++) {
			var rule = rules[i];
			var display = rule.display;
			if (display == "refreshDW") {
				var dwId = rule.dwId;
				var dwMap = rule.dwMap;
				var conditions = [];
				if (dwMap && dwMap != '') {
					var framesrc = $("#" + dwId).attr("framesrc");
					if (framesrc) {
						var params = dynamicRule.getParams(framesrc);
						for (var key in params) {
							if (key == "condition") {
								conditions = eval(params[key]);
							}
						}
						var dwMapJ = awsui.decode(dwMap);
						for (var j = 0; j < dwMapJ.length; j++) {
							var formField = dwMapJ[j].formField.split(".")[1];
							var tp = dwMapJ[j].tp;
							var cp = dwMapJ[j].cp;
							var fd = dwMapJ[j].fd;
							var c;
							for (var m = 0; m < conditions.length; m++) {
								if (conditions[m].fd == fd) {
									c = conditions[m];
								}
							}
							if (c) {
								c.cv = ui(formField);
							} else {
								var condition = {};
								condition.tp = tp;
								condition.cp = cp;
								condition.fd = fd;
								var val = ui(formField);
								if (val != "") {
									condition.cv = val;
									conditions.push(condition);
								}
							}
						}
						var newUrl = "";
						for (var key in params) {
							if (key != "condition") {
								newUrl += (key + "=" + params[key] + "&");
							}
						}
						newUrl = newUrl + "condition=" + encodeURIComponent(awsui.encode(conditions));
						$("#" + dwId).children("iframe").attr("src", framesrc.split("?")[0] + "?" + newUrl);
					}
				}
			}
		}
		if (typeof (window.displayRuleExtEvent) == "function") {//判断是否有补偿事件
			displayRuleExtEvent(rules, expressionResult);
		}
		$("#awsui_tooltip").remove();
		$("div[id^=tooltip_]").remove();
	},
	analysisRequiredRule: function (rules, expressionResult, isGrid, isEditGrid, boDefName) {//解析必填规则
		isGrid = isGrid || false;
		if (expressionResult) {//表达式成立
			for (var i = 0; i < rules.length; i++) {
				var rule = rules[i];
				var required = rule.required;
				var dom = rule.dom;
				if (dom.indexOf(".") > -1) {
					dom = rule.dom.split(".")[1];
				}
				if (rule.domType == "field" && !isGrid) {
					var diaplayItem = dynamicRule.findBoItem(dom, "visible");
					required == "required" ? uiRequiredClass(dom, true) : uiRequiredClass(dom, false);
					if (required == "required") {
						if (diaplayItem.css("display") == "none" || dynamicRule.ifReadOnly(dom)) {//隐藏或只读时
							var requiredItem = dynamicRule.findBoItem(dom, "required");
							//隐藏必填符号
							if (requiredItem.attr("type") == "text/plain") {
								if (requiredItem.parent().hasClass("required")) {
									requiredItem.parent().addClass("hiderequired");
								}
							} else {
								if (requiredItem.parent().hasClass("required")) {
									requiredItem.parent().addClass("hiderequired");
								}
							}
						}
					}
				} else if (rule.domType == "grid" && isGrid) {//子表记录是否为空
					if (required == "required") {//子表记录不能为空
						var formItemModelId = rule.formItemModelId;
						var girdType = dynamicRule.checkGridType(formItemModelId, dom);
						if (!isEditGrid) {//校验除了ajax子表
							if (girdType == "common" || girdType == "multicolumn") {//普通子表和折列子表
								if ($("#TotalCount-" + formItemModelId).val() == 0) {
									$.simpleAlert(rule.tip, "info", 2000);
									return false;
								}
							}
						} else if (isEditGrid && boDefName) {//校验指定ajax子表
							if (girdType == "grid" && dom == boDefName) {//ajax子表
								if (window.AWSGrid) {
									var gridData = AWSGrid.getGrid(dom).awsGrid("getData");
									if (gridData.length == 0) {
										$.simpleAlert(rule.tip, "info", 2000);
										return false;
									}
								}
							}
						}
					}
				}
			}
		} else {
			for (var i = 0; i < rules.length; i++) {
				var rule = rules[i];
				var required = rule.required;
				var dom = rule.dom;
				if (dom.indexOf(".") > -1) {
					dom = rule.dom.split(".")[1];
				}
				if (rule.domType == "field" && !isGrid) {
					var requiredItem = dynamicRule.findBoItem(dom, "required");
					var originRequired = requiredItem.data("originRequired");
					if (requiredItem.attr("type") == "text/plain" || requiredItem.hasClass("edui-default")) {
						originRequired = requiredItem.closest("td").data("originRequired");
					}
					originRequired ? uiRequiredClass(dom, true) : uiRequiredClass(dom, false);
					if (originRequired) {
						diaplayItem = dynamicRule.findBoItem(dom, "visible");
						if (diaplayItem.css("display") == "none" || dynamicRule.ifReadOnly(dom)) {//隐藏或只读时
							//隐藏必填符号
							if (requiredItem.attr("type") == "text/plain") {
								if (requiredItem.parent().hasClass("required")) {
									requiredItem.parent().addClass("hiderequired");
								}
							} else {
								if (requiredItem.parent().hasClass("required")) {
									requiredItem.parent().addClass("hiderequired");
								}
							}
						}
					}
				}
			}
		}
		return true;
	},
	analysisModifyRule: function (rules, expressionResult) {//解析修改规则
		if (expressionResult) {
			for (var i = 0; i < rules.length; i++) {
				var rule = rules[i];
				var modify = rule.modify;
				var dom = rule.dom;
				if (dom.indexOf(".") > -1) {
					dom = rule.dom.split(".")[1];
				}
				if ($(dom + "_Readonly").length == 0) {//不是只读
					modify == "modify" ? uiEditable(dom, true) : uiEditable(dom, false);
					var requiredItem = dynamicRule.findBoItem(dom, "required");
					if (requiredItem.attr("type") == "text/plain") {
						if (requiredItem.parent().hasClass("required")) {
							if (modify != "modify") {
								requiredItem.parent().addClass("hiderequired");
							} else {
								requiredItem.parent().removeClass("hiderequired");
							}
						}
					} else {
						if (requiredItem.parent().hasClass("required")) {
							if (modify != "modify") {
								requiredItem.parent().addClass("hiderequired");
							} else {
								requiredItem.parent().removeClass("hiderequired");
							}
						}
					}
				}
			}
		} else {
			for (var i = 0; i < rules.length; i++) {
				var rule = rules[i];
				var modify = rule.modify;
				var dom = rule.dom;
				if (dom.indexOf(".") > -1) {
					dom = rule.dom.split(".")[1];
				}
				if ($(dom + "_Readonly").length == 0) {//不是只读
					uiEditable(dom, true);
					var requiredItem = dynamicRule.findBoItem(dom, "required");
					if (requiredItem.attr("type") == "text/plain") {
						if (requiredItem.parent().hasClass("required")) {
							requiredItem.parent().removeClass("hiderequired");
						}
					} else {
						if (requiredItem.parent().hasClass("required")) {
							requiredItem.parent().removeClass("hiderequired");
						}
					}
				}
			}
		}
	},
	executeRule: function (rules, field, value, analysisRuleFtn) {//执行规则
		for (var i = 0; i < rules.length; i++) {
			if (field) {
				var fields = rules[i].fields;
				if (dynamicRule.inArray(fields, field)) {
					var result = dynamicRule.analysisExpression(rules[i].expressions, field, value);
					analysisRuleFtn(rules[i].rules, result);
				}
			} else {
				var result = dynamicRule.analysisExpression(rules[i].expressions, field, value);
				analysisRuleFtn(rules[i].rules, result);
			}
		}
	},
	fieldOnChangeEvent: function (field, value) {
		if (dynamicRule.inArray(dynamicRule.displayFields, field)) {//显示规则
			var displayRule = dynamicRule.config.displayRule;
			dynamicRule.executeRule(displayRule, field, value, dynamicRule.analysisDisplayRule);
		}
		if (dynamicRule.inArray(dynamicRule.requiredFields, field)) {//必填规则
			var requiredRule = dynamicRule.config.requiredRule;
			dynamicRule.executeRule(requiredRule, field, value, dynamicRule.analysisRequiredRule);
		}
		if (dynamicRule.inArray(dynamicRule.modifyFields, field)) {//可修改规则
			var modifyRule = dynamicRule.config.modifyRule;
			dynamicRule.executeRule(modifyRule, field, value, dynamicRule.analysisModifyRule);
		}
	},
	girdSaveBeforeEvent: function (isEditGrid, boDefName, isValidateForm) {//子表保存前应用子表记录是否为空
		if (dynamicRule.config && isValidateForm) {
			var requiredRule = dynamicRule.config.requiredRule;
			for (var i = 0; i < requiredRule.length; i++) {
				var ruleGrids = requiredRule[i].ruleGrids;
				if (isEditGrid && boDefName) {//校验ajax子表
					if (dynamicRule.inArray(ruleGrids, boDefName)) {//有指定子表规则
						var result = dynamicRule.analysisExpression(requiredRule[i].expressions);
						if (!dynamicRule.analysisRequiredRule(requiredRule[i].rules, result, true, isEditGrid, boDefName)) {
							return false;
						}
					}
				} else if (!isEditGrid) {//校验除了ajax子表
					if (ruleGrids.length > 0) {//有子表规则
						var result = dynamicRule.analysisExpression(requiredRule[i].expressions);
						if (!dynamicRule.analysisRequiredRule(requiredRule[i].rules, result, true, isEditGrid, boDefName)) {
							return false;
						}
					}
				}
			}
		}
		return true;
	},
	formAfterLoadExecuteRuleEvent: function () {//表单加载后立即执行一遍规则表单只读情况下只执行显示规则
		if (ruleControl != undefined) {
			dynamicRule.initConfig();
		}
		if (window.calcRules != undefined) {
			dynamicRule.calcRules = calcRules;
		}
		var readOnly = $("#readonly").val();
		if (dynamicRule.parsedConfig) {
			var displayRule = dynamicRule.parsedConfig.displayRule;
			dynamicRule.executeRule(displayRule, null, null, dynamicRule.analysisDisplayRule);
			if (readOnly == 'false') {
				var requiredRule = dynamicRule.parsedConfig.requiredRule;
				dynamicRule.executeRule(requiredRule, null, null, dynamicRule.analysisRequiredRule);
				var modifyRule = dynamicRule.parsedConfig.modifyRule;
				dynamicRule.executeRule(modifyRule, null, null, dynamicRule.analysisModifyRule);
			}
		}
		var boDefName = $("#boDefName").length > 0 ? $("#boDefName").val() : "";
		for (var i = 0; i < dynamicRule.calcRules.length; i++) {
			if ($("#isMainForm").val() == "false") {//如果是普通子表，需要把主表的数据拿进来，满足 子表.字段1 = 子表.字段2+子表.字段3+主表.字段2 的情况
				if ("true" == parent.$("#isMobile").val()) {
					var result = awsWebview.executeJsInPreviousWebview('dynamicRule.getCalcField(' + i + ')', 'dynamicRule.getCalcFieldCallback');
					if (result.error) {
						if (parent.dynamicRule && parent.dynamicRule.calcRules[i] != undefined) {
							dynamicRule.calcRules[i].calcField = parent.dynamicRule.calcRules[i].calcField;
						}
					}
				} else {
					if (parent.dynamicRule && parent.dynamicRule.calcRules[i] != undefined) {
						dynamicRule.calcRules[i].calcField = parent.dynamicRule.calcRules[i].calcField;
					}
				}
			}
			var fields = dynamicRule.calcRules[i].field;
			for (var j = 0; j < fields.length; j++) {
				if (fields[j].split(".")[0] == boDefName) {
					var initVal = ui(fields[j].split(".")[1]);
					dynamicRule.calcRules[i].calcField[fields[j]] = initVal;
				}
			}
		}
		var isCreate = $("#isCreate").val();//第一次新建
		if (isCreate == "true") {
			var boName = $("#boDefName").length > 0 ? $("#boDefName").val() : "";
			dynamicRule.executeFormulaByFirstCreate(boName);
		}
	},
	getCalcField: function (i) {
		var result = awsui.encode({index: i, data: dynamicRule.calcRules[i].calcField});
		return result;
	},
	getCalcFieldCallback: function (data) {
		var dataJ = JSON.parse(data);
		var i = dataJ.index;
		var data = dataJ.data;
		dynamicRule.calcRules[i].calcField = data;
	},
	inArray: function (array, element) {
		if (array == undefined) {
			return false;
		}
		for (var i = 0; i < array.length; i++) {
			if (array[i] == element) {
				return true;
			}
		}
		return false;
	}
	,
	executeAtScript: function (script) {
		dynamicRule.count++;
		console.log(dynamicRule.count+" "+script);
		var result = script;
		if (script.indexOf("@") > -1) {
			awsui.ajax.request({
				type: "POST",
				url: "./jd",
				dataType: "json",
				async: false,
				alert: false,
				data: {
					sid: $("#sid").val(),
					cmd: "CLIENT_BPM_FORM_RULE_EXECUTE_ATSCRIPT",
					processInstId: $("#processInstId").val(),
					taskInstId: $("#taskInstId").val(),
					script: script
				},
				ok: function (r) {
					result = r.data.script;
				},
				err: function (r) {
				}
			});
		}
		return result;
	}
	,
	checkGridType: function (formItemModelId, boDefName) {
		if (window.AWSGrid) {
			if (AWSGrid.getGrid(boDefName) != null) {
				return "grid";
			}
		}
		if ($("#AWS-CommonGrid-" + formItemModelId).length > 0) {
			return "common";
		}
		if ($("#AWS-MultiColumnGrid-Zone-" + formItemModelId).length > 0) {
			return "multicolumn";
		}
		var isMobile = $("#isMobile").val();
		if (isMobile) {
			return "common";
		}
		return "";
	}
	,
	evalExpression: function (fieldValue, juge, expressionValue, fieldType) {//判断表达式
		if (fieldType == "date" && expressionValue != "空" && expressionValue != "empty" && fieldValue.length > 2) {
			fieldValue = fieldValue.replace(/-/g, "\/").replace(/\./g, "\/").replace(/T/g, " ");
			expressionValue = expressionValue.replace(/-/g, "\/").replace(/\./g, "\/").replace(/T/g, " ");
			if (fieldValue.indexOf(" ") == -1 && fieldValue.indexOf("\/") == -1 && fieldValue.indexOf("\:") != -1) {
				fieldValue = "2018/01/01 " + fieldValue;
			}
			if (expressionValue.indexOf(" ") == -1 && expressionValue.indexOf("\/") == -1 && fieldValue.indexOf("\:") != -1) {
				expressionValue = "2018/01/01 " + expressionValue;
			}
			if (fieldValue.indexOf(" ") > -1 && fieldValue.indexOf(":") == -1) {
				fieldValue = fieldValue + ":00:00";
			}
			if (expressionValue.indexOf(" ") > -1 && expressionValue.indexOf(":") == -1) {
				expressionValue = expressionValue + ":00:00";
			}
			if ($.browser.isIPhone) {//IOS比较时去除秒
				fieldValue = dynamicRule.removeDateSecond(fieldValue);
				expressionValue = dynamicRule.removeDateSecond(expressionValue);
			}
			if (juge == "=") {
				return new Date(fieldValue).getTime() == (new Date(expressionValue)).getTime();
			} else if (juge == ">") {
				return new Date(fieldValue).getTime() > (new Date(expressionValue)).getTime();
			} else if (juge == ">=") {
				return new Date(fieldValue).getTime() >= (new Date(expressionValue)).getTime();
			} else if (juge == "<") {
				return new Date(fieldValue).getTime() < (new Date(expressionValue)).getTime();
			} else if (juge == "<=") {
				return new Date(fieldValue).getTime() <= (new Date(expressionValue)).getTime();
			} else if (juge == "!=") {
				return new Date(fieldValue).getTime() != (new Date(expressionValue)).getTime();
			}
		}
		if (juge == '=') {
			juge = '==';
		}
		if (expressionValue == "空" || expressionValue == "empty") {
			expressionValue = '';
		}
		if (fieldType == "number" && fieldValue == '') {
			fieldValue = 0;
		}
		var expressionText = fieldValue + " " + juge + " " + expressionValue;
		if (fieldType == "string" || (fieldType == "date" && (fieldValue == '' || expressionValue == '' || expressionValue.length > 2)) || (fieldType == 'number' && expressionValue == '')) {
			if (fieldType != 'number') {
				if (typeof fieldValue == "string") {
					if (fieldValue.indexOf("'") > -1) {
						fieldValue = fieldValue.replace(/'/g, "\\'");
					}
				}
			}
			if (expressionValue.indexOf("'") > -1) {
				expressionValue = expressionValue.replace(/'/g, "\\'");
			}
			expressionText = "'" + fieldValue + "' " + juge + " '" + expressionValue + "'";
		}
		if (juge == "like") {
			var separator = " ";
			if (expressionValue.indexOf(",") > -1) {
				separator = ",";
			} else if (expressionValue.indexOf("|") > -1) {
				separator = "|";
			}
			var expressionValueArr = expressionValue.split(separator);
			if (fieldValue instanceof Array) {
				for (var i = 0; i < fieldValue.length; i++) {
					for (var j = 0; j < expressionValueArr.length; j++) {
						if (expressionValueArr[j].indexOf(fieldValue[i]) > -1) {
							return true;
						}
					}
				}
				return false;
			} else {
				var fieldSeparator = "";
				if (fieldValue.indexOf(" ") > -1) {
					fieldSeparator = " ";
				} else if (fieldValue.indexOf(",") > -1) {
					fieldSeparator = ",";
				} else if (fieldValue.indexOf("|") > -1) {
					fieldSeparator = "|";
				}
				if (fieldSeparator != '' || expressionValueArr.length > 1) {
					if (fieldSeparator != '') {
						fieldValueArr = fieldValue.split(fieldSeparator);
					} else {
						fieldValueArr = [];
						if (fieldValue != '') {
							fieldValueArr.push(fieldValue);
						}
					}
					for (var i = 0; i < fieldValueArr.length; i++) {
						for (var j = 0; j < expressionValueArr.length; j++) {
							if (fieldValueArr[i].indexOf(expressionValueArr[j]) > -1) {
								return true;
							}
						}
					}
				} else {
					return fieldValue.indexOf(expressionValue) > -1;
				}
				return false;
			}
		} else if (juge == "notlike") {
			var separator = " ";
			if (expressionValue.indexOf(",") > -1) {
				separator = ",";
			} else if (expressionValue.indexOf("|") > -1) {
				separator = "|";
			}
			var expressionValueArr = expressionValue.split(separator);
			if (fieldValue instanceof Array) {
				for (var i = 0; i < fieldValue.length; i++) {
					for (var j = 0; j < expressionValueArr.length; j++) {
						if (expressionValueArr[j].indexOf(fieldValue[i]) > -1) {
							return false;
						}
					}
				}
				return true;
			} else {
				var fieldSeparator = "";
				if (fieldValue.indexOf(" ") > -1) {
					fieldSeparator = " ";
				} else if (fieldValue.indexOf(",") > -1) {
					fieldSeparator = ",";
				} else if (fieldValue.indexOf("|") > -1) {
					fieldSeparator = "|";
				}
				if (fieldSeparator.length>0||expressionValueArr.length > 1) {
					if(fieldSeparator.length>0) {
						fieldValueArr = fieldValue.split(fieldSeparator);
					}else{
						fieldValueArr = [fieldValue];
					}
					for (var i = 0; i < fieldValueArr.length; i++) {
						for (var j = 0; j < expressionValueArr.length; j++) {
							if (expressionValueArr[j].indexOf(fieldValueArr[i]) > -1) {
								return false;
							}
						}
					}
					return true;
				} else {
					return fieldValue.indexOf(expressionValue) == -1;
				}
			}
		}
		try {
			return eval(expressionText);
		} catch (e) {
			return false;
		}
	}
	,
	awsGridSettingInit: function (boDefName, BOGridSetting) {//ajax子表字段变化后执行事件
		//boDefName 有没有修改规则
		var config = AWSGrid.getObject(boDefName).getRuleControl();
		var modifyRule = config.modifyRule;
		//如果有规则绑定editable事件
		var ruleFieldUnique = [];
		for (var i = 0; i < modifyRule.length; i++) {
			var ruleFields = modifyRule[i].ruleFields;
			for (var j = 0; j < ruleFields.length; j++) {
				if (!dynamicRule.inArray(ruleFieldUnique, ruleFields[j])) {
					ruleFieldUnique.push(ruleFields[j]);
				}
			}
		}
		var colModels = BOGridSetting.colModel;
		for (var i = 0; i < colModels.length; i++) {
			if (dynamicRule.inArray(ruleFieldUnique, boDefName + "." + colModels[i].dataIndx)) {
				if (colModels[i].editable) {
					colModels[i].editable = function (obj) {
						var modify = dynamicRule.executeGridRule(modifyRule, obj.dataIndx, obj.rowData, boDefName);
						if ("readonly" == modify) {
							return false;
						}
						return true;
					}
				}
			}
			dynamicRule.bindMultiTableEditable(colModels[i].colModel,ruleFieldUnique,boDefName,modifyRule);
		}
	},
	bindMultiTableEditable : function(colMs,ruleFieldUnique,boDefName,modifyRule){
		if(typeof (colMs) != "undefined") {
			for (var i = 0; i < colMs.length; i++) {
				if (dynamicRule.inArray(ruleFieldUnique, boDefName + "." + colMs[i].dataIndx)) {
					if (colMs[i].editable) {
						colMs[i].editable = function (obj) {
							var modify = dynamicRule.executeGridRule(modifyRule, obj.dataIndx, obj.rowData, boDefName);
							if ("readonly" == modify) {
								return false;
							}
							return true;
						}
					}
				}
				dynamicRule.bindMultiTableEditable(colMs[i].colModel,ruleFieldUnique,boDefName,modifyRule);
			}
		}
	}
	,
	executeGridRule: function (rules, field, rowData, boDefName) {//执行规则
		for (var i = 0; i < rules.length; i++) {
			if (field) {
				var ruleFields = rules[i].ruleFields;//规则结果中是否有这个字段
				if (dynamicRule.inArray(ruleFields, boDefName + "." + field)) {
					if (dynamicRule.analysisExpression(rules[i].expressions, null, null, rowData)) {
						for (var j = 0; j < rules[i].rules.length; j++) {
							if (rules[i].rules[j].dom == boDefName + "." + field) {
								return rules[i].rules[j].modify;
							}
						}
					}
				}
			}
		}
		return "";
	}
	,
	fieldOnChangeCalcEvent: function (field, value, exclude) {//组件变化后计算事件
		//计算规则
		for (var i = 0; i < dynamicRule.calcRules.length; i++) {
			var fields = dynamicRule.calcRules[i].field;
			if (dynamicRule.inArray(fields, field)) {
				if ($("#isMainForm").val() == "false") {
					if (!dynamicRule.inArray(dynamicRule.commonGridChange, field)) {
						dynamicRule.commonGridChange.push(field);
					}
				}
				dynamicRule.calcRules[i].calcField[field] = value;
				//执行公式
				dynamicRule.analysisCalcRule(dynamicRule.calcRules[i], field, field.split(".")[0], exclude);
			}
		}
	}
	,
	commGridSaveAfterEvent: function (fields, boDefName, isCreate) {//普通子表保存后触发计算规则
		if (typeof (fields) == "object") {
			for (var i = 0; i < fields.length; i++) {
				dynamicRule.fieldOnChangeCalcEvent(fields[i], fields[i].split(".")[0]);
			}
		} else {
			var fieldArray = eval(fields);
			for (var i = 0; i < fieldArray.length; i++) {
				dynamicRule.fieldOnChangeCalcEvent(fieldArray[i], fieldArray[i].split(".")[0]);
			}
		}
		// 去掉子表在新建时计算的限制 zhanghf 2020年11月7日 星期六
		// if (isCreate == "true" || isCreate == true) {
		dynamicRule.executeFormulaByGridAdd(boDefName);
		// }
	}
	,
	commGridAfterImportEvent: function (curBoDefName) {//普通子表导入和参考录入后触发计算规则
		for (var i = 0; i < dynamicRule.calcRules.length; i++) {
			var boDefName = dynamicRule.calcRules[i].boDefName;
			if (boDefName == curBoDefName) {//计算当前子表内部规则
				var rule = dynamicRule.calcRules[i];
				var isGrid = rule.isGrid, boDefName = rule.boDefName, calcRule = rule.calcRule, formItemModelId = rule.formItemModelId, calcField = rule.calcField, fields = rule.field;
				dynamicRule.sort(fields);
				for (var j = 0; j < calcRule.length; j++) {
					var curPageData = "";
					var targetField = calcRule[j].targetField;//目标字段
					var formula = calcRule[j].formula;//公式
					var isFormula = false;
					if (formula.match(/[+\/\-*]/g)) {
						isFormula = true;
					}
					//1.先解析聚合函数
					formula = dynamicRule.executeAggrFunction(formula);
					awsui.ajax.request({
						type: "POST",
						url: "./jd",
						dataType: "json",
						async: false,
						data: {
							sid: $("#sid").val(),
							cmd: "CLIENT_BPM_FORM_RULE_CALC_BATCH_EXECUTE_GRID_RULE",
							boDefName: boDefName,
							processInstId: $("#processInstId").val(),
							targetField: targetField,
							formula: formula,
							fields: fields.join(","),
							calcField: awsui.encode(calcField),
							curPageData: curPageData
						},
						success: function (r) {
							//刷新子表
							AWSCommonGrid.gotoPage(formItemModelId, $("#currentPage").val(), true);
						},
						error: function (r) {
						}
					});
				}
			}
		}
	},
	gridEditorEndEvent: function (field, rowIndx, rowData, gridBoDefName) {
		//计算规则
		for (var i = 0; i < dynamicRule.calcRules.length; i++) {
			var fields = dynamicRule.calcRules[i].field;
			if (dynamicRule.inArray(fields, field)) {
				//执行公式
				dynamicRule.analysisCalcRule(dynamicRule.calcRules[i], field, undefined, undefined, true, rowIndx, rowData, gridBoDefName);
				AWSGrid.getGrid(gridBoDefName).awsGrid("refreshRow", {rowIndxPage: rowIndx});
			}
		}
	}
	,
	editorGroupRule: function (field, rowIndx, rowData, gridBoDefName) {
		try {
			var config = AWSGrid.getObject(gridBoDefName).getRuleControl();
			var modifyRule = config.modifyRule;
			if (modifyRule.length == 0) {
				return false;
			}
			var setting = eval("(" + gridBoDefName + "_setting)");
			var colModels = setting.colModel;
			var checkCompoents = "";//是按钮展示效果
			for (var k = 0; k < colModels.length; k++) {
				if (colModels[k]["extendedParams"] && colModels[k]["extendedParams"]["componentId"] == "AWSUI.CheckboxGroups") {
					checkCompoents += gridBoDefName + "." + colModels[k]["dataIndx"] + ",";
				}
			}
			if (checkCompoents.length == 0) {
				return false;
			}
			var flag = false;
			var checkRule = false;
			var gridObj = eval("(" + gridBoDefName + ")")
			for (var l = 0; l < modifyRule.length; l++) {
				var obj = modifyRule[l];
				var fields = obj.fields;//判断当前修改的字段是否有校验规则
				for (var i = 0; i < fields.length; i++) {
					if (fields[i] == field) {
						checkRule = true;
						break;
					}
				}
				if (checkRule) {
					var ruleFields = obj.ruleFields;
					for (var n = 0; n < ruleFields.length; n++) {
						if (checkCompoents.indexOf(ruleFields[n]) > -1) {
							flag = true;
							var itemName = ruleFields[n].replace(gridBoDefName + ".", "");
							var itemConfig = gridObj.getColumnConfig(itemName);
							if (itemConfig.data.length <= 3) {//处理修改显示规则
								var modify = dynamicRule.executeGridRule(modifyRule, itemName, rowData, gridBoDefName);
								var colIndx = gridObj.getColumnIndex(itemName);
								var cell = $("#" + gridBoDefName).awsGrid("getCell", {rowIndx: rowIndx, colIndx: colIndx})
								if (modify == "readonly") {
									cell.children("input").attr("disabled", "disabled");
								} else {
									cell.children("input").removeAttr("disabled");
								}
							}
							break;
						}
					}
				}
				if (flag) {
					break;
				}
			}
		} catch (e) {
		}
	},
	analysisCalcRule: function (rule, field, mainBoDefName, exclude, isAjax, rowIndx, rowData, gridBoDefName) {
		var isGrid = rule.isGrid, boDefName = rule.boDefName, calcRule = rule.calcRule, formItemModelId = rule.formItemModelId, calcField = rule.calcField, fields = rule.field;
		if (boDefName == exclude) {//普通子表保存时重新计算其他表且和此子表有关的规则
			return;
		}
		var formType = "main";
		if (isGrid) {
			formType = dynamicRule.checkGridType(formItemModelId, boDefName);
		}
		dynamicRule.sort(fields);
		if (formType == "grid" && ((mainBoDefName != undefined && mainBoDefName != boDefName) || (gridBoDefName != undefined && gridBoDefName != boDefName))) {
			var curPageData = "";
			var girdObj = AWSGrid.getGrid(boDefName).awsGrid('option');
			if (girdObj.dataModel.data) {
				curPageData = awsui.encode(girdObj.dataModel.data);
				var data = girdObj.dataModel.data;
				for (var i1 = 0; i1 < data.length; i1++) {
					dynamicRule.executeCalcRule(formType, field, calcRule, i1, data[i1], fields, calcField, boDefName, boDefName);
				}
			}
			for (var i2 = 0; i2 < calcRule.length; i2++) {
				var changeField = calcRule[i2].changeField;
				if (dynamicRule.inArray(changeField, field)) {
					var targetField = calcRule[i2].targetField;//目标字段
					var formula = calcRule[i2].formula;//公式
					//1.先解析聚合函数
					formula = dynamicRule.executeAggrFunction(formula);
					awsui.ajax.request({
						type: "POST",
						url: "./jd",
						dataType: "json",
						async: false,
						data: {
							sid: $("#sid").val(),
							cmd: "CLIENT_BPM_FORM_RULE_CALC_BATCH_EXECUTE_GRID_RULE",
							boDefName: boDefName,
							processInstId: $("#processInstId").val(),
							targetField: targetField,
							formula: formula,
							fields: fields.join(","),
							calcField: awsui.encode(calcField),
							curPageData: curPageData,
						},
						success: function (r) {
						},
						error: function (r) {
						}
					});
				}
			}
		} else if (formType == "common" && ((mainBoDefName != undefined && mainBoDefName != boDefName) || (gridBoDefName != undefined && gridBoDefName != boDefName))) {//普通 子表rule   子表.字段1 = 子表.字段2+子表.字段3+主表.字段2 ;普通 子表rule   子表.字段1 = 子表.字段2+子表.字段3+主表.字段2 +sum((ajax)其他子表)
			//改变普通子表每一行数据，需要去数据库改变
			for (var i3 = 0; i3 < calcRule.length; i3++) {
				var changeField = calcRule[i3].changeField;
				if (dynamicRule.inArray(changeField, field)) {
					var curPageData = "";
					var targetField = calcRule[i3].targetField;//目标字段
					var formula = calcRule[i3].formula;//公式
					//1.先解析聚合函数
					formula = dynamicRule.executeAggrFunction(formula);
					awsui.ajax.request({
						type: "POST",
						url: "./jd",
						dataType: "json",
						async: false,
						data: {
							sid: $("#sid").val(),
							cmd: "CLIENT_BPM_FORM_RULE_CALC_BATCH_EXECUTE_GRID_RULE",
							boDefName: boDefName,
							processInstId: $("#processInstId").val(),
							targetField: targetField,
							formula: formula,
							fields: fields.join(","),
							calcField: awsui.encode(calcField),
							curPageData: curPageData
						},
						success: function (r) {
							//刷新子表
							AWSCommonGrid.gotoPage(formItemModelId, $("#currentPage").val(), true);
						},
						error: function (r) {
						}
					});
				}
			}
		} else {
			dynamicRule.executeCalcRule(formType, field, calcRule, rowIndx, rowData, fields, calcField, gridBoDefName, boDefName);
		}
	},
	isFormula: function (formula) {
		var isFormula = false;
		formula = formula.replace(/\\\-/g, '');
		formula = formula.replace(/\\\+/g, '');
		formula = formula.replace(/\\\//g, '');
		formula = formula.replace(/\\\*/g, '');
		if (formula.match(/[+\/\-*]/g)) {
			isFormula = true;
		}
		return isFormula;
	},
	executeCalcRule: function (formType, field, calcRule, rowIndx, rowData, fields, calcField, gridBoDefName, boDefName) {
		for (var i = 0; i < calcRule.length; i++) {
			var changeField = calcRule[i].changeField;
			if (dynamicRule.inArray(changeField, field)) {
				var targetField = calcRule[i].targetField;//目标字段
				if (formType == "main" || formType == "common") {
					var curBoDefName = $("#boDefName").val();
					if (curBoDefName != targetField.split(".")[0]) {
						continue;
					}
				}
				var formula = calcRule[i].formula;//公式
				var targetFormat = calcRule[i].targetFormat;//格式
				var isFormula = dynamicRule.isFormula(formula);
				if (formula.indexOf("@dateAdd") > -1) {
					isFormula = false;
				}
				//1.先解析聚合函数
				formula = dynamicRule.executeAggrFunction(formula);
				if (formType == "grid") {
					//2.替换rowData字段
					if (gridBoDefName == boDefName) {//只有子表字段规则用到当前子表其他行条件
						if (isFormula) {//是数学运算，如果字段是空赋值为0
							for (var j = 0; j < fields.length; j++) {
								var f = fields[j];
								if (f.split(".")[0] == boDefName) {
									var value = rowData[f.split(".")[1]];
									if (value == '') {
										value = 0;
									}
									var reg = "/" + f + "/g";
									formula = formula.replace(eval(reg), value);
								}
							}
						} else {
							for (var j = 0; j < fields.length; j++) {
								var f = fields[j];
								if (f.split(".")[0] == boDefName) {
									var value = rowData[f.split(".")[1]];
									var reg = "/" + f + "/g";
									formula = formula.replace(eval(reg), value);
								}
							}
						}
					}
					//3.替换其他字段
					if (isFormula) {//是数学运算，如果字段是空赋值为0
						for (var k1 = 0; k1 < fields.length; k1++) {
							var f = fields[k1];
							var value = calcField[f];
							if (value == '') {
								value = 0;
							}
							var reg = "/" + f + "/g";
							formula = formula.replace(eval(reg), value);
						}
					} else {
						for (var k2 = 0; k2 < fields.length; k2++) {
							var f = fields[k2];
							var value = calcField[f];
							var reg = "/" + f + "/g";
							formula = formula.replace(eval(reg), value);
						}
					}
				} else {
					//2.替换其他字段
					if (isFormula) {//是数学运算，如果字段是空赋值为0
						for (var k3 = 0; k3 < fields.length; k3++) {
							var f = fields[k3];
							var curBoDefName = $("#boDefName").val();
							var value = '';
							if (curBoDefName == f.split(".")[0]) {
								value = ui(f.split(".")[1]);
							} else {
								value = calcField[f];
							}
							if (value == '') {
								value = 0;
							}
							if($("#"+f.split(".")[1]).attr("componentid") == "AWSUI.Number"||$("#"+f.split(".")[1]).attr("componentid") == "AWSUI.Currency"){
								if(isNaN(value)) {
									value = value.replace(/,/g, "");
								}
							}
							var reg = "/" + f + "/g";
							formula = formula.replace(eval(reg), value);
						}
					} else {
						for (var k4 = 0; k4 < fields.length; k4++) {
							var f = fields[k4];
							var curBoDefName = $("#boDefName").val();
							var value = '';
							if (curBoDefName == f.split(".")[0]) {
								value = ui(f.split(".")[1]);
							} else {
								value = calcField[f];
							}
							if ($.isArray(value)) {
								value = value.join(",");
							}
							if($("#"+f.split(".")[1]).attr("componentid") == "AWSUI.Number"||$("#"+f.split(".")[1]).attr("componentid") == "AWSUI.Currency"){
								if(isNaN(value)) {
									value = value.replace(/,/g, "");
								}
							}
							var reg = "/" + f + "/g";
							formula = formula.replace(eval(reg), value);
						}
					}
				}
				//4.解析@公式
				formula = dynamicRule.executeAtScript(formula);
				if (isFormula) {
					//4.执行公式
					try {
						var result = eval(formula);
						if (result == "Infinity" || isNaN(result)) {
							result = 0;
						}
						if (targetFormat != "") {//格式化
							var len = 0;
							if (targetFormat.indexOf(",") > -1) {
								len = targetFormat.split(",")[1];
							}
							result = result.toFixed(len);
						}
						//5.赋值目标字段
						if (formType == "main" || formType == "common") {
							var curBoDefName = $("#boDefName").val();
							if (curBoDefName == targetField.split(".")[0]) {
								ui(targetField.split(".")[1], result,false);
								if (field != targetField) {
									dynamicRule.fieldOnChangeCalcEvent(targetField, result);
									dynamicRule.fieldOnChangeEvent(targetField, result);
								}
							}
						} else if (formType == "grid") {
							AWSGrid.getGridAPI(boDefName).setFieldValue(rowIndx, targetField.split(".")[1], result);
							try {
								var colModel = eval('(' + boDefName + '__setting)').colModel;
								var componentId = "";
								var currentField = targetField.split(".")[1];
								for (var i = 0; i < colModel.length; i++) {
									if (colModel[i]['dataIndx'] == currentField) {
										componentId = colModel[i]['extendedParams']['componentId'];
										break;
									}
								}
								if (componentId == 'AWSUI.ComboBox') {
									var fieldConfig = eval('(' + boDefName + ')').getColumnConfig(currentField);
									var type = fieldConfig.dataType;
									if (type == "sampleText") {
										var dataSource = fieldConfig.data;
										var v = value;
										var k = "";
										var val = "";
										var valueText = value;
										for (var j in dataSource) {
											var item = dataSource[j];
											if (typeof (item) == "object") {
												val = item.id || item.value;
												k = item.text || item.label;
												k = val;
											} else if (item.indexOf(":") > -1) {
												k = item.split(":")[0];
												val = item.split(":")[1];
											} else {
												k = val = item;
											}
											if (k == v) {
												valueText = val;
												AWSGrid.getGridAPI(boDefName).setFieldValue(rowIndx, currentField + "_DISPLAYVALUE", valueText);
												break;
											}
										}
									} else {
										//根据key请求val
										fieldConfig.dataSource = []; //避免dataSource值过大，base64转码过慢
										awsui.ajax.request({
											type: "POST",
											url: "./jd",
											async: false,
											dataType: "json",
											data: {
												sid: $("#sid").val(),
												cmd: "CLIENT_UI_SELECT2_SOURCE",
												boEntityName: boDefName,
												boItemName: currentField,
												config: BASE64.encoder(awsui.encode(fieldConfig)),
												bindValue: JSON.stringify(result)
											},
											success: function (r) {
												var dataSource = r;
												var v = value;
												for (var j in dataSource) {
													var item = dataSource[j];
													var id = item.id || item.value;
													var text = item.text || item.label;
													if (id == v) {
														value = text;
														AWSGrid.getGridAPI(boDefName).setFieldValue(rowIndx, currentField + "_DISPLAYVALUE", value);
														break;
													}
												}
											}
										});
									}
								}
							} catch (e) {
							}
							if (field != targetField) {
								rowData[targetField.split(".")[1]] = result;
								dynamicRule.gridEditorEndEvent(targetField, rowIndx, rowData, gridBoDefName);
							}
						}
					} catch (e) {
					}
				} else {
					//5.赋值目标字段
					if (targetFormat != "") {//格式化
						var len = 0;
						if (targetFormat.indexOf(",") > -1) {
							len = targetFormat.split(",")[1];
						}
						if (!isNaN(formula)) {
							formula = parseFloat(formula).toFixed(len);
							if (formula == "-0") {
								formula = "0";
							}
						}
					}
					if (formType == "main" || formType == "common") {
						var curBoDefName = $("#boDefName").val();
						if (curBoDefName == targetField.split(".")[0]) {
							ui(targetField.split(".")[1], formula,false);
							if (field != targetField) {
								dynamicRule.fieldOnChangeCalcEvent(targetField, formula);
								dynamicRule.fieldOnChangeEvent(targetField, formula);
							}
						}
					} else if (formType == "grid") {
						AWSGrid.getGridAPI(boDefName).setFieldValue(rowIndx, targetField.split(".")[1], formula);
						try {
							var colModel = eval('(' + boDefName + '_setting)').colModel;
							var componentId = "";
							var currentField = targetField.split(".")[1];
							for (var m = 0; m < colModel.length; m++) {
								if (colModel[m]['dataIndx'] == currentField) {
									componentId = colModel[m]['extendedParams']['componentId'];
									break;
								}
							}
							if (componentId == 'AWSUI.ComboBox') {
								var fieldConfig = eval('(' + boDefName + ')').getColumnConfig(currentField);
								var type = fieldConfig.dataType;
								if (type == "sampleText") {
									var dataSource = fieldConfig.data;
									var v = formula;
									var k = "";
									var val = "";
									var valueText = formula;
									for (var g in dataSource) {
										var item = dataSource[g];
										if (typeof (item) == "object") {
											k = item.id || item.value;
											val = item.text || item.label;
										} else if (item.indexOf(":") > -1) {
											k = item.split(":")[0];
											val = item.split(":")[1];
										} else {
											k = val = item;
										}
										if (k == v) {
											valueText = val;
											AWSGrid.getGridAPI(boDefName).setFieldValue(rowIndx, currentField + "_DISPLAYVALUE", valueText);
											break;
										}
									}
								} else {
									//根据key请求val
									fieldConfig.dataSource = []; //避免dataSource值过大，base64转码过慢
									awsui.ajax.request({
										type: "POST",
										url: "./jd",
										async: false,
										dataType: "json",
										data: {
											sid: $("#sid").val(),
											cmd: "CLIENT_UI_SELECT2_SOURCE",
											boEntityName: boDefName,
											boItemName: currentField,
											config: BASE64.encoder(awsui.encode(fieldConfig)),
											bindValue: JSON.stringify(result)
										},
										success: function (r) {
											var dataSource = r;
											var v = formula;
											for (var g in dataSource) {
												var item = dataSource[g];
												var id = item.id || item.value;
												var text = item.text || item.label;
												if (id == v) {
													AWSGrid.getGridAPI(boDefName).setFieldValue(rowIndx, currentField + "_DISPLAYVALUE", text);
													break;
												}
											}
										}
									});
								}
							}
						} catch (e) {
						}
						if (field != targetField) {
							rowData[targetField.split(".")[1]] = formula;
							dynamicRule.gridEditorEndEvent(targetField, rowIndx, rowData, gridBoDefName);
						}
					}
				}
			}
		}
	}
	,
	executeGridSum: function (exp) {
		var param = exp.substring(exp.indexOf("(") + 1, exp.indexOf(")"));//获取括号之间的参数
		var sum = 0;
		if (param != "") {
			var boDefName = param.split(".")[0];
			var field = param.split(".")[1];
			var curPageData = "";
			if (dynamicRule.checkGridType(undefined, boDefName) == "grid") {
				var girdObj = AWSGrid.getGrid(boDefName).awsGrid('option');
				if (girdObj.dataModel.data) {
					curPageData = awsui.encode(girdObj.dataModel.data);
				}
			}
			awsui.ajax.request({
				type: "POST",
				url: "./jd",
				dataType: "json",
				async: false,
				data: {
					sid: $("#sid").val(),
					cmd: "CLIENT_BPM_FORM_RULE_CALC_EXECUTE_GRID_FUNCTION",
					boDefName: boDefName,
					processInstId: $("#processInstId").val(),
					column: field,
					curPageData: curPageData
				},
				success: function (r) {
					sum = r.data.sum;
				},
				error: function (r) {
				}
			});
		}
		return sum;
	}
	,
	executeGridCount: function (exp) {
		var param = exp.substring(exp.indexOf("(") + 1, exp.indexOf(")"));//获取括号之间的参数
		var count = 0;
		if (param != "") {
			var boDefName = param.split(".")[0];
			var field = "";
			var curPageData = "";
			if (dynamicRule.checkGridType(undefined, boDefName) == "grid") {
				var girdObj = AWSGrid.getGrid(boDefName).awsGrid('option');
				if (girdObj.dataModel.data) {
					curPageData = awsui.encode(girdObj.dataModel.data);
				}
			}
			awsui.ajax.request({
				type: "POST",
				url: "./jd",
				dataType: "json",
				async: false,
				data: {
					sid: $("#sid").val(),
					cmd: "CLIENT_BPM_FORM_RULE_CALC_EXECUTE_GRID_FUNCTION",
					boDefName: boDefName,
					processInstId: $("#processInstId").val(),
					column: field,
					curPageData: curPageData
				},
				success: function (r) {
					count = r.data.count;
				},
				error: function (r) {
				}
			});
		}
		return count;
	}
	,
	executeGridAvg: function (exp) {
		var param = exp.substring(exp.indexOf("(") + 1, exp.indexOf(")"));//获取括号之间的参数
		var avg = 0;
		if (param != "") {
			var boDefName = param.split(".")[0];
			var field = param.split(".")[1];
			var curPageData = "";
			if (dynamicRule.checkGridType(undefined, boDefName) == "grid") {
				var girdObj = AWSGrid.getGrid(boDefName).awsGrid('option');
				if (girdObj.dataModel.data) {
					curPageData = awsui.encode(girdObj.dataModel.data);
				}
			}
			awsui.ajax.request({
				type: "POST",
				url: "./jd",
				dataType: "json",
				async: false,
				data: {
					sid: $("#sid").val(),
					cmd: "CLIENT_BPM_FORM_RULE_CALC_EXECUTE_GRID_FUNCTION",
					boDefName: boDefName,
					processInstId: $("#processInstId").val(),
					column: field,
					curPageData: curPageData
				},
				success: function (r) {
					avg = r.data.avg;
				},
				error: function (r) {
				}
			});
		}
		return avg;
	}
	,
	executeGridMax: function (exp) {
		var param = exp.substring(exp.indexOf("(") + 1, exp.indexOf(")"));//获取括号之间的参数
		var max = 0;
		if (param != "") {
			var boDefName = param.split(".")[0];
			var field = param.split(".")[1];
			var curPageData = "";
			if (dynamicRule.checkGridType(undefined, boDefName) == "grid") {
				var girdObj = AWSGrid.getGrid(boDefName).awsGrid('option');
				if (girdObj.dataModel.data) {
					curPageData = awsui.encode(girdObj.dataModel.data);
				}
			}
			awsui.ajax.request({
				type: "POST",
				url: "./jd",
				dataType: "json",
				async: false,
				data: {
					sid: $("#sid").val(),
					cmd: "CLIENT_BPM_FORM_RULE_CALC_EXECUTE_GRID_FUNCTION",
					boDefName: boDefName,
					processInstId: $("#processInstId").val(),
					column: field,
					curPageData: curPageData
				},
				success: function (r) {
					max = r.data.max;
				},
				error: function (r) {
				}
			});
		}
		return max;
	}
	,
	executeGridMin: function (exp) {
		var param = exp.substring(exp.indexOf("(") + 1, exp.indexOf(")"));//获取括号之间的参数
		var min = 0;
		if (param != "") {
			var boDefName = param.split(".")[0];
			var field = param.split(".")[1];
			var curPageData = "";
			if (dynamicRule.checkGridType(undefined, boDefName) == "grid") {
				var girdObj = AWSGrid.getGrid(boDefName).awsGrid('option');
				if (girdObj.dataModel.data) {
					curPageData = awsui.encode(girdObj.dataModel.data);
				}
			}
			awsui.ajax.request({
				type: "POST",
				url: "./jd",
				dataType: "json",
				async: false,
				data: {
					sid: $("#sid").val(),
					cmd: "CLIENT_BPM_FORM_RULE_CALC_EXECUTE_GRID_FUNCTION",
					boDefName: boDefName,
					processInstId: $("#processInstId").val(),
					column: field,
					curPageData: curPageData
				},
				success: function (r) {
					min = r.data.min;
				},
				error: function (r) {
				}
			});
		}
		return min;
	}
	,
	findAggrFunction: function (exp, fun) {
		var start = exp.indexOf(fun);
		if (start != -1 && exp.charAt(start + fun.length) == "(") {
			var end = exp.indexOf(")", start + fun.length);
			var formula = exp.substring(start, end + 1);
			return exp.substring(0, start) + eval("dynamicRule.executeGrid" + fun.substring(0, 1).toUpperCase() + fun.substring(1).toLowerCase() + "(formula)") + exp.substring(end + 1);
		}
		return exp;
	}
	,
	executeAggrFunction: function (exp) {
		while (exp.indexOf("SUM(") > -1) {
			exp = dynamicRule.findAggrFunction(exp, "SUM");
		}
		while (exp.indexOf("COUNT(") > -1) {
			exp = $.trim(dynamicRule.findAggrFunction(exp, "COUNT"));
		}
		while (exp.indexOf("AVG(") > -1) {
			exp = dynamicRule.findAggrFunction(exp, "AVG");
		}
		while (exp.indexOf("MAX(") > -1) {
			exp = dynamicRule.findAggrFunction(exp, "MAX");
		}
		while (exp.indexOf("MIN(") > -1) {
			exp = dynamicRule.findAggrFunction(exp, "MIN");
		}
		return exp;
	}
	,
	executeFormulaByGridDelete: function (thisBoDefName) {//子表删除项记录后重新计算跟这个子表有关的聚合函数
		for (var x = 0; x < dynamicRule.calcRules.length; x++) {
			var rule = dynamicRule.calcRules[x];
			var isGrid = rule.isGrid, boDefName = rule.boDefName, calcRule = rule.calcRule, formItemModelId = rule.formItemModelId, calcField = rule.calcField, fields = rule.field;
			if (boDefName == thisBoDefName) {//普通子表保存时重新计算其他表且和此子表有关的规则
				continue;//主表字段等于子表的某个字段求和的时候，这里跳过会出现问题，暂时注释，zhanghf 2020年10月30日 星期五
			}
			var formType = "main";
			if (isGrid) {
				formType = dynamicRule.checkGridType(formItemModelId, boDefName);
			}
			dynamicRule.sort(fields);
			if (formType == "grid") {
				var curPageData = "";
				var girdObj = AWSGrid.getGrid(boDefName).awsGrid('option');
				if (girdObj.dataModel.data) {
					curPageData = awsui.encode(girdObj.dataModel.data);
					var data = girdObj.dataModel.data;
					for (var m = 0; m < data.length; m++) {
						var rowData = data[m];
						var rowIndx = m;
						for (var i = 0; i < calcRule.length; i++) {
							var changeField = calcRule[i].changeField;
							if (dynamicRule.indexOfInArray(changeField, thisBoDefName)) {
								var targetField = calcRule[i].targetField;//目标字段
								var formula = calcRule[i].formula;//公式
								var targetFormat = calcRule[i].targetFormat;//格式
								var isFormula = false;
								var isFormula = dynamicRule.isFormula(formula);
								if (formula.indexOf("@dateAdd") > -1) {
									isFormula = false;
								}
								//1.先解析聚合函数
								formula = dynamicRule.executeAggrFunction(formula);
								//2.替换rowData字段
								if (isFormula) {//是数学运算，如果字段是空赋值为0
									for (var j = 0; j < fields.length; j++) {
										var f = fields[j];
										if (f.split(".")[0] == boDefName) {
											var value = rowData[f.split(".")[1]];
											if (value == '') {
												value = 0;
											}
											var reg = "/" + f + "/g";
											formula = formula.replace(eval(reg), value);
										}
									}
									//3.替换其他字段
									for (var j = 0; j < fields.length; j++) {
										var f = fields[j];
										var value = calcField[f];
										if (value == '') {
											value = 0;
										}
										var reg = "/" + f + "/g";
										formula = formula.replace(eval(reg), value);
									}
								} else {
									for (var j = 0; j < fields.length; j++) {
										var f = fields[j];
										if (f.split(".")[0] == boDefName) {
											var value = rowData[f.split(".")[1]];
											var reg = "/" + f + "/g";
											formula = formula.replace(eval(reg), value);
										}
									}
									//3.替换其他字段
									for (var j = 0; j < fields.length; j++) {
										var f = fields[j];
										var value = calcField[f];
										var reg = "/" + f + "/g";
										formula = formula.replace(eval(reg), value);
									}
								}
								//3.解析@公式
								formula = dynamicRule.executeAtScript(formula);
								if (isFormula) {
									//4.执行公式
									try {
										var result = eval(formula);
										if (result == "Infinity" || isNaN(result)) {
											result = 0;
										}
										if (targetFormat != "") {//格式化
											var len = 0;
											if (targetFormat.indexOf(",") > -1) {
												len = targetFormat.split(",")[1];
											}
											result = result.toFixed(len);
										}
										//5.赋值目标字段
										AWSGrid.getGridAPI(boDefName).setFieldValue(rowIndx, targetField.split(".")[1], result);
										rowData[targetField.split(".")[1]] = result;
										dynamicRule.gridEditorEndEvent(targetField, rowIndx, rowData, boDefName);
									} catch (e) {
									}
								} else {
									formula = dynamicRule.formatResult(formula, targetFormat);
									//5.赋值目标字段
									AWSGrid.getGridAPI(boDefName).setFieldValue(rowIndx, targetField.split(".")[1], formula);
									rowData[targetField.split(".")[1]] = formula;
									dynamicRule.gridEditorEndEvent(targetField, rowIndx, rowData, boDefName);
								}
							}
						}
					}
				}
				for (var i = 0; i < calcRule.length; i++) {
					var changeField = calcRule[i].changeField;
					if (dynamicRule.indexOfInArray(changeField, thisBoDefName)) {
						var targetField = calcRule[i].targetField;//目标字段
						var formula = calcRule[i].formula;//公式
						//1.先解析聚合函数
						formula = dynamicRule.executeAggrFunction(formula);
						awsui.ajax.request({
							type: "POST",
							url: "./jd",
							dataType: "json",
							async: false,
							data: {
								sid: $("#sid").val(),
								cmd: "CLIENT_BPM_FORM_RULE_CALC_BATCH_EXECUTE_GRID_RULE",
								boDefName: boDefName,
								processInstId: $("#processInstId").val(),
								targetField: targetField,
								formula: formula,
								fields: fields.join(","),
								calcField: awsui.encode(calcField),
								curPageData: curPageData,
							},
							success: function (r) {
							},
							error: function (r) {
							}
						});
					}
				}
			} else if (formType == "common") {//普通 子表rule   子表.字段1 = 子表.字段2+子表.字段3+主表.字段2 ;普通 子表rule   子表.字段1 = 子表.字段2+子表.字段3+主表.字段2 +sum((ajax)其他子表)
				//改变普通子表每一行数据，需要去数据库改变
				for (var i = 0; i < calcRule.length; i++) {
					var changeField = calcRule[i].changeField;
					if (dynamicRule.indexOfInArray(changeField, thisBoDefName)) {
						var curPageData = "";
						var targetField = calcRule[i].targetField;//目标字段
						var formula = calcRule[i].formula;//公式
						//1.先解析聚合函数
						formula = dynamicRule.executeAggrFunction(formula);
						awsui.ajax.request({
							type: "POST",
							url: "./jd",
							dataType: "json",
							async: false,
							data: {
								sid: $("#sid").val(),
								cmd: "CLIENT_BPM_FORM_RULE_CALC_BATCH_EXECUTE_GRID_RULE",
								boDefName: boDefName,
								processInstId: $("#processInstId").val(),
								targetField: targetField,
								formula: formula,
								fields: fields.join(","),
								calcField: awsui.encode(calcField),
								curPageData: curPageData
							},
							success: function (r) {
								//刷新子表
								AWSCommonGrid.gotoPage(formItemModelId, $("#currentPage").val(), true);
							},
							error: function (r) {
							}
						});
					}
				}
			} else {
				for (var i = 0; i < calcRule.length; i++) {
					var changeField = calcRule[i].changeField;
					var tmpFormula = calcRule[i].formula;
					// 增加主表字段等于子表的某个字段求和/求平均等的计算，zhanghf 2021年2月23日 星期二
					if (dynamicRule.indexOfInArray(changeField, thisBoDefName) || tmpFormula.toLowerCase().indexOf("@grid") > -1 || tmpFormula.toLowerCase().indexOf("@sqlset") > -1 || tmpFormula.toLowerCase().indexOf("@sqlvalue") > -1 || tmpFormula.indexOf("@") > -1 || tmpFormula.indexOf("SUM(") > -1 || tmpFormula.indexOf("COUNT(") > -1 || tmpFormula.indexOf("AVG(") > -1 || tmpFormula.indexOf("MAX(") > -1 || tmpFormula.indexOf("MIN(") > -1) {
						var targetField = calcRule[i].targetField;//目标字段
						var formula = calcRule[i].formula;//公式
						var targetFormat = calcRule[i].targetFormat;//格式
						var isFormula = false;
						var isFormula = dynamicRule.isFormula(formula);
						if (formula.indexOf("@dateAdd") > -1) {
							isFormula = false;
						}
						//1.先解析聚合函数
						formula = dynamicRule.executeAggrFunction(formula);
						if (isFormula) {//是数学运算，如果字段是空赋值为0
							//2.替换其他字段
							for (var j = 0; j < fields.length; j++) {
								var f = fields[j];
								var value = calcField[f];
								if (value == '') {
									value = 0;
								}
								var reg = "/" + f + "/g";
								formula = formula.replace(eval(reg), value);
							}
						} else {
							//2.替换其他字段
							for (var j = 0; j < fields.length; j++) {
								var f = fields[j];
								var value = calcField[f];
								var reg = "/" + f + "/g";
								formula = formula.replace(eval(reg), value);
							}
						}
						//3.解析@公式
						formula = dynamicRule.executeAtScript(formula);
						if (isFormula) {
							//4.执行公式
							try {
								var result = eval(formula);
								if (result == "Infinity" || isNaN(result)) {
									result = 0;
								}
								if (targetFormat != "") {//格式化
									var len = 0;
									if (targetFormat.indexOf(",") > -1) {
										len = targetFormat.split(",")[1];
									}
									result = result.toFixed(len);
								}
								//5.赋值目标字段
								if (formType == "main" || formType == "common") {
									ui(targetField.split(".")[1], result,false);
									dynamicRule.fieldOnChangeCalcEvent(targetField, result);
									dynamicRule.fieldOnChangeEvent(targetField, result);
								}
							} catch (e) {
							}
						} else {
							formula = dynamicRule.formatResult(formula, targetFormat);
							//5.赋值目标字段
							if (formType == "main" || formType == "common") {
								ui(targetField.split(".")[1], formula,false);
								dynamicRule.fieldOnChangeCalcEvent(targetField, formula);
								dynamicRule.fieldOnChangeEvent(targetField, formula);
							}
						}
					}
				}
			}
		}
	}
	,
	executeFormulaByGridAdd: function (thisBoDefName, from) {//子表新增时计算count
		for (var x = 0; x < dynamicRule.calcRules.length; x++) {
			var rule = dynamicRule.calcRules[x];
			var isGrid = rule.isGrid, boDefName = rule.boDefName, calcRule = rule.calcRule, formItemModelId = rule.formItemModelId, calcField = rule.calcField, fields = rule.field;
			if (boDefName == thisBoDefName) {//普通子表保存时重新计算其他表且和此子表有关的规则
				continue;//主表字段等于子表的某个字段求和的时候，这里跳过会出现问题，暂时注释，zhanghf 2020年10月30日 星期五
			}
			var formType = "main";
			if (isGrid) {
				formType = dynamicRule.checkGridType(formItemModelId, boDefName);
			}
			dynamicRule.sort(fields);
			if (formType == "grid") {
				var curPageData = "";
				var girdObj = AWSGrid.getGrid(boDefName).awsGrid('option');
				if (girdObj.dataModel.data) {
					curPageData = awsui.encode(girdObj.dataModel.data);
					var data = girdObj.dataModel.data;
					for (var m = 0; m < data.length; m++) {
						var rowData = data[m];
						var rowIndx = m;
						for (var i = 0; i < calcRule.length; i++) {
							var changeField = calcRule[i].changeField;
							if (dynamicRule.indexOfInArray(changeField, thisBoDefName) && calcRule[i].formula.indexOf("COUNT(") > -1) {
								var targetField = calcRule[i].targetField;//目标字段
								var formula = calcRule[i].formula;//公式
								var targetFormat = calcRule[i].targetFormat;//格式
								var isFormula = false;
								var isFormula = dynamicRule.isFormula(formula);
								if (formula.indexOf("@dateAdd") > -1) {
									isFormula = false;
								}
								//1.先解析聚合函数
								formula = dynamicRule.executeAggrFunction(formula);
								if (isFormula) {//是数学运算，如果字段是空赋值为0
									//2.替换rowData字段
									for (var j = 0; j < fields.length; j++) {
										var f = fields[j];
										if (f.split(".")[0] == boDefName) {
											var value = rowData[f.split(".")[1]];
											if (value == '') {
												value = 0;
											}
											var reg = "/" + f + "/g";
											formula = formula.replace(eval(reg), value);
										}
									}
									//3.替换其他字段
									for (var j = 0; j < fields.length; j++) {
										var f = fields[j];
										var value = calcField[f];
										if (value == '') {
											value = 0;
										}
										var reg = "/" + f + "/g";
										formula = formula.replace(eval(reg), value);
									}
								} else {
									//2.替换rowData字段
									for (var j = 0; j < fields.length; j++) {
										var f = fields[j];
										if (f.split(".")[0] == boDefName) {
											var value = rowData[f.split(".")[1]];
											var reg = "/" + f + "/g";
											formula = formula.replace(eval(reg), value);
										}
									}
									//3.替换其他字段
									for (var j = 0; j < fields.length; j++) {
										var f = fields[j];
										var value = calcField[f];
										var reg = "/" + f + "/g";
										formula = formula.replace(eval(reg), value);
									}
								}
								//3.解析@公式
								formula = dynamicRule.executeAtScript(formula);
								if (isFormula) {
									//4.执行公式
									try {
										var result = eval(formula);
										if (result == "Infinity" || isNaN(result)) {
											result = 0;
										}
										if (targetFormat != "") {//格式化
											var len = 0;
											if (targetFormat.indexOf(",") > -1) {
												len = targetFormat.split(",")[1];
											}
											result = result.toFixed(len);
										}
										//5.赋值目标字段
										AWSGrid.getGridAPI(boDefName).setFieldValue(rowIndx, targetField.split(".")[1], result);
										rowData[targetField.split(".")[1]] = result;
										dynamicRule.gridEditorEndEvent(targetField, rowIndx, rowData, boDefName);
									} catch (e) {
									}
								} else {
									formula = dynamicRule.formatResult(formula, targetFormat);
									//5.赋值目标字段
									AWSGrid.getGridAPI(boDefName).setFieldValue(rowIndx, targetField.split(".")[1], formula);
									rowData[targetField.split(".")[1]] = formula;
									dynamicRule.gridEditorEndEvent(targetField, rowIndx, rowData, boDefName);
								}
							}
						}
					}
				}
				for (var i = 0; i < calcRule.length; i++) {
					var changeField = calcRule[i].changeField;
					if (dynamicRule.indexOfInArray(changeField, thisBoDefName) && calcRule[i].formula.indexOf("COUNT(") > -1) {
						var targetField = calcRule[i].targetField;//目标字段
						var formula = calcRule[i].formula;//公式
						//1.先解析聚合函数
						formula = dynamicRule.executeAggrFunction(formula);
						awsui.ajax.request({
							type: "POST",
							url: "./jd",
							dataType: "json",
							async: false,
							data: {
								sid: $("#sid").val(),
								cmd: "CLIENT_BPM_FORM_RULE_CALC_BATCH_EXECUTE_GRID_RULE",
								boDefName: boDefName,
								processInstId: $("#processInstId").val(),
								targetField: targetField,
								formula: formula,
								fields: fields.join(","),
								calcField: awsui.encode(calcField),
								curPageData: curPageData,
							},
							success: function (r) {
							},
							error: function (r) {
							}
						});
					}
				}
			} else if (formType == "common") {//普通 子表rule   子表.字段1 = 子表.字段2+子表.字段3+主表.字段2 ;普通 子表rule   子表.字段1 = 子表.字段2+子表.字段3+主表.字段2 +sum((ajax)其他子表)
				//改变普通子表每一行数据，需要去数据库改变
				for (var i = 0; i < calcRule.length; i++) {
					var changeField = calcRule[i].changeField;
					if (dynamicRule.indexOfInArray(changeField, thisBoDefName) && calcRule[i].formula.indexOf("COUNT(") > -1) {
						var curPageData = "";
						var targetField = calcRule[i].targetField;//目标字段
						var formula = calcRule[i].formula;//公式
						//1.先解析聚合函数
						formula = dynamicRule.executeAggrFunction(formula);
						awsui.ajax.request({
							type: "POST",
							url: "./jd",
							dataType: "json",
							async: false,
							data: {
								sid: $("#sid").val(),
								cmd: "CLIENT_BPM_FORM_RULE_CALC_BATCH_EXECUTE_GRID_RULE",
								boDefName: boDefName,
								processInstId: $("#processInstId").val(),
								targetField: targetField,
								formula: formula,
								fields: fields.join(","),
								calcField: awsui.encode(calcField),
								curPageData: curPageData
							},
							success: function (r) {
								//刷新子表
								AWSCommonGrid.gotoPage(formItemModelId, $("#currentPage").val(), true);
							},
							error: function (r) {
							}
						});
					}
				}
			} else {
				for (var i = 0; i < calcRule.length; i++) {
					var changeField = calcRule[i].changeField;
					var tmpFormula = calcRule[i].formula;
					// 增加主表字段等于子表的某个字段求和/求平均等的计算，zhanghf 2020年10月30日 星期五
					if (dynamicRule.indexOfInArray(changeField, thisBoDefName) || tmpFormula.toLowerCase().indexOf("@grid") > -1 || tmpFormula.toLowerCase().indexOf("@sqlset") > -1 || tmpFormula.toLowerCase().indexOf("@sqlvalue") > -1 || tmpFormula.indexOf("SUM(") > -1 || tmpFormula.indexOf("COUNT(") > -1 || tmpFormula.indexOf("AVG(") > -1 || tmpFormula.indexOf("MAX(") > -1 || tmpFormula.indexOf("MIN(") > -1) {
						// if (dynamicRule.indexOfInArray(changeField, thisBoDefName)) {
						var targetField = calcRule[i].targetField;//目标字段
						var formula = tmpFormula;//公式
						var targetFormat = calcRule[i].targetFormat;//格式
						var isFormula = false;
						var isFormula = dynamicRule.isFormula(formula);
						if (formula.indexOf("@dateAdd") > -1) {
							isFormula = false;
						}
						//1.先解析聚合函数
						formula = dynamicRule.executeAggrFunction(formula);
						if (isFormula) {//是数学运算，如果字段是空赋值为0
							//2.替换其他字段
							for (var j = 0; j < fields.length; j++) {
								var f = fields[j];
								var value = calcField[f];
								if (value == '') {
									value = 0;
								}
								f = f.replace(".", "\\\.");
								var reg = "/" + f + "/g";
								formula = formula.replace(eval(reg), value);
							}
						} else {
							//2.替换其他字段
							for (var j = 0; j < fields.length; j++) {
								var f = fields[j];
								var value = calcField[f];
								f = f.replace(".", "\\\.");
								var reg = "/" + f + "/g";
								formula = formula.replace(eval(reg), value);
							}
						}
						//3.解析@公式
						formula = dynamicRule.executeAtScript(formula);
						if (isFormula) {
							//4.执行公式
							try {
								var result = eval(formula);
								if (result == "Infinity" || isNaN(result)) {
									result = 0;
								}
								if (targetFormat != "") {//格式化
									var len = 0;
									if (targetFormat.indexOf(",") > -1) {
										len = targetFormat.split(",")[1];
									}
									result = result.toFixed(len);
								}
								//5.赋值目标字段
								if (formType == "main" || formType == "common") {
									ui(targetField.split(".")[1], result,false);
									dynamicRule.fieldOnChangeCalcEvent(targetField, result);
									dynamicRule.fieldOnChangeEvent(targetField, result);
								}
							} catch (e) {
							}
						} else {
							formula = dynamicRule.formatResult(formula, targetFormat);
							//5.赋值目标字段
							if (formType == "main" || formType == "common") {
								ui(targetField.split(".")[1], formula,false);
								dynamicRule.fieldOnChangeCalcEvent(targetField, formula);
								dynamicRule.fieldOnChangeEvent(targetField, formula);
							}
						}
					}
				}
			}
		}
	}
	,
	executeFormulaByFirstCreate: function (thisBoDefName, rowIndx) {//第一次新建表单数据时触发相应表的规则
		for (var x = 0; x < dynamicRule.calcRules.length; x++) {
			var rule = dynamicRule.calcRules[x];
			var isGrid = rule.isGrid, boDefName = rule.boDefName, calcRule = rule.calcRule, formItemModelId = rule.formItemModelId, calcField = rule.calcField, fields = rule.field;
			if (boDefName == thisBoDefName) {
				var formType = "main";
				if (isGrid) {
					formType = dynamicRule.checkGridType(formItemModelId, boDefName);
				}
				dynamicRule.sort(fields);
				if (formType == "grid") {
					var curPageData = "";
					var girdObj = AWSGrid.getGrid(boDefName).awsGrid('option');
					if (girdObj.dataModel.data) {
						var executeGridCalc = function (rowData) {
							for (var i = 0; i < calcRule.length; i++) {
								var changeField = calcRule[i].changeField;
								var targetField = calcRule[i].targetField;//目标字段
								var formula = calcRule[i].formula;//公式
								var targetFormat = calcRule[i].targetFormat;//格式
								var calctime = calcRule[i].calctime;
								if (dynamicRule.inArray(calctime, "afterloadcalc")) {
									//1.先解析聚合函数
									var isFormula = false;
									var isFormula = dynamicRule.isFormula(formula);
									if (formula.indexOf("@dateAdd") > -1) {
										isFormula = false;
									}
									formula = dynamicRule.executeAggrFunction(formula);
									if (isFormula) {
										//2.替换rowData字段
										for (var j = 0; j < fields.length; j++) {
											var f = fields[j];
											if (f.split(".")[0] == boDefName) {
												var value = rowData[f.split(".")[1]];
												if (value == '') {
													value = 0;
												}
												var reg = "/" + f + "/g";
												formula = formula.replace(eval(reg), value);
											}
										}
										//3.替换其他字段
										for (var j = 0; j < fields.length; j++) {
											var f = fields[j];
											var value = calcField[f];
											if (value == '') {
												value = 0;
											}
											var reg = "/" + f + "/g";
											formula = formula.replace(eval(reg), value);
										}
									} else {
										//2.替换rowData字段
										for (var j = 0; j < fields.length; j++) {
											var f = fields[j];
											if (f.split(".")[0] == boDefName) {
												var value = rowData[f.split(".")[1]];
												var reg = "/" + f + "/g";
												formula = formula.replace(eval(reg), value);
											}
										}
										//3.替换其他字段
										for (var j = 0; j < fields.length; j++) {
											var f = fields[j];
											var value = calcField[f];
											var reg = "/" + f + "/g";
											formula = formula.replace(eval(reg), value);
										}
									}
									//3.解析@公式
									formula = dynamicRule.executeAtScript(formula);
									if (isFormula) {
										//4.执行公式
										try {
											var result = eval(formula);
											if (result == "Infinity" || isNaN(result)) {
												result = 0;
											}
											if (targetFormat != "") {//格式化
												var len = 0;
												if (targetFormat.indexOf(",") > -1) {
													len = targetFormat.split(",")[1];
												}
												result = result.toFixed(len);
											}
											//5.赋值目标字段
											AWSGrid.getGridAPI(boDefName).setFieldValue(rowIndx, targetField.split(".")[1], result);
											rowData[targetField.split(".")[1]] = result;
											dynamicRule.gridEditorEndEvent(targetField, rowIndx, rowData, boDefName);
										} catch (e) {
										}
									} else {
										formula = dynamicRule.formatResult(formula, targetFormat);
										//5.赋值目标字段
										try {
											AWSGrid.getGridAPI(boDefName).setFieldValue(rowIndx, targetField.split(".")[1], formula);
											rowData[targetField.split(".")[1]] = formula;
											dynamicRule.gridEditorEndEvent(targetField, rowIndx, rowData, boDefName);
										} catch (e) {
										}
									}
								}
							}
						}
						var data = girdObj.dataModel.data;
						if (typeof (rowIndx) != "undefined") {
							var rowData = data[rowIndx];
							executeGridCalc(rowData);
						} else {
							if (girdObj.dataModel.data) {
								curPageData = awsui.encode(girdObj.dataModel.data);
								for (var i = 0; i < data.length; i++) {
									executeGridCalc(data[i]);
								}
								for (var i = 0; i < calcRule.length; i++) {
									var targetField = calcRule[i].targetField;//目标字段
									var formula = calcRule[i].formula;//公式
									//1.先解析聚合函数
									formula = dynamicRule.executeAggrFunction(formula);
									awsui.ajax.request({
										type: "POST",
										url: "./jd",
										dataType: "json",
										async: false,
										data: {
											sid: $("#sid").val(),
											cmd: "CLIENT_BPM_FORM_RULE_CALC_BATCH_EXECUTE_GRID_RULE",
											boDefName: boDefName,
											processInstId: $("#processInstId").val(),
											targetField: targetField,
											formula: formula,
											fields: fields.join(","),
											calcField: awsui.encode(calcField),
											curPageData: curPageData,
										},
										success: function (r) {
											AWSGrid.refreshData('', boDefName, false, false);
										},
										error: function (r) {
										}
									});
								}
							}
						}
					}
				} else {
					for (var i = 0; i < calcRule.length; i++) {
						var changeField = calcRule[i].changeField;
						var targetField = calcRule[i].targetField;//目标字段
						var formula = calcRule[i].formula;//公式
						var targetFormat = calcRule[i].targetFormat;//格式
						var calctime = calcRule[i].calctime;
						if (dynamicRule.inArray(calctime, "afterloadcalc")) {
							var isFormula = false;
							var isFormula = dynamicRule.isFormula(formula);
							if (formula.indexOf("@dateAdd") > -1) {
								isFormula = false;
							}
							//1.先解析聚合函数
							formula = dynamicRule.executeAggrFunction(formula);
							if (isFormula) {
								//2.替换其他字段
								for (var j = 0; j < fields.length; j++) {
									var f = fields[j];
									var value = calcField[f];
									if (value == '') {
										value = 0;
									}
									var reg = "/" + f + "/g";
									formula = formula.replace(eval(reg), value);
								}
							} else {
								//2.替换其他字段
								for (var j = 0; j < fields.length; j++) {
									var f = fields[j];
									var value = calcField[f];
									var reg = "/" + f + "/g";
									formula = formula.replace(eval(reg), value);
								}
							}
							//3.解析@公式
							formula = dynamicRule.executeAtScript(formula);
							if (isFormula) {
								//4.执行公式
								try {
									var result = eval(formula);
									if (result == "Infinity" || isNaN(result)) {
										result = 0;
									}
									if (targetFormat != "") {//格式化
										var len = 0;
										if (targetFormat.indexOf(",") > -1) {
											len = targetFormat.split(",")[1];
										}
										result = result.toFixed(len);
									}
									//5.赋值目标字段
									if (formType == "main" || formType == "common") {
										ui(targetField.split(".")[1], result,false);
										dynamicRule.fieldOnChangeCalcEvent(targetField, result);
										dynamicRule.fieldOnChangeEvent(targetField, result);
									}
								} catch (e) {
								}
							} else {
								formula = dynamicRule.formatResult(formula, targetFormat);
								//5.赋值目标字段
								if (formType == "main" || formType == "common") {
									ui(targetField.split(".")[1], formula,false);
									dynamicRule.fieldOnChangeCalcEvent(targetField, formula);
									dynamicRule.fieldOnChangeEvent(targetField, formula);
								}
							}
						}
					}
				}
			}
		}
	}
	,
	findBoItem: function (boItemName, status) {// 查找组件
		var item;
		var isMobile = $("#isMobile").val() == 'true' ? true : false;
		if (isMobile) {
			if (status == "required") {
				if ($("input[name='" + boItemName + "']").attr("type") == "radio" || $("input[name='" + boItemName + "']").attr("type") == "checkbox") {
					item = $("input[id =" + boItemName + "_0]").parent();
				} else if ($("#" + boItemName + "_mobileopen").length > 0) {
					item = $("#" + boItemName + "_mobileopen").parent();
				} else if ($("#milestone" + boItemName).length > 0) {
					item = $("#milestone" + boItemName);
				} else if ($("#" + boItemName).parent().hasClass("mui-icon-div")) {
					item = $("#" + boItemName).parent();
				} else if ($("#awsui-address-" + boItemName).length > 0) {
					item = $("#awsui-address-" + boItemName);
				} else if ($("#" + boItemName).attr("componentid") == "AWSUI.Address") {
					item = $("#" + boItemName).parent();
				} else if ($("#" + boItemName + "_Readonly").length > 0) {
					item = $("#" + boItemName + "_Readonly");
				} else if ($("#awsuiFile_" + boItemName).length > 0) {
					item = $("#awsuiFile_" + boItemName);
				} else if ($("#" + boItemName).attr("componentid") == "AWSUI.MobileLocation") {//定位
					item = $(".location-placeholder-" + boItemName);
				} else if ($("#" + boItemName).attr("componentid") == "AWSUI.RelatedProcessTask") {//关联应用
					item = $("#" + boItemName).prev();
				} else if ($("#Cachet_" + boItemName).length > 0) {
					//电子印章
					item = $("#" + boItemName).prev();
				} else {
					item = $("#" + boItemName);
				}
			} else if (status == "visible") {
				item = $("#" + boItemName);
				if (item.length > 0) {
					item = item.closest("tr");
				} else {
					item = $("[name ='" + boItemName + "']").closest("tr");
				}
			}
		} else {
			if ($("#" + boItemName + "_Readonly").length > 0 && status != "required") {//只读的
				item = $("#" + boItemName + "_Readonly");
			} else if ($("#milestone" + boItemName).length > 0) {//里程碑
				item = $("#milestone" + boItemName);
			} else if ($("#" + boItemName).prev().hasClass("awsui-select-text") && $("#" + boItemName).parent().hasClass("awsui-select-span")) {
				//customSelect列表
				item = $("#" + boItemName).parent();
			} else if ($("#" + boItemName).parent().hasClass("awsui-combobox")) {
				//combobox下拉列表
				item = $("#" + boItemName).parent();
			} else if ($("#" + boItemName).hasClass("awsui-buttonedit")) {
				//字典类
				item = $("#" + boItemName).parent();
			} else if ($("#" + boItemName).hasClass("js-switch")) {
				//开关
				item = $("#" + boItemName).next();
			} else if ($("input[name='" + boItemName + "']").attr("type") == "radio" || $("input[name='" + boItemName + "']").attr("type") == "checkbox") {
				item = $("input[name='" + boItemName + "']").closest("table");
			} else if ($("#" + boItemName).attr("type") == "select2") {
				//select2列表
				item = $("#" + boItemName);
			} else if ($("#upfile_up_" + boItemName + "_File").length > 0) {
				//附件
				item = $("#up_" + boItemName + "_File");
			} else if ($("#awsuiFile_" + boItemName).length > 0) {
				item = $("#awsuiFile_" + boItemName);
			} else if ($("#slider-" + boItemName).length > 0) {
				//滑杆
				item = $("#slider-" + boItemName);
			} else if ($("#" + boItemName).attr("componentid") == "AWSUI.Button") {
				//按钮
				item = $("#BTN_" + boItemName);
			} else if ($("#" + boItemName).attr("componentid") == "AWSUI.TreeDictionary") {
				//树形字典
				item = $("#" + boItemName + "dicttree");
			} else if ($("#" + boItemName).attr("componentid") == "AWSUI.FlatDictionary") {
				//平板字典
				item = $("#" + boItemName + "_DISPLAY").parent();
			} else if ($("#" + boItemName).attr("componentid") == "AWSUI.Team") {
				//群组
				item = $("#" + boItemName).prev();
			} else if ($("#" + boItemName).attr("componentid") == "AWSUI.LogoPhoto") {
				//图片标识
				item = $("#" + boItemName + "_URL");
			} else if ($("#" + boItemName).attr("componentid") == "AWSUI.Rating") {
				//星级打分
				item = $("#" + boItemName + "_m_star");
			} else if ($("#" + boItemName).attr("componentid") == "AWSUI.BOAC") {
				//自定义权限
				item = $("#BOAC_" + boItemName);
			} else if ($("#" + boItemName).attr("componentid") == "AWSUI.XCode") {
				//二维码
				item = $("#" + boItemName).prev();
			} else if ($("#" + boItemName).attr("componentid") == "AWSUI.RelatedProcessTask") {
				//流程关联任务
				item = $("#" + boItemName).prev();
			} else if ($("#" + boItemName).attr("componentid") == "AWSUI.ProcessDefScope") {
				//委托流程
				item = $($("#" + boItemName).siblings()[0]);
			} else if ($("#" + boItemName).attr("componentid") == "AWSUI.KnwlPortal") {
				//知识门户
				item = $("#" + boItemName);
			} else if ($("#" + boItemName).attr("componentid") == "AWSUI.FieldTable") {
				//知识门户
				item = $("#" + boItemName).next().next();
			} else if ($("#" + boItemName).attr("type") == "text/plain" && status == "visible") {
				//HTML
				item = $("#" + boItemName).parent();
			} else if ($("#awsui-address-" + boItemName).length > 0) {
				item = $("#awsui-address-" + boItemName);
			} else if ($("#" + boItemName).attr("componentid") == "AWSUI.Address") {
				item = $("#" + boItemName).parent();
			} else if ($("#" + boItemName).attr("componentid") == "AWSUI.hwsignature") {
				//手写签批
				item = $("#" + boItemName).parent();
			} else if ($("#" + boItemName).attr("componentid") == "AWSUI.iweboffice") {
				//金格
				item = $("#" + boItemName).prev();
			} else if ($("#" + boItemName).attr("componentid") == "AWSUI.AddressSelector") {
				//省市县
				item = $("#" + boItemName + "_addressSelector").parents('.addressSelectorOuter');
			} else if ($("#Cachet_" + boItemName).length > 0) {
				//电子印章
				item = $("#" + boItemName).prev();
			} else if ($("#streamBoItemName").val() == boItemName) {
				//信息流
				item = $("#dynamicStreamForm");
			} else {
				//普通组件
				item = $("#" + boItemName);
			}
		}
		return item;
	}
	,
	sort: function (array) {
		for (var j = 0; j < array.length - 1; j++) {
			//两两比较，如果前一个比后一个大，则交换位置。
			for (var i = 0; i < array.length - 1 - j; i++) {
				if (array[i].length < array[i + 1].length) {
					var temp = array[i];
					array[i] = array[i + 1];
					array[i + 1] = temp;
				}
			}
		}
	}
	,
	ifReadOnly: function (boItemName) {
		if ($("#" + boItemName + "_Readonly").length > 0) {
			return true;
		} else if ($("input[id^='" + boItemName + "']").attr("type") == "radio" || $("input[id^='" + boItemName + "']").attr("type") == "checkbox") {
			if ($("input[id^='" + boItemName + "']").prop("disabled") == true) {
				return true;
			}
		} else if ($("#" + boItemName).prop("disabled") == true) {
			return true;
		} else if ($("#" + boItemName).attr("componentid") == 'AWSUI.File' && $("#" + boItemName).parent().find("#up_" + boItemName + "_File").length == 0) {
			return true;
		}
		return false;
	}
	,
	indexOfInArray: function (changeField, str) {
		for (var i = 0; i < changeField.length; i++) {
			if (changeField[i].indexOf(str) > -1) {
				return true;
			}
		}
		return false;
	}
	,
	removeDateSecond: function (str) {
		var date = new Date(str);
		var year = date.getFullYear();
		var mon = date.getMonth() + 1;
		var day = date.getDate();
		var hour = date.getHours();
		var minute = date.getMinutes();
		mon = mon < 10 ? "0" + mon : mon;
		day = day < 10 ? "0" + day : day;
		hour = hour < 10 ? "0" + hour : hour;
		minute = minute < 10 ? "0" + minute : minute;
		return year + "/" + mon + "/" + day + " " + hour + ":" + minute;
	}
	,
	referenceEntryGridChange: function () {//参考录入
	}
	,
	getParams: function (url) {
		var params = {};
		try {
			if (url.indexOf("?") > -1) {
				var ps = url.split("?")[1].split("&");
				for (var i = 0; i < ps.length; i++) {
					var paramStr = ps[i];
					params[paramStr.substring(0, paramStr.indexOf("="))] = paramStr.substring(paramStr.indexOf("=") + 1);
				}
			}
		} catch (e) {
		}
		return params;
	},
	isRelationGrid: function (gridName) {
		try {
			for (var i = 0, size_i = this.config.requiredRule.length; i < size_i; i++) {
				var requiredRule = this.config.requiredRule[i];
				for (var j = 0, size_j = requiredRule.ruleGrids.length; j < size_j; j++) {
					var requiredRuleElement = requiredRule.ruleGrids[j];
					if (gridName == requiredRuleElement) {
						return true;
					}
				}
			}
		} catch (e) {
		}
		return false;
	},
	formatResult: function (result, targetFormat) {
		if (targetFormat != "") {//格式化
			var len = 0;
			if (targetFormat.indexOf(",") > -1) {
				len = targetFormat.split(",")[1];
			}
			if (!isNaN(result)) {
				result = parseFloat(result).toFixed(len);
				result = parseFloat(result).toFixed(len);
				if (result == "-0") {
					result = "0";
				}
			}
		}
		return result;
	}
}