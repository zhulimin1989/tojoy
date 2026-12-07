/** 该js中存放与设计器相关的方法*/
$(document).ready(function() {
	var sid = $("#sid").val();
	var dmnDefId = $("#dmnDefId").val();
	var appId = $("#appId").val();
	var diagramUrl = './w?sid='+sid+'&cmd=CONSOLE_M_DMN_DESIGNER_GET_CONTENT&dmnDefId='+dmnDefId;
	DMNDesigner.init();
	DMNDesigner.initBasicAttributes();
	//获取dmn数据
	$.get(diagramUrl, DMNDesigner.openDiagram, 'text');
    window.addEventListener('message', function(e) {
        var action = e.data;
        //为true执行保存事件
        if (action == "true") {
            //点击保存按钮，执行保存事件（需要按照情况修改）
            $("#bar_save").trigger("click")
        }
    }, false);
	$('#bar_save').click(DMNDesigner.saveDiagram);
	DMNDesigner.initDmnSvgImg();
	//打开模拟测试窗口
	/*setTimeout(function () {
		if (typeof (extendInfo) != "") {
			var info = awsui.decode(extendInfo);
			if (info.showRunTestDlg == true) {
				$("#toolbar-run").click();
			}
		}
	}, 1100);*/
	setTimeout(function () {
		if (typeof (extendInfo) != "") {
			var info = awsui.decode(extendInfo);
			if (info.versionStatus == 0) {
				DMNDesigner.updateBusinessRuleTaskWarningMsg(info.id, info.appId);
			}
		}
	}, 1100);
})
var DMNDesigner = {
	promptMsg: "",
	dmnModeler : {},
	init:function () {
		//初始化dmn设计器
		dmnModeler = new DmnJS({
			container: '#canvas',
			common:{
				keyboard: {
					bindTo: window
				}
			}
		});
	},
	initBasicAttributes:function(){
		DMNDesigner.initVersionInfo();
		DMNDesigner.initLeftDrdTitle();
		/*DMNDesigner.initIconFontCode();*/
	},
	/*initIconFontCode:function(){
		if (typeof (extendInfo) != "") {
			var info = awsui.decode(extendInfo);
			if (typeof (info.iconFontCode) != 'undefined' && info.iconFontCode != "") {
				var iconFont = '<i class="awsui-iconfont">' + info.iconFontCode + '</i>'
				$("#dmn_properties").html(iconFont);
			}else {
				$("#dmn_properties").html("<i class=\"awsui-iconfont\">&#xe8b2;</i>");
			}
			if (typeof (info.iconFontColor) != 'undefined' && info.iconFontColor !="") {
				$("#dmn_properties").css('background', info.iconFontColor);
			}else {
				$("#dmn_properties").css('background', "#3380E6");
			}
		}
	},*/
	initVersionInfo:function(){
		var toolbarVersionInfo = "设计版";
		if (typeof (extendInfo) != "") {
			var info = awsui.decode(extendInfo);
			var versionNo = info.versionNo;
			var versionStatus = info.versionStatus;
			if (typeof (versionStatus) != "undefined") {
				if (versionStatus == '1') {
					toolbarVersionInfo = "设计版";
				} else if (versionStatus == '2') {
					toolbarVersionInfo = "停用版";
				} else if (versionStatus == '0') {
					toolbarVersionInfo = "发布版";
				}
			}
			if (typeof (versionNo) != "undefined") {
				toolbarVersionInfo += "(V" + versionNo + ".0)"
			}
			$("#toolbar-version-info").html(toolbarVersionInfo);
		}
	},
	saveDiagram:function (isMark,isNewVersion,callback){
		if (typeof (isMask) == 'undefined' || isMask != false) {
			$.simpleAlert("正在保存...", "loading");
		}
		var dmnDefId = $("#dmnDefId").val();
		var svgXml = "";
		var dmnXml = "";
		if(dmnModeler.getActiveView().id == dmnDefId && dmnModeler.getActiveView().type =='drd'){
            try {
                $("#designer_bottom_tab").find("#" + dmnDefId).click();
            } catch (e) {
            }
		}
		dmnModeler.saveXML({ format: true }, function(err, xml) {
			if (err) {
				return console.error('could not save DMN diagram', err);
			}
			if(typeof(isNewVersion) !="undefined" && isNewVersion ==true){
				//新创建版本不校验xml
				sendSaveDmn();
			}else {
				var promptMsg = DMNDesigner.validateDiagram(xml,sendSaveDmn);
				if(!promptMsg){
					$.simpleAlert("close");
					return false;
				}else {
					DMNDesigner.closePromptConsole();
				}
			}
			function sendSaveDmn() {
				isSave = true;
				//生成svg图片xml
				var drdView = dmnModeler.getViews()[0];
				if (typeof (drdView) != "undefined") {
					dmnModeler._getViewer(drdView).saveSVG({}, function (params, svg) {
						svgXml = svg;
					});
				}
				//生成dmnXml，重新生成一次，validateDiagram校验变量名称没有时，会默认添加input1+++，output1+++操作更改数据。
				dmnModeler.saveXML({ format: true }, function(err, xml) {
					dmnXml = xml;
				});
				var newVersionType = "";
				if(typeof(isNewVersion) !="undefined" && isNewVersion ==true){
					newVersionType = "newVersion";
				}
				var params = awsui.decode(extendInfo);
				params.newVersionType = newVersionType;
				awsui.ajax.request({
					url : "./jd",
					method : "POST",
					data: {
						sid: $("#sid").val(),
						cmd: "CONSOLE_M_DMN_DESIGNER_SAVE_CONTENT",
						appId: $("#appId").val(),
						dmnDefId: $("#dmnDefId").val(),
						xml: dmnXml,
						svgXml: svgXml,
						params: JSON.stringify(params)
					},
					ok : function(r) {
						if (r.result == "error") {
							$.simpleAlert(r.msg, r.result, 2000);
						}else {
							if(typeof(r.data) !=""){
								extendInfo = JSON.stringify(r.data);
							}
                            window.parent.postMessage("saveSuccess","*");
                            try {
                                window.dmnNpsInstance.npsCode = 'NPS20243';//弹出nps页面
                            } catch (e) {
                            }
						}
						if(callback){
							callback();
						}
					},
					err:function(r){
						$.simpleAlert("close");
					}
				});
			}
		});
	},
	validateDiagram:function(dmnXml,callback){
		var dmnDefId = $("#dmnDefId").val();
		var validateFlag = true;
		//1.校验drd规则图中元素不能为空
		var currentDefinitions = dmnModeler.getDefinitions();
		if(typeof(currentDefinitions) != "undefined"){
			if(currentDefinitions.drgElement.length == 0){
				DMNDesigner.consoleAddMsg("决策规则图无元素，请点击左侧工具栏添加元素","warning");
				return false;
			}
		}
		//2.校验当前dmn视图，可能是决策表或者决策表达式
		var currentView = dmnModeler._activeView;
		var numberStart = /^\d/;
		if(currentView.type == "literalExpression" && (currentView.element.variable.name == "" || typeof currentView.element.variable.name =='undefined')){
			DMNDesigner.consoleAddMsg("[变量名称]不允许为空","warning");
			return false;
		}
		if((currentView.type == "literalExpression" &&  (checkSymbols(currentView.element.variable.name) || currentView.element.variable.name.indexOf('(') > -1 || currentView.element.variable.name.indexOf(')') > -1 || currentView.element.variable.name.indexOf('[') > -1 || currentView.element.variable.name.indexOf(']') > -1 || currentView.element.variable.name.indexOf(' ') > -1) ) || (currentView.type == "literalExpression" && numberStart.test(currentView.element.variable.name))){
			DMNDesigner.consoleAddMsg("[变量名称]不允许包含空格()[]|'\"。、，+*!/%^=\\!&:;~`#<>$等字符，不能以数字开头","warning");
			return false;
		}
		if(currentView.type == "decisionTable"){
			var validateResult = DMNDesigner.validateDecisionTable(currentView);
			if(!validateResult){
				return false;
			}
		}
		var msg = "";
		//3.校验drd规则图中所有元素名称不能为空
		$.each(dmnModeler._views, function (index, item) {
			if (item.id == dmnDefId) {
				if(typeof(item) !="undefined" && item.element.drgElement.length > 0){
					$.each(item.element.drgElement,function (index,drgElement) {
						if(drgElement.name == null){
							$("#canvas").find("[data-element-id='"+drgElement.id+"']").children().eq(0).children().eq(0).addClass("svgElementWarning");
							validateFlag = false;
						}
					});
				}
			}
		});
		if(!validateFlag){
			if(dmnModeler._activeView.id == dmnDefId){
				msg = "元素名称不能为空，请填写红色框元素名称";
			}else{
				msg = "元素名称不能为空，请填写未命名元素名称";
			}
			DMNDesigner.consoleAddMsg(msg,"warning");
			return false;
		}

		//4.校验drd规则图中其他元素变量名称不能空
		$.each(dmnModeler._views, function (index, item) {
			if (item.id != dmnDefId && item.id != currentView.id) {
				if(item.type == "literalExpression" && (typeof(item.element.variable.name) == "undefined" || item.element.variable.name == "")){
					msg += "决策:["+item.name+"]变量名称不允许为空，请进入["+item.name+"]内填写变量名称";
					validateFlag = false;
				}
				if((item.type == "literalExpression" && item.element.variable.name != "" && typeof(item.element.variable.name) != "undefined" && checkSymbols(item.element.variable.name)) || (item.type == "literalExpression" && item.element.variable.name != "" && typeof(item.element.variable.name) != "undefined" && numberStart.test(item.element.variable.name)) || (item.type == "literalExpression" && item.element.variable.name != "" && typeof(item.element.variable.name) != "undefined" && (item.element.variable.name.indexOf('(') > -1 || item.element.variable.name.indexOf(')') > -1 || item.element.variable.name.indexOf('[') > -1 || item.element.variable.name.indexOf(']') > -1 || item.element.variable.name.indexOf(' ') > -1))){
					msg += "决策:["+item.name+"]变量名称不允许包含空格()[]|'\"。、，+*/%^=\\!&:;~`#<>$等字符，不能以数字开头";
					validateFlag = false;
				}
				if(item.type == "decisionTable"){
					var inputSymbolsFalg = false;
					var outputSymbolsFalg = false;
					var decisionLogic = item.element.decisionLogic;
					var logicInputs = decisionLogic.input;
					//输入输出列变量名称为空时，默认给输入列in1++，输出列out1++
					var logicInputsArray = [];
					var inputVariableName = "input";
					var inputVariableNum = 1;
					$.each(logicInputs,function (index, item) {
						if(typeof(item.inputVariable) != "undefined" && item.inputVariable != ""){
							logicInputsArray.push(item.inputVariable);
						}
					});
					$.each(logicInputs,function (index, item) {
						if(typeof(item.inputVariable) == "undefined" || item.inputVariable == ""){
							var arrayIndex = -1;
							var variable = "";
							do{
								variable = inputVariableName + inputVariableNum++;
								arrayIndex = $.inArray(variable,logicInputsArray);
							}while (arrayIndex >= 0);
							item.inputVariable = variable;
						}
					});
					var logicOutputs = decisionLogic.output;
					var logicOutputsArray = [];
					var outputVariableName = "output";
					var outputVariableNum = 1;
					$.each(logicOutputs,function (index, item) {
						if(typeof(item.name) != "undefined" && item.name != ""){
							logicOutputsArray.push(item.name);
						}
					});
					$.each(logicOutputs,function (index, item) {
						if(typeof(item.name) == "undefined" || item.name == ""){
							var arrayIndex = -1;
							var variable = "";
							do {
								variable = outputVariableName + outputVariableNum++;
								arrayIndex = $.inArray(variable, logicOutputsArray);
							} while (arrayIndex >= 0);
							item.name = variable;
						}
					});
					if(validateFlag){
						$.each(logicInputs,function (index, item) {
							if(checkSymbols(item.inputVariable) || numberStart.test(item.inputVariable) || item.inputVariable.indexOf('(') > -1 || item.inputVariable.indexOf(')') > -1 || item.inputVariable.indexOf('[') > -1 || item.inputVariable.indexOf(']') > -1 || item.inputVariable.indexOf(' ') > -1){
								inputSymbolsFalg = true;
								validateFlag = false;
							}
						});
						$.each(logicOutputs,function (index, item) {
							if(checkSymbols(item.name) || numberStart.test(item.name) || item.name.indexOf('(') > -1 || item.name.indexOf(')') > -1 || item.name.indexOf('[') > -1 || item.name.indexOf(']') > -1 || item.name.indexOf(' ') > -1){
								outputSymbolsFalg = true;
								validateFlag = false;
							}
						});
						if(inputSymbolsFalg || outputSymbolsFalg){
							msg += "决策:["+item.name+"]变量名称不允许包含空格()[]|'\"。、，+*/%^=\\!&:;~`#<>$等字符，不能以数字开头。请进入["+item.name+"]内修改列变量名称";
						}
					}
				}
			}
		});

		if(!validateFlag){
			DMNDesigner.consoleAddMsg(msg,"warning");
			return false;
		}

		//5.校验drd规则图中其他决策表数据是否正确
		$.each(dmnModeler._views, function (index, item) {
			if (item.id != dmnDefId && item.id != currentView.id) {
				if(item.type == "decisionTable"){
					var validateResult = DMNDesigner.validateDecisionTable(item);
					if(!validateResult && validateFlag){
						validateFlag = false;
					}
				}
			}
		});

		if(validateFlag){
			awsui.ajax.request({
				url : "./jd",
				method : "POST",
				data: {
					sid: $("#sid").val(),
					cmd: "CONSOLE_M_DMN_DESIGNER_VALIDATE",
					dmnDefId:dmnDefId,
					xml: dmnXml,
				},
				ok : function(r) {
					if (r.result == "error") {
						$.simpleAlert(r.msg, r.result, 2000);
					}else {
						if(callback){
							callback();
						}
					}
					$.simpleAlert("close");
				},
				err:function(r){
					$.simpleAlert("close");
				}
			});
			return true;
		}else {
			return false;
		}
	},
	openDiagram:function (dmnXML) {
		dmnModeler.importXML(dmnXML, function(err) {
			if (err) {
				return console.error('could not import DMN 1.1 diagram', err);
			}
			var activeView = dmnModeler.getActiveView();
			if (activeView.type === 'drd') {
				var activeEditor = dmnModeler.getActiveViewer();
				var canvas = activeEditor.get('canvas');
				canvas.zoom('fit-viewport');
			}
			//初始化底部视图切换栏
			if (activeView.type == 'drd' && typeof (activeView.element.drgElement) != "undefined" && activeView.element.drgElement.length > 0) {
				$.each(activeView.element.drgElement, function (index, item) {
					if (item.$type == 'dmn:Decision' && typeof(item.decisionLogic) != 'undefined' && (item.decisionLogic.$type == 'dmn:DecisionTable' || item.decisionLogic.$type == 'dmn:LiteralExpression')) {
						var tabName = "未命名";
						if (typeof (item.name) != "undefined" && item.name != null) {
							tabName = item.name;
						}
						tabHtml = "<div id=\"" + item.id + "\" class=\"tab\" onclick='DMNDesigner.changeDesignerView(\"" + item.id + "\")'>" + tabName + "</div>";
						var isExistTab = false;
						$("#designer_bottom_tab div").each(function (index1,item1) {
							if(item1.id == item.id){
								isExistTab = true;
							}
						});
						if(!isExistTab){
							$("#designer_bottom_tab").append(tabHtml);
							DMNDesigner.isShowTabsNextBut();
						}
					}
				});
			}
			//发布版禁用drd工具框
			var versionStatus = '1';
			const extensionElements = dmnModeler._definitions.extensionElements;
			if (typeof (extensionElements) != 'undefined' && extensionElements.values.length > 0) {
				versionStatus = extensionElements.values[0].versionStatus;
			}
			if(versionStatus == '0'){
				$(".dmn-drd-container").find(".djs-palette-entries").find("div[data-action='create.decision']").attr("title","发布版本不能添加决策");
				$(".dmn-drd-container").find(".djs-palette-entries").find("div[data-action='create.input-data']").attr("title","发布版本不能添加输入数据");
				$(".dmn-drd-container").find(".djs-palette-entries").find("div[data-action='create.knowledge-source']").attr("title","发布版本不能添加知识源");
				$(".dmn-drd-container").find(".djs-palette-entries").find("div[data-action='create.business-knowledge-model']").attr("title","发布版本不能添加知识模型");
			}

		});
	},
	addDesignerBottomTab:function(element){
		if(typeof(element) !="undefined"){
			var businessObject = element.businessObject;
			if(typeof(businessObject) !="undefined"){
				var isExistTab = false;
				$("#designer_bottom_tab div").each(function (index,item) {
					if(item.id == businessObject.id){
						isExistTab = true;
						$("#designer_bottom_tab div").each(function (index, item1) {
							$(item1).removeClass("open");
						});
						$(item).addClass("open");
					}
				});
				var tabName = "未命名";
				if(!isExistTab){
					isSave = false;
					if(typeof(businessObject.name) != "undefined" && businessObject.name != null){
						tabName = businessObject.name;
					}
					var tabHtml = "<div id=\""+businessObject.id+"\" class=\"tab open\" onclick='DMNDesigner.changeDesignerView(\""+businessObject.id+"\")'>"+tabName+"</div>"
					$("#designer_bottom_tab div").each(function (index, item) {
						$(item).removeClass("open");
					});
					$("#designer_bottom_tab").append(tabHtml);
					DMNDesigner.isShowTabsNextBut();
				}else{
					if(typeof(businessObject.name) != "undefined" && businessObject.name != null){
						tabName = businessObject.name;
					}
				}
				DMNDesigner.initLeftToolbarDmnTitle(tabName);
			}
		}
	},
	addDecisionTab: function (element) {
		if (typeof (element) != "undefined") {
			var businessObject = element.businessObject;
			var tabName = "未命名";
			if (typeof (businessObject) != "undefined") {
				if (typeof (businessObject.name) != "undefined" && businessObject.name != null) {
					tabName = businessObject.name;
				}
				var tabHtml = "<div id=\"" + businessObject.id + "\" class=\"tab\" onclick='DMNDesigner.changeDesignerView(\"" + businessObject.id + "\")'>" + tabName + "</div>";
				$("#designer_bottom_tab").append(tabHtml);
				DMNDesigner.isShowTabsNextBut();
			}
		}
	},
	delDesignerBottomTab(element) {
		if (typeof (element) != "undefined") {
			isSave = false;
			$("#designer_bottom_tab div").each(function (index, item) {
				if (item.id == element.id) {
					$("#designer_bottom_tab").find('#' + item.id).remove();
				}
			});
			DMNDesigner.isShowTabsNextBut();
		}
	},
	changeDesignerView: function (viewId) {
		isSave = false;
		$.each(dmnModeler._views, function (index, item) {
			if (item.id == viewId) {
				dmnModeler.open(item);
			}
		});
		$("#designer_bottom_tab div").each(function (index, item) {
			$(item).removeClass("open");
		});
		var currentTab = $("#designer_bottom_tab").find('#' + viewId);
		currentTab.addClass("open");
		var dmnDefId = $("#dmnDefId").val();
		if(dmnDefId == viewId){
			DMNDesigner.initLeftDrdTitle();
		}else {
			DMNDesigner.initLeftToolbarDmnTitle(currentTab[0].textContent);
		}
		$("#toolbar-decision-table-title").text(currentTab[0].textContent);
	},
	changeDecisionTableName:function (viewId,name) {
		isSave = false;
		if(name == null || name == ""){
			name = "未命名";
		}
		$("#canvas").find("[data-element-id='"+viewId+"']").children().eq(0).children().eq(0).removeClass("svgElementWarning");
		$("#designer_bottom_tab div").each(function (index, item) {
			if (item.id == viewId) {
				$(item).text(name);
				DMNDesigner.initLeftToolbarDmnTitle(name,false);
			}
		});
	},
	initDmnSvgImg:function () {
		//进入设计器就先保存一下次svg图片
		setTimeout(function () {
			var svgXml = "";
			var drdView = dmnModeler.getViews()[0];
			if(typeof(drdView) !="undefined" && drdView.element.drgElement.length > 0){
				dmnModeler._getViewer(drdView).saveSVG({},function (params,svg) {
					svgXml = svg;
				});
				awsui.ajax.request({
					url : "./jd",
					method : "POST",
					data: {
						sid: $("#sid").val(),
						cmd: "CONSOLE_M_DMN_DESIGNER_SAVE_SVG_IMG",
						appId: $("#appId").val(),
						dmnDefId: $("#dmnDefId").val(),
						svgXml: svgXml
					},
					ok : function(r) {
						if (r.result == "error") {
							console.log(r.msg);
						}
					}
				});
			}
		},500);
	},
	initLeftToolbarDmnTitle:function (name,isShow) {
		if(typeof(isShow) == 'undefined' || isShow == true){
			$("#toolbar-dmn-title").show();
		}
		var dmnDefId = $("#dmnDefId").val();
		var toolbarDrdTitle = "";
		$("#designer_bottom_tab div").each(function (index, item) {
			if (item.id == dmnDefId) {
				toolbarDrdTitle = item.textContent;
			}
		});
		$("#toolbar-drd-title").text(toolbarDrdTitle);
		$("#toolbar-decision-table-title").text(name);
		//drd主视图不显示二级标题
		if(typeof(dmnModeler._activeView) != 'undefined' && dmnModeler._activeView.type == 'drd'){
			$("#toolbar-drd-title-delimiter").hide();
			$("#toolbar-decision-table-title").hide();
		}else {
			if (!showIconTitle) {
				$("#toolbar-drd-title-delimiter").hide();
			} else {
				$("#toolbar-drd-title-delimiter").show();
			}
			$("#toolbar-decision-table-title").show();
		}
		//决策表视图显示更多按钮
		if(typeof(dmnModeler._activeView) != 'undefined' && dmnModeler._activeView.type != 'decisionTable'){
			$("#toolbar-moremenu").hide();
		}else {
			$("#toolbar-moremenu").show();
			$(".tjs-table-container").scroll(function () {
				$(".simple-mode-button").css("left","9999px");
			});
		}
	},
	initLeftDrdTitle:function() {
		var dmnDefName = $("#dmnDefName").val();
		$("#toolbar-drd-title").text(dmnDefName);
		$("#toolbar-dmn-title").show();
		$("#toolbar-drd-title-delimiter").hide();
		$("#toolbar-decision-table-title").hide();
		$("#toolbar-moremenu").hide();
		if (!showIconTitle) {
			$("#toolbar-drd-title").hide();
			$("#toolbar-globalproperties").hide();
			$("#toolbar-dmn-title").css("margin-left", "0");
		}else {
			$("#toolbar-globalproperties").show();
		}
	},
	validateDecisionTable:function (dmnViewer) {
		var numberStart = /^\d/;
		var decisionName = dmnViewer.name == null ? '未命名' : dmnViewer.name;
		var msg = "决策[" + decisionName + "] ";
		var inputIndex = '';
		var inputRowIndex = '';
		var inputFlag = false;
		var outputIndex = '';
		var outputRowIndex = '';
		var outputFlag = false;
		var decisionLogic = dmnViewer.element.decisionLogic;
		var logicInputs = decisionLogic.input;
		var logicRules = decisionLogic.rule;
		//输入输出列变量名称为空时，默认给输入列in1++，输出列out1++
		var logicInputsArray = [];
		var inputVariableName = "input";
		var inputVariableNum = 1;
		$.each(logicInputs,function (index, item) {
			if(typeof(item.inputVariable) != "undefined" && item.inputVariable != ""){
				logicInputsArray.push(item.inputVariable);
			}
		});
		$.each(logicInputs,function (index, item) {
			if(typeof(item.inputVariable) == "undefined" || item.inputVariable == ""){
				var arrayIndex = -1;
				var variable = "";
				do{
					variable = inputVariableName + inputVariableNum++;
					arrayIndex = $.inArray(variable,logicInputsArray);
				}while (arrayIndex >= 0);
				item.inputVariable = variable;
			}
		});
		var logicOutputs = decisionLogic.output;
		var logicOutputsArray = [];
		var outputVariableName = "output";
		var outputVariableNum = 1;
		$.each(logicOutputs,function (index, item) {
			if(typeof(item.name) != "undefined" && item.name != ""){
				logicOutputsArray.push(item.name);
			}
		});
		$.each(logicOutputs,function (index, item) {
			if (typeof (item.name) == "undefined" || item.name == "") {
				var arrayIndex = -1;
				var variable = "";
				do {
					variable = outputVariableName + outputVariableNum++;
					arrayIndex = $.inArray(variable, logicOutputsArray);
				} while (arrayIndex >= 0);
				item.name = variable;
			}
		});
		//校验变量名称特殊字符
		$.each(logicInputs,function (index, item) {
			if(checkSymbols(item.inputVariable) ||  numberStart.test(item.inputVariable) || item.inputVariable.indexOf('(') > -1 || item.inputVariable.indexOf(')') > -1 || item.inputVariable.indexOf('[') > -1 || item.inputVariable.indexOf(']') > -1 || item.inputVariable.indexOf(' ') > -1){
				inputIndex += ",";
				var cell = index + 1;
				inputIndex += item.inputVariable + "第[" + cell + "]列";
				inputFlag = true;
			}
		});
		$.each(logicOutputs,function (index, item) {
			if(checkSymbols(item.name) || numberStart.test(item.name) || item.name.indexOf('(') > -1 || item.name.indexOf(')') > -1 || item.name.indexOf('[') > -1 || item.name.indexOf(']') > -1 || item.name.indexOf(' ') > -1){
				outputIndex += ",";
				var cell = index + 1;
				outputIndex += item.name +"第[" + cell + "]列";
				outputFlag = true;
			}
		});
		if(inputFlag){
			msg += "输入列" + inputIndex.substring(1, inputIndex.length) + "，";
		}
		if(outputFlag){
			msg += "输出列" + outputIndex.substring(1, outputIndex.length) + "，";
		}
		if(inputFlag || outputFlag){
			DMNDesigner.consoleAddMsg(msg + "变量名称不允许包含空格()[]|'\"。、，+*!/%^=\\!&:;~`#<>$等字符，不能以数字开头","warning");
			return false;
		}

		//校验决策表输入输出列变量名称不能重复
		var inpputVariableNames = [];
		$.each(logicInputs,function (index, item) {
			var arrayIndex = $.inArray(item.inputVariable,inpputVariableNames);
			if(arrayIndex >= 0){
				if(inputIndex.indexOf(arrayIndex +1) == -1){
					inputIndex += ",";
					var cell = arrayIndex +1;
					inputIndex += item.inputVariable + "第[" + cell + "]列";
				}
				inputIndex += ",";
				var cell = index +1;
				inputIndex += item.inputVariable + "第[" + cell + "]列";
				inputFlag = true;
				inpputVariableNames.push(Math.random().toString(36).substr(2));//随机数占位
			}else{
				inpputVariableNames.push(item.inputVariable);
			}
		});
		var outputVariableNames = [];
		$.each(logicOutputs,function (index, item) {
			var arrayIndex = $.inArray(item.name,outputVariableNames);
			if(arrayIndex >= 0){
				if(outputIndex.indexOf(arrayIndex +1) == -1){
					outputIndex += ",";
					var cell = arrayIndex +1;
					outputIndex += item.name +"第[" + cell + "]列";
				}
				outputIndex += ",";
				var cell = index +1;
				outputIndex += item.name +"第[" + cell + "]列";
				outputFlag = true;
				outputVariableNames.push(Math.random().toString(36).substr(2));//随机数占位
			}else{
				outputVariableNames.push(item.name);
			}
		});
		if(inputFlag){
			msg += "输入列" + inputIndex.substring(1, inputIndex.length) + "，";
		}
		if(outputFlag){
			msg += "输出列" + outputIndex.substring(1, outputIndex.length) + "，";
		}
		if(inputFlag || outputFlag){
			DMNDesigner.consoleAddMsg(msg + "变量名称不允许重复","warning");
			return false;
		}

		var decisionInputMsg = [];
		var decisionOutputMsg = [];
		//校验决策表中的数据类型
		$.each(logicInputs,function (inputsIndex, input) {
			var inputFlag = false;
			var inputType = input.inputExpression.typeRef;
			if(typeof(inputType) != "undefined" && inputType != ""){
				$.each(logicRules,function (ruleIndex, rule){
					var ruleFlag = false;
					var value= rule.inputEntry[inputsIndex].text;
					if(typeof(value) != "undefined" && value != ""){
						if(inputType == "boolean"){//校验布尔型
							if(value == "true" || value == "false"){
							}else {
								if(!ruleFlag){
									inputIndex += ",";
									var cell = inputsIndex +1;
									inputIndex += input.inputVariable + "第" + cell + "列";
									inputRowIndex += ",";
									inputRowIndex += ruleIndex +1;
									decisionInputMsg.push("布尔型数据值只能为true或false，请重新编辑此列布尔值。");
									inputFlag = true;
									ruleFlag = true;
								}
							}
						}else if(inputType == "integer"){//校验整数型
							var rangReg = /^(\[|\]){1}(-?(?:[0-9]|\.[0-9])+){1,}\.\.(-?(?:[0-9]|\.[0-9])+){1,}(\[|\]){1}$/;
							var reg=/^-?\d+$/;
							if (value.substring(0, 4) == 'not(' && value.substring(value.length - 1, value.length) == ')') {
								var matches = value.match(/^\s*not\((.*)\)\s*$/);
								if (matches) {
									value = matches[1];
								}
							}
							var values = value.split(",");
							values.forEach(function (value) {
								if(rangReg.test(value.trim())){
									var rangResult = rangReg.exec(value);
									var firstNum = rangResult[2];
									var secondNum = rangResult[3];
									//数字范围第一个不能大于第二个
									if(parseInt(firstNum) > parseInt(secondNum)){
										inputIndex += ",";
										var cell = inputsIndex +1;
										inputIndex += input.inputVariable + "第" + cell + "列";
										inputRowIndex += ",";
										inputRowIndex += ruleIndex +1;
										decisionInputMsg.push("整数型范围起始值不能大于结束值，请重新编辑此列整数值。");
										inputFlag = true;
										ruleFlag = true;
									}
								}else {
									if(value.indexOf("<=") > -1 || value.indexOf(">=") >-1 || value.indexOf("<") >-1 || value.indexOf(">") >-1){
										value = value.replace("<=","");
										value = value.replace(">=","");
										value = value.replace("<","");
										value = value.replace(">","");
									}
									if(!reg.test(value.trim()) && !ruleFlag){
										inputIndex += ",";
										var cell = inputsIndex +1;
										inputIndex += input.inputVariable + "第" + cell + "列";
										inputRowIndex += ",";
										inputRowIndex += ruleIndex +1;
										decisionInputMsg.push("整数型数据值不正确，请重新编辑此列整数值。");
										inputFlag = true;
										ruleFlag = true;
									}else{
										if(value.trim() > 2147483647 || value.trim() < -2147483648){//int最大值和最小值
											inputIndex += ",";
											var cell = inputsIndex +1;
											inputIndex += input.inputVariable + "第" + cell + "列";
											inputRowIndex += ",";
											inputRowIndex += ruleIndex +1;
											decisionInputMsg.push("整数型数据值不能大于2147483647或者小于-2147483648，请重新编辑此列整数值。");
											inputFlag = true;
											ruleFlag = true;
										}
									}
								}
							});
						}else if(inputType == "long"){//校验长整数
							var rangReg = /^(\[|\]){1}(-?(?:[0-9]|\.[0-9])+){1,}\.\.(-?(?:[0-9]|\.[0-9])+){1,}(\[|\]){1}$/;
							var reg=/^-?\d+$/;
							if (value.substring(0, 4) == 'not(' && value.substring(value.length - 1, value.length) == ')') {
								var matches = value.match(/^\s*not\((.*)\)\s*$/);
								if (matches) {
									value = matches[1];
								}
							}
							var values = value.split(",");
							values.forEach(function (value) {
								if(rangReg.test(value.trim())){
									var rangResult = rangReg.exec(value);
									var firstNum = rangResult[2];
									var secondNum = rangResult[3];
									//数字范围第一个不能大于第二个
									if(parseInt(firstNum) > parseInt(secondNum)){
										inputIndex += ",";
										var cell = inputsIndex +1;
										inputIndex += input.inputVariable + "第" + cell + "列";
										inputRowIndex += ",";
										inputRowIndex += ruleIndex +1;
										decisionInputMsg.push("长整数型范围起始值不能大于结束值，请重新编辑此列长整数值。");
										inputFlag = true;
										ruleFlag = true;
									}
								}else {
									if(value.indexOf("<=") > -1 || value.indexOf(">=") >-1 || value.indexOf("<") >-1 || value.indexOf(">") >-1){
										value = value.replace("<=","");
										value = value.replace(">=","");
										value = value.replace("<","");
										value = value.replace(">","");
									}
									if(!reg.test(value.trim()) && !ruleFlag){
										inputIndex += ",";
										var cell = inputsIndex +1;
										inputIndex += input.inputVariable + "第" + cell + "列";
										inputRowIndex += ",";
										inputRowIndex += ruleIndex +1;
										decisionInputMsg.push("长整数型数据值不正确，请重新编辑此列长整数值。");
										inputFlag = true;
										ruleFlag = true;
									}else{
										if(value.trim() > Number.MAX_SAFE_INTEGER || value.trim() < Number.MIN_SAFE_INTEGER){//long最大值和最小值
											inputIndex += ",";
											var cell = inputsIndex +1;
											inputIndex += input.inputVariable + "第" + cell + "列";
											inputRowIndex += ",";
											inputRowIndex += ruleIndex +1;
											decisionInputMsg.push("长整数型数据值不能大于9007199254740991或者小于-9007199254740991，请重新编辑此列长整数值。");
											inputFlag = true;
											ruleFlag = true;
										}
									}
								}
							});
						}else if(inputType == "double"){//校验浮点型
							var rangReg = /^(\[|\]){1}(-?(?:[0-9]|\.[0-9])+){1,}\.\.(-?(?:[0-9]|\.[0-9])+){1,}(\[|\]){1}$/;
							var reg=/^-?\d+(\.\d+)?/;
							if (value.substring(0, 4) == 'not(' && value.substring(value.length - 1, value.length) == ')') {
								var matches = value.match(/^\s*not\((.*)\)\s*$/);
								if (matches) {
									value = matches[1];
								}
							}
							var values = value.split(",");
							values.forEach(function (value) {
								if(rangReg.test(value.trim())){
									var rangResult = rangReg.exec(value);
									var firstNum = rangResult[2];
									var secondNum = rangResult[3];
									//数字范围第一个不能大于第二个
									if(parseFloat(firstNum) > parseFloat(secondNum)){
										inputIndex += ",";
										var cell = inputsIndex +1;
										inputIndex += input.inputVariable + "第" + cell + "列";
										inputRowIndex += ",";
										inputRowIndex += ruleIndex +1;
										decisionInputMsg.push("浮点型范围起始值不能大于结束值，请重新编辑此列浮点值。");
										inputFlag = true;
										ruleFlag = true;
									}
								}else {
									if(value.indexOf("<=") > -1 || value.indexOf(">=") >-1 || value.indexOf("<") >-1 || value.indexOf(">") >-1){
										value = value.replace("<=","");
										value = value.replace(">=","");
										value = value.replace("<","");
										value = value.replace(">","");
									}
									if(!reg.test(value.trim()) && !ruleFlag){
										inputIndex += ",";
										var cell = inputsIndex +1;
										inputIndex += input.inputVariable + "第" + cell + "列";
										inputRowIndex += ",";
										inputRowIndex += ruleIndex +1;
										decisionInputMsg.push("浮点型数据值不正确，请重新编辑此列浮点值。");
										inputFlag = true;
										ruleFlag = true;
									}else {
										if(value.trim() > Number.MAX_VALUE || value.trim() < -Number.MAX_VALUE){//double最大值和最小值
											inputIndex += ",";
											var cell = inputsIndex +1;
											inputIndex += input.inputVariable + "第" + cell + "列";
											inputRowIndex += ",";
											inputRowIndex += ruleIndex +1;
											decisionInputMsg.push("浮点型数据值不能大于1.7976931348623157E308或者小于-4.9E-324，请重新编辑此列浮点值。");
											inputFlag = true;
											ruleFlag = true;
										}
									}
								}
							});
						}else if(inputType == "date"){//校验日期型
							var reg = /^date and time\((.+)\)$/;
							var rangReg = /[\[\]](?:[0-9.]+|(?:date and time\(.+\)))\.\.(?:[0-9.]+|(?:date and time\(.+\)))[\[\]]/;
							var ISO_DATE_REGEX = /^\d{4}(?:-\d\d){2}T(?:\d\d:){2}\d\d$/;
							if(rangReg.test(value.trim())){
								var rangResult = rangReg.exec(value);
								var firstDateRang = rangResult[0].substring(1,rangResult[0].indexOf("."));
								var secondDateRang = rangResult[0].substring(rangResult[0].indexOf(".")+2,rangResult[0].length-1);
								if(firstDateRang != "" && reg.test(firstDateRang)  && secondDateRang!= "" && reg.test(secondDateRang)){
									var firstDate = reg.exec(firstDateRang);
									var secondDate = reg.exec(secondDateRang);
									firstDate = firstDate[1].substring(1,firstDate[1].length-1);
									secondDate = secondDate[1].substring(1,secondDate[1].length-1);
									if(ISO_DATE_REGEX.test(firstDate) && ISO_DATE_REGEX.test(secondDate)){
										var isBefore = DMNDesigner.compareDate(firstDate,secondDate);
										if(isBefore){
											inputIndex += ",";
											var cell = inputsIndex +1;
											inputIndex += input.inputVariable + "第" + cell + "列";
											inputRowIndex += ",";
											inputRowIndex += ruleIndex +1;
											decisionInputMsg.push("日期型范围起始日期不能大于结束日期，请重新编辑此列日期值。");
											inputFlag = true;
											ruleFlag = true;
										}
									}else {
										inputIndex += ",";
										var cell = inputsIndex +1;
										inputIndex += input.inputVariable + "第" + cell + "列";
										inputRowIndex += ",";
										inputRowIndex += ruleIndex +1;
										decisionInputMsg.push("日期型范围数据值不正确，请重新编辑此列日期值。");
										inputFlag = true;
										ruleFlag = true;
									}
								}else {
									inputIndex += ",";
									var cell = inputsIndex +1;
									inputIndex += input.inputVariable + "第" + cell + "列";
									inputRowIndex += ",";
									inputRowIndex += ruleIndex +1;
									decisionInputMsg.push("日期型范围数据值不正确，请重新编辑此列日期值。");
									inputFlag = true;
									ruleFlag = true;
								}
							}else {
								if(value.indexOf("<") > -1 || value.indexOf(">") >-1){
									value = value.replace("<","");
									value = value.replace(">","");
								}
								if(!reg.test(value.trim()) && !ruleFlag){
									inputIndex += ",";
									var cell = inputsIndex +1;
									inputIndex += input.inputVariable + "第" + cell + "列";
									inputRowIndex += ",";
									inputRowIndex += ruleIndex +1;
									decisionInputMsg.push("日期型数据值不正确，日期格式必须为yyyy-MM-ddTHH:mm:ss");
									inputFlag = true;
									ruleFlag = true;
								}else {
									var regDate = reg.exec(value.trim());
									regDate = regDate[1].substring(1,regDate[1].length-1);
									if(typeof(regDate) != "undefined" && regDate != "" && ISO_DATE_REGEX.test(regDate)){
									}else {
										inputIndex += ",";
										var cell = inputsIndex +1;
										inputIndex += input.inputVariable + "第" + cell + "列";
										inputRowIndex += ",";
										inputRowIndex += ruleIndex +1;
										decisionInputMsg.push("日期型数据值不正确，日期格式必须为yyyy-MM-ddTHH:mm:ss");
										inputFlag = true;
										ruleFlag = true;
									}
								}
							}
						}
					}
				});
			}
		});

		$.each(logicOutputs,function (outputsIndex, output) {
			var outputFlag = false;
			var outputType = output.typeRef;
			if(typeof(outputType) != "undefined" && outputType != ""){
				$.each(logicRules,function (ruleIndex, rule){
					var ruleFlag = false;
					var value= rule.outputEntry[outputsIndex].text;
					if(typeof(value) != "undefined" && value != ""){
						if(outputType == "boolean"){//校验布尔型
							if(value == "true" || value == "false"){
							}else {
								if(!ruleFlag){
									outputIndex += ",";
									var cell = outputsIndex +1;
									outputIndex += output.name +"第" + cell + "列";
									outputRowIndex += ",";
									outputRowIndex += ruleIndex +1;
									decisionOutputMsg.push("布尔型数据值只能为true或false，请重新编辑此列布尔值。");
									outputFlag = true;
									ruleFlag = true;
								}
							}
						}else if(outputType == "integer"){//校验整数型
							var reg=/^-?\d+$/;
							if(!reg.test(value.trim()) && !ruleFlag){
								outputIndex += ",";
								var cell = outputsIndex +1;
								outputIndex += output.name +"第" + cell + "列";
								outputRowIndex += ",";
								outputRowIndex += ruleIndex +1;
								decisionOutputMsg.push("整数型数据值不正确，请重新编辑此列整数值。");
								outputFlag = true;
								ruleFlag = true;
							}else{
								if(value.trim() > 2147483647 || value.trim() < -2147483648){//int最大值和最小值
									outputIndex += ",";
									var cell = outputsIndex +1;
									outputIndex += output.name +"第" + cell + "列";
									outputRowIndex += ",";
									outputRowIndex += ruleIndex +1;
									decisionOutputMsg.push("整数型数据值不能大于2147483647或者小于-2147483648，请重新编辑此列整数值。");
									outputFlag = true;
									ruleFlag = true;
								}
							}
						}else if(outputType == "long"){//校验长整数
							var reg=/^-?\d+$/;
							if(!reg.test(value.trim()) && !ruleFlag){
								outputIndex += ",";
								var cell = outputsIndex +1;
								outputIndex += output.name +"第" + cell + "列";
								outputRowIndex += ",";
								outputRowIndex += ruleIndex +1;
								decisionOutputMsg.push("长整数型数据值不正确，请重新编辑此列长整数值。");
								outputFlag = true;
								ruleFlag = true;
							}else{
								if(value.trim() > Number.MAX_SAFE_INTEGER || value.trim() < Number.MIN_SAFE_INTEGER){//long最大值和最小值
									outputIndex += ",";
									var cell = outputsIndex +1;
									outputIndex += output.name +"第" + cell + "列";
									outputRowIndex += ",";
									outputRowIndex += ruleIndex +1;
									decisionOutputMsg.push("长整数型数据值不能大于9007199254740991或者小于-9007199254740991，请重新编辑此列长整数值。");
									outputFlag = true;
									ruleFlag = true;
								}
							}
						}else if(outputType == "double"){//校验浮点型
							var reg=/^-?\d+(\.\d+)?/;
							if(!reg.test(value.trim()) && !ruleFlag){
								outputIndex += ",";
								var cell = outputsIndex +1;
								outputIndex += output.name +"第" + cell + "列";
								outputRowIndex += ",";
								outputRowIndex += ruleIndex +1;
								decisionOutputMsg.push("浮点型数据值不正确，请重新编辑此列浮点数值。");
								outputFlag = true;
								ruleFlag = true;
							}else {
								if(value.trim() > Number.MAX_VALUE || value.trim() < -Number.MAX_VALUE){//double最大值和最小值
									outputIndex += ",";
									var cell = outputsIndex +1;
									outputIndex += output.name +"第" + cell + "列";
									outputRowIndex += ",";
									outputRowIndex += ruleIndex +1;
									decisionOutputMsg.push("浮点型数据值不能大于1.7976931348623157E308或者小于4.9E-324，请重新编辑此列浮点值。");
									outputFlag = true;
									ruleFlag = true;
								}
							}
						}else if(outputType == "date"){//校验日期型
							var reg = /^date and time\((.+)\)$/;
							var ISO_DATE_REGEX = /^\d{4}(?:-\d\d){2}T(?:\d\d:){2}\d\d$/;
							if(!reg.test(value.trim()) && !ruleFlag){
								outputIndex += ",";
								var cell = outputsIndex +1;
								outputIndex += output.name +"第" + cell + "列";
								outputRowIndex += ",";
								outputRowIndex += ruleIndex +1;
								decisionOutputMsg.push("日期型数据值不正确，日期格式必须为yyyy-MM-ddTHH:mm:ss");
								outputFlag = true;
								ruleFlag = true;
							}else {
								var regDate = reg.exec(value.trim());
								regDate = regDate[1].substring(1,regDate[1].length-1);
								if(typeof(regDate) != "undefined" && regDate != "" && ISO_DATE_REGEX.test(regDate)){
								}else {
									outputIndex += ",";
									var cell = outputsIndex +1;
									outputIndex += output.name +"第" + cell + "列";
									outputRowIndex += ",";
									outputRowIndex += ruleIndex +1;
									decisionOutputMsg.push("日期型数据值不正确，日期格式必须为yyyy-MM-ddTHH:mm:ss");
									outputFlag = true;
									ruleFlag = true;
								}
							}
						}
					}
				});
			}

		});

		if(inputIndex != ""){
			var inputArray = inputIndex.substring(1, inputIndex.length).split(",");
			var inputRowArray = inputRowIndex.substring(1, inputRowIndex.length).split(",");
			for(var i=0; i<inputArray.length;i++){
				msg += "输入列" + inputArray[i] + inputRowArray[i] + "行，" + decisionInputMsg[i];
			}
		}
		if(outputIndex != ""){
			var outputArray = outputIndex.substring(1, outputIndex.length).split(",");
			var outputRowArray = outputRowIndex.substring(1, outputRowIndex.length).split(",");
			for(var i=0; i<outputArray.length;i++){
				msg += "输出列" + outputArray[i] + outputRowArray[i] + "行，" + decisionOutputMsg[i];
			}
		}
		if(inputIndex !="" || outputIndex !=""){
			DMNDesigner.consoleAddMsg(msg,"warning");
			return false;
		}else {
			return true;
		}
	}
	,
	getDmnRunTestParams:function(){
		var params = {};
		dmnModeler.saveXML({ format: true }, function(err, xml) {
			params.dmnXml = xml;
		});
		var activeView = dmnModeler.getActiveView();
		params.activeViewId = activeView.id;
		return JSON.stringify(params);
	},
	decisionTableSearch:function(content){
		if (content != "") {
			var isSearched = false;
			var currentView = dmnModeler.getActiveViewer()._container;
			var trList = $(currentView).find("table >tbody").children("tr");
			if (searchTr > 0) {
				var tdArr = trList.eq(searchTr - 1).find("td");
				for (var y = searchTd; y < tdArr.length; y++) {
					var td = tdArr.eq(y).find("div.content-editable");
					if (typeof (td) != "undefined") {
						var tdText = td.text();
						if (typeof (tdText) != 'undefined' && tdText.indexOf(content) >= 0) {
							searchTd = y + 1;
                            try {
                                $(td).click();
                            } catch (e) {
                            }
							isSearched = true;
							break;
						}
					}
				}
			}
			if (!isSearched) {
				var isBreak = false;
				for (var i = searchTr; i < trList.length; i++) {
					var tdArr = trList.eq(i).find("td");
					for (var y = 0; y < tdArr.length; y++) {
						var td = tdArr.eq(y).find("div.content-editable");
						if (typeof (td) != "undefined") {
							var tdText = td.text();
							if (typeof (tdText) != 'undefined' && tdText.indexOf(content) >= 0) {
								searchTr = i + 1;
								searchTd = y + 1;
                                try {
                                    $(td).click();
                                } catch (e) {
                                }
								isBreak = true;
								break;
							}
						}
					}
					if (isBreak) {
						break;
					}
				}
				//全部查找完，从头查找
				if (!isBreak) {
					searchTr = 0;
					searchTd = 1;
				}
			}
		}
	},
	decisionTableReplaceContent:function(content){
		var currentView = dmnModeler.getActiveViewer()._container;
		var trList = $(currentView).find("table >tbody").children("tr");
		if (searchTr > 0 && searchTd > 0) {
			var currentElement = dmnModeler._activeView.element;
			if (typeof (currentElement) != "undefined" && dmnModeler._activeView.type == 'decisionTable') {
				var rule = currentElement.decisionLogic.rule[searchTr - 1];
				var ruleLength = rule.inputEntry.length;
				if (ruleLength > searchTd - 2) {
					var inputEntry = rule.inputEntry[searchTd - 2];
					if(content == ""){
						inputEntry.text = "";
					}else {
						inputEntry.text = '"'+ content + '"';
					}
				} else {
					var outputIndex = searchTd - ruleLength - 2;
					if(outputIndex > rule.outputEntry.length - 1){ //最后一列注释列
						rule.description = content;
					}else {
						var outputEntry = rule.outputEntry[outputIndex];
						if(content == ""){
							outputEntry.text = "";
						}else {
							outputEntry.text = '"'+ content + '"';
						}
					}
				}
			}
			var tdArr = trList.eq(searchTr - 1).find("td");
			var td = tdArr.eq(searchTd - 1).find("div.content-editable");
			if (typeof (td) != "undefined") {
				$(td).text(content);
			}
		}
	},
	decisionTableAllReplace:function(searchContent,replaceContent){
		var currentView = dmnModeler.getActiveViewer()._container;
		var trList = $(currentView).find("table >tbody").children("tr");
		for (var i = 0; i < trList.length; i++) {
			var tdArr = trList.eq(i).find("td");
			for (var y = 1; y < tdArr.length; y++) {
				var td = tdArr.eq(y).find("div.content-editable");
				if (typeof (td) != "undefined") {
					var tdText = td.text();
					if (typeof (tdText) != 'undefined' && tdText.indexOf(searchContent) >= 0) {
						var currentElement = dmnModeler._activeView.element;
						if (typeof (currentElement) != "undefined" && dmnModeler._activeView.type == 'decisionTable') {
							var rule = currentElement.decisionLogic.rule[i];
							var ruleLength = rule.inputEntry.length;
							if (ruleLength > y - 1) {
								var inputEntry = rule.inputEntry[y - 1];
								if(replaceContent == ""){
									inputEntry.text = "";
								}else {
									inputEntry.text = '"'+ replaceContent + '"';
								}
							} else {
								var outputIndex = y - ruleLength - 1;
								if(outputIndex > rule.outputEntry.length - 1){ //最后一列注释列
									rule.description = replaceContent;
								}else {
									var outputEntry = rule.outputEntry[outputIndex];
									if(replaceContent == ""){
										outputEntry.text = "";
									}else {
										outputEntry.text = '"'+ replaceContent + '"';
									}
								}
							}
						}
						$(td).text(replaceContent);
					}
				}
			}
		}
	},
	compareDate: function (firstDate, secondDate) {
		var date = new Date(firstDate);
		var date1 = new Date(secondDate);
		if (date.getTime() - date1.getTime() <= 0) {
			return false;
		} else {
			return true;
		}
	},
	showPromptConsole:function () {
		$(".dmn-console-body").css("overflow-y","auto");
		$("#dmnPromptConsole").show();
		setTimeout(function () {
			$("#dmnPromptConsole").removeClass("promptConsoleClosed");
			var consoleBody = document.getElementsByClassName("dmn-console-body")[0];
			consoleBody.scrollTop = consoleBody.scrollHeight;
		},50)
	},
	closePromptConsole:function(){
		$("#dmnPromptConsole").addClass("promptConsoleClosed");
	},
	clearPromptConsole:function(){
		dmnConsoleInstance.data.dmnConsoleData.length = 0;
	},
	consoleAddMsg:function (info,level) {
		var promptMsg = {info:info,level:level};
		dmnConsoleInstance.data.dmnConsoleData.push(promptMsg);
		DMNDesigner.showPromptConsole();
	},
	getIsDesignerSave: function () {
		if(isReadOnlyAppAuth){
			return true;
		}else {
			return isSave;
		}
	},
	changeIsSave:function(){
		isSave = false;
	},
	refreshDmnLog:function () {
		dmnLogInstance.data.dmnLogData = "show";
	},
	changeDmnLogState:function () {
		dmnLogInstance.data.dmnLogData = "hidden";
	},
	isReadOnlyAppAuth:function () {
		return isReadOnlyAppAuth;
	},
	isShowTabsNextBut:function (){
		var tabsWidth = $(".designer_bottom_tabs").width();
		var tabContainerWidth = $("#designer_bottom_tab").find("div").length * 74;
		if (parseFloat(tabsWidth) <= parseFloat(tabContainerWidth)) {
			$(".designer-tabs-items-next").removeClass("hide");
		}else {
			$(".designer-tabs-items-next").addClass("hide");
		}
	},
	updateBusinessRuleTaskWarningMsg:function (dmnDefId,appId) {
		//如果是发布版，是否需要提示更新业务规则任务信息
		awsui.ajax.request({
			url: "./jd",
			method: "POST",
			data: {
				cmd: 'CONSOLE_M_DMN_SHOW_BRT_MSG',
				sid: $("#sid").val(),
				dmnDefId: dmnDefId,
				appId:appId
			},
			ok: function (r) {
				if(typeof(r.data) != "undefined" && r.data.length > 0) {
					$.each(r.data, function (index, item) {
						var info = "停用版决策模型["+item.dmnDefName+"]ID:"+item.dmnDefId+"仍被流程模型["+item.processName+"]ID:"+item.processId+"关联，请及时修改该流程模型的业务规则任务"
						var promptMsg = {info:info,level:'warning'};
						dmnConsoleInstance.data.dmnConsoleData.push(promptMsg);
					})
					DMNDesigner.showPromptConsole();
				}
			},
			err: function (r) {
				//alert("server exception!");
			}
		})
	},
	modifyDecisionTableCellType(oldValue, newValue,callback){
		var options = {
			title : "提示",
			content:"类型由"+oldValue+"切换为"+newValue+"此列数据会被清空，是否确认切换类型？",
			onConfirm: function(){
				callback(true);
			},
			onCancel : function(){
				callback(false);
			}
		};
		$.confirm(options);
	}
}