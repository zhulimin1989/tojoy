$(document).ready(function () {
	try {
		$("#ruleFormat").select2();
		//决策文件
		$("#dmnRuleFileList").select2();
		initRuleList(true);
		//决策规则集
		$("#dmnDecisionList").select2();
		$("#ruleFormat").on("select2:select", function (e) {
			initRuleList(false);
		});
		$("#propertiesMaker").hide();
	} catch (e) {
		$("#propertiesMaker").hide();
		throw e;
	}
	$("#dmnRuleFileList").on("select2:select", function (e) {
		var dmnDefId = $("#dmnRuleFileList").val();
		if(typeof(dmnDefId) !="undefined" && dmnDefId != ""){
			initDmnDecisionList(dmnDefId,false);
		}
	});

	$("#dmnDecisionList").on("select2:select", function (e) {
		var decisionId = $("#dmnDecisionList").val();
		var decisionName = $("#select2-dmnDecisionList-container").text();
		if(typeof(decisionId) !="undefined" && decisionId != ""){
			var dmnDefId = $("#dmnRuleFileList").val();
			initDecisionInputsOutpusList(dmnDefId ,decisionId);
		}
		if(typeof(decisionName) !="undefined" && decisionName != ""){
			$("#dmnDecisionName").val(decisionName);
		}
	});
})

//isInit=true 根据保存的数据初始化
//isInit=false 根据选择的数据初始化
function initRuleList(isInit) {
	var currentRule = $("#ruleFormat").val();
	if(typeof(currentRule) !="undefined" && currentRule == "DMN"){
		initDmnRuleFileList(isInit);
		$("#droolsRulesList").hide();
		$("#dmnRulesList").show();
	}
}

function initDmnRuleFileList(isInit) {
	var currentRuleId = "";
	if(isInit){
		if(dmnConfigInfo != "" && dmnConfigInfo != '{}'){
			var info = awsui.decode(dmnConfigInfo);
			currentRuleId = info.dmnDefId;
		}
	}
	awsui.ajax.request({
		url: "./jd",
		data: {
			sid: $("#sid").val(),
			cmd: 'CONSOLE_M_DMN_ALL_DEFINE_DATA_JSON',
			appId: $("#appId").val(),
			currentRuleId: currentRuleId
		},
		ok: function (r) {
			if (r.result == "error") {
				$.simpleAlert(r.msg, r.result, 2000);
			} else if (r.result == 'ok') {
				var options = r.data;
				var optgrop = {
					width: '100%',
					data: options,
					templateResult: formatState,
					placeholder: 请选择或输入一个决策文件
				};
				$("#dmnRuleFileList").empty();
				$("#dmnRuleFileList").select2(optgrop);
				var ruleFile = $("#dmnRuleFileList").val();
				if(isInit){
					if(dmnConfigInfo != "" && dmnConfigInfo != '{}'){
						var info = awsui.decode(dmnConfigInfo);
						ruleFile = info.dmnDefId;
					}
				}
				if(ruleFile != ""){
					$("#dmnRuleFileList").val(ruleFile).trigger("change");
					initDmnDecisionList(ruleFile, isInit);
				}else {
					$("#dmnDecisionList").empty();
					$("#inputsVariableList").empty();
					$("#outputsVariableList").empty();
				}
			}
		}
	});
}

function formatState (state) { // select2的前缀实现方法
	if (!state.id) { return state.text; }
	var color = state.iconFontColor
	var code = typeof(state.iconFontCode)=="undefined"?"":state.iconFontCode;
	var $state = $("<span><i class='awsui-iconfont' style='font-size:12px;color:"+color+"'>" + code + "</i> " + state.text + "</span>");
	return $state;
}

function initDmnDecisionList(dmnDefId,isInit) {
	awsui.ajax.request({
		url: "./jd",
		data: {
			sid: $("#sid").val(),
			cmd: 'CONSOLE_M_DMN_LOG_DECISION_LIST',
			dmnDefId: dmnDefId
		},
		ok: function (r) {
			if (r.result == "error") {
				$.simpleAlert(r.msg, r.result, 2000);
			} else if (r.result == 'ok') {
				var options = r.data.decisionList;
				var optgrop = {
					width: '100%',
					data: options,
					placeholder: 请选择或输入一个规则集
				};
				$("#dmnDecisionList").empty();
				$("#dmnDecisionList").select2(optgrop);
				if(r.data.decisionList.length > 0){
					var dmnDecision = r.data.decisionList[0].id;
					var dmnDefId = $("#dmnRuleFileList").val();
					$("#dmnDecisionName").val(r.data.decisionList[0].text);
					if(isInit && dmnConfigInfo != "" && dmnConfigInfo != '{}'){
						var info = awsui.decode(dmnConfigInfo);
						$("#dmnDecisionList").val(info.dmnDecisionId).trigger("change");
						//根据保存的数据初始化
						initInputsOutpusListByConfig();
					}else {
						initDecisionInputsOutpusList(dmnDefId ,dmnDecision);
					}
				}else {
					$("#inputsVariableList").empty();
					$("#outputsVariableList").empty();
				}
				$("#dmnVersionId").val(r.data.versionId);
			}
		}
	});
}

function initDecisionInputsOutpusList(dmnDefId,decisionId) {
	awsui.ajax.request({
		url: "./jd",
		data: {
			sid: $("#sid").val(),
			cmd: 'CONSOLE_M_DMN_INPUT_OUTPUT_VARIABLE_RULE',
			dmnDefId:dmnDefId,
			selectViewId:decisionId
		},
		ok: function (r) {
			if (r.result == "error") {
				$.simpleAlert(r.msg, r.result, 2000);
			} else if (r.result == 'ok') {
				$("#inputsVariableList").html("<div class='addInputVariableGroup' onclick='addInputVariableGroup()'><i class=\"addBtnIconFont awsui-iconfont\">&#58915;</i>添加输入映射组</div>");
				if(typeof(r.data.inputs) !="undefined" && r.data.inputs.length > 0){
					var content = "";
					//遍历输入变量
					$.each(r.data.inputs,function (index,input) {
						var inputVal = input.variableName;
						var inputDisabled = 'disabled="disabled"';
						if(typeof(input.decisionType) !='undefined' && input.decisionType == 'decisionExpression'){
							inputVal = "";
							inputDisabled = "";
						}
						content += "<div class='inputVariableGroup'>\n" +
							"<div style='width: 100%;height: 17px'><div class='delInputVariableGroup'></div></div>"+
							"                                                <div style=\"width: 45%;float: left;margin-left: 10px;\">\n" +
							"                                                    <div>决策输入变量</div>\n" +
							"                                                    <input type=\"text\" class=\"awsui-input awsui-input-input\" " + inputDisabled+"  name=\"decisionInput\" autocomplete='off' value="+inputVal+">\n" +
							"                                                </div>\n" +
							"                                                <div style=\"width: 48%;display: inline-block;margin-left: 14px;margin-bottom: 13px;\">\n" +
							"                                                    <div>输入映射变量</div>\n" +
							"                                                    <div class='inputVariables'><input id="+input.id+" type=\"text\" class=\"awsui-input awsui-input-input\"  name=\"inputVariable\" autocomplete='off'><div class='delInputVarOpt'><div class='delInputBut' style='display: none' onclick='delInputVariable(this)'><i class='awsui-iconfont'>&#xe626;</i></div></div></div>\n" +
							"                                                </div>\n" +
							"                                            </div>";
					});
					$("#inputsVariableList").append(content);
					$.each(r.data.inputs,function (index,input) {
						initInputVariableAtFormula(input.id,"");
					});
					inputVariableGroupHover();
					inputVariablesHover();
				}

				if(typeof(r.data.outputs) !="undefined" && r.data.outputs.length > 0){
					var content = "";
					//遍历输出变量
					$.each(r.data.outputs,function (index,output) {
						content += "<div class='outputVariableGroup'>\n" +
							"                                                <div style=\"width: 45%;float: left;margin-left: 10px;\">\n" +
							"                                                    <div>决策输出变量</div>\n" +
							"                                                    <input type=\"text\" class=\"awsui-input awsui-input-input\" disabled=\"disabled\"  name=\"decisionOutput\" value="+output.variableName+">\n" +
							"                                                </div>\n" +
							"                                                <div style=\"width: 48%;display: inline-block;margin-left: 14px;margin-bottom: 14px;\">\n" +
							"                                                    <div>输出映射变量<div style='display: inline-block;margin-left: 5px;' onclick='addOutputVariable(this)'><i class=\"addBtnIconFont awsui-iconfont\">&#58915;</i></div></div>\n" +
							"                                                    <div class='outputVariables'><input id="+output.id+" type=\"text\"  name=\"outputVariable\" autocomplete='off'><div class='delOutputVarOpt'><div class='delOutputBut' style='display: none' onclick='delOutputVariable(this)'><i class='awsui-iconfont'>&#xe626;</i></div></div></div>\n" +
							"                                                </div>\n" +
							"                                            </div>";
					});
					content += "</div>";
					$("#outputsVariableList").html("<div class='refreshDecisionGroup'><div onclick='refreshCurrentDecision()'><i class=\"awsui-iconfont\">&#xe8bc;</i></div></div>");
					$("#outputsVariableList").append(content);
					$.each(r.data.outputs,function (index,output) {
						initOutputVariableProcessVar(output.id,"");
					});
					outputVariablesHover();
				}
			}
		}
	});
}

function initInputsOutpusListByConfig() {
	if (dmnConfigInfo != "" && dmnConfigInfo != '{}') {
		var info = awsui.decode(dmnConfigInfo);
		$("#dmnVersionId").val(info.dmnVersionId);
		$("#dmnDecisionName").val(info.dmnDecisionName);
		$("#inputsVariableList").html("<div class='addInputVariableGroup' onclick='addInputVariableGroup()'><i class=\"addBtnIconFont awsui-iconfont\">&#58915;</i>添加输入映射组</div>");
		var inputVariables = [];
		var outputVariables = [];
		if (typeof (info.dmnInputMapping) != "undefined" && info.dmnInputMapping.length > 0) {
			var content = "";
			//遍历输入变量
			$.each(info.dmnInputMapping, function (index, input) {
				content += "<div class='inputVariableGroup'>\n";
				if (typeof (input.decisionInput.disabled) != 'undefined' && input.decisionInput.disabled) {
					content += "<div style='width: 100%;height: 17px'><div class='delInputVariableGroup'></div></div>";
				} else {
					content += "<div style='width: 100%;height: 17px'><div class='delInputVariableGroup' onclick='delInputVariableGroup(this)'><i class='awsui-iconfont'>&#xe626;</i></div></div>";
				}
				content += "<div style=\"width: 45%;float: left;margin-left: 10px;\">\n" +
					"<div>决策输入变量</div>\n";
				if (typeof (input.decisionInput.disabled) != 'undefined' && input.decisionInput.disabled) {
					content += "<input type=\"text\" class=\"awsui-input awsui-input-input\" disabled=\"disabled\"  name=\"decisionInput\" autocomplete='off' value=" + input.decisionInput.value + ">\n";
				} else {
					content += "<input type=\"text\" class=\"awsui-input awsui-input-input\"  name=\"decisionInput\" autocomplete='off' value=" + input.decisionInput.value + ">\n";
				}
				content += "</div>\n" +
					"<div style=\"width: 48%;display: inline-block;margin-left: 14px;margin-bottom: 13px;\">\n" +
					"<div>输入映射变量</div>\n";
				$.each(input.inputVariable, function (varIndex, variable) {
					var inputId = Math.random().toString(36).substr(2);
					var inputVariable = {};
					inputVariable.id = inputId;
					inputVariable.value = variable.variable;
					inputVariables.push(inputVariable);
					content += "<div class='inputVariables'><input id=" + inputId + " type=\"text\" class=\"awsui-input awsui-input-input\" autocomplete='off'  name=\"inputVariable\"><div class='delInputVarOpt'><div class='delInputBut' style='display: none' onclick='delInputVariable(this)'><i class='awsui-iconfont'>&#xe626;</i></div></div></div>\n";
				});
				content += "</div></div>";
			});
			$("#inputsVariableList").append(content);
			$.each(inputVariables, function (index, inputVariable) {
				initInputVariableAtFormula(inputVariable.id, inputVariable.value);
			});
			inputVariableGroupHover();
			inputVariablesHover();
		}

		if (typeof (info.dmnOutputMapping) != "undefined" && info.dmnOutputMapping.length > 0) {
			var content = "";
			//遍历输出变量
			$.each(info.dmnOutputMapping, function (index, output) {
				content += "<div class='outputVariableGroup'>\n" +
					"<div style=\"width: 45%;float: left;margin-left: 10px;\">\n" +
					"<div>决策输出变量</div>\n" +
					"<input type=\"text\" class=\"awsui-input awsui-input-input\" disabled=\"disabled\"  name=\"decisionOutput\" autocomplete='off' value=" + output.decisionOutput.value + ">\n" +
					"</div>\n" +
					"<div style=\"width: 48%;display: inline-block;margin-left: 14px;margin-bottom: 14px;\">\n" +
					"<div>输出映射变量<div style='display: inline-block;margin-left: 5px;' onclick='addOutputVariable(this)'><i class=\"addBtnIconFont awsui-iconfont\">&#58915;</i></div></div>\n";
				$.each(output.outputVariable, function (varIndex, variable) {
					var outputId = Math.random().toString(36).substr(2);
					var outputVariable = {};
					outputVariable.id = outputId;
					outputVariable.value = variable.variable;
					outputVariables.push(outputVariable);
					content += "<div class='outputVariables'><input id=" + outputId + " type=\"text\" autocomplete='off' class=\"awsui-input awsui-input-input\" name=\"outputVariable\"><div class='delOutputVarOpt'><div class='delOutputBut' style='display: none' onclick='delOutputVariable(this)'><i class='awsui-iconfont'>&#xe626;</i></div></div></div>\n";
				});
				content += "</div></div>";
			});
			content += "</div>";
			$("#outputsVariableList").html("<div class='refreshDecisionGroup'><div onclick='refreshCurrentDecision()'><i class=\"awsui-iconfont\">&#xe8bc;</i></div></div>");
			$("#outputsVariableList").append(content);
			$.each(outputVariables, function (index, outptVariable) {
				initOutputVariableProcessVar(outptVariable.id, outptVariable.value);
			});
			outputVariablesHover();
		}
	}
}

function expandDmnInputOutputMappingInfo(jsonStr) {
	if(jsonStr !=""){
		var jsonObj = eval('(' + jsonStr + ')');
		var config = {};
		var currentRule = $("#ruleFormat").val();
		if(typeof(currentRule) != "undefined" && currentRule == "DMN"){
			var dmnDefId = $("#dmnRuleFileList").val();
			var dmnVersionId = $("#dmnVersionId").val();
			var decisionId = $("#dmnDecisionList").val();
			var decisionName = $("#dmnDecisionName").val();
			if(dmnDefId != "" && decisionId != "" && dmnVersionId !=""){
				config.dmnDefId = dmnDefId;
				config.dmnDecisionId = decisionId;
				config.dmnVersionId = dmnVersionId;
				config.dmnDecisionName = decisionName;
				var inputsVariableGroup= $("#inputsVariableList").children(".inputVariableGroup");
				var inputMapping = [];
				//校验
				var checkResult = checkVariables();
				if(!checkResult){
					return false;
				}
				$.each(inputsVariableGroup, function() {
					var mapping = {};
					var inputVariable = [];
					var decisionInput = {};
					var inputValue = $(this).find("input[name='decisionInput']").val();
					var inputDisabled = $(this).find("input[name='decisionInput']").is(":disabled");
					var inputVariables = $(this).find("input[name='inputVariable']");
					decisionInput.value = inputValue;
					decisionInput.disabled = inputDisabled;
					$.each(inputVariables, function(){
						var variable = {};
						variable.variable = $(this).val();
						inputVariable.push(variable);
					});
					mapping.inputVariable = inputVariable;
					mapping.decisionInput = decisionInput;
					inputMapping.push(mapping);
				});
				config.dmnInputMapping = inputMapping;

				var outputsVariableGroup = $("#outputsVariableList").children(".outputVariableGroup");
				var outputMapping = [];
				$.each(outputsVariableGroup, function() {
					var mapping = {};
					var outputVariable = [];
					var decisionOutput = {};
					var outputValue = $(this).find("input[name='decisionOutput']").val();
					var outputDisabled = $(this).find("input[name='decisionOutput']").is(":disabled");
					var outputVariables = $(this).find("input[name='outputVariable']");
					decisionOutput.value = outputValue;
					decisionOutput.disabled = outputDisabled;
					$.each(outputVariables, function(){
						var variable = {};
						variable.variable = $(this).val();
						outputVariable.push(variable);
					});
					mapping.outputVariable = outputVariable;
					mapping.decisionOutput = decisionOutput;
					outputMapping.push(mapping);
				})
				config.dmnOutputMapping = outputMapping;
				jsonObj.config = JSON.stringify(config);
			}
		}
		return JSON.stringify(jsonObj);
	}
}

//初始化at公式
function initInputVariableAtFormula(id,value) {
	var contextData = {};
	contextData.data = [];
	contextData.appId = parent.$("#appId").val();
	contextData.processDefId = parent.$("#processDefId").val();
	var option = {
		sid: $("#sid").val(),
		inDialog: true,
		defaultValue: value,
		contextData: contextData,
		targetWindow: parent,
		id: id,
		width:'90%'
	}
	$("#"+id).awsFormula(option);
	$("#inputsVariableList").find(".CodeMirror.cm-s-aws-formula.CodeMirror-wrap").css("display","inline-block");
}

//初始化输出变量为流程变量select2
function initOutputVariableProcessVar(id,value) {
	try {
		var processVars = parent.Model.define.processProperties.processVars || parent.definition.processProperties.processVars;
		var options = [];
		if(typeof(processVars) !='undefined'){
			for (var i = 0, size_i = processVars.length; i < size_i; i++) {
				var processVar = processVars[i];
				var option = {id:processVar.variableName,text:processVar.variableName};
				options.push(option);
			}
		}
		var opt = {
			width: '90%',
			data: options,
			tags: true,
			placeholder:请选择流程变量
		};
		$("#"+id).select2(opt);
		if(typeof(value) !="undefined" && value != ""){
			$("#"+id).val(value).trigger("change");
		}
	} catch (e) {
	}
}

function addInputVariable(item) {
	var inputId = Math.random().toString(36).substr(2);
	var html = "<div class='inputVariables'><input id="+inputId+" type=\"text\" class=\"awsui-input awsui-input-input\" autocomplete='off'  name=\"inputVariable\"><div class='delInputVarOpt'><div class='delInputBut' style='display: none' onclick='delInputVariable(this)'><i class='awsui-iconfont'>&#xe626;</i></div></div></div>";
	$(item).parent().parent().append(html);
	initInputVariableAtFormula(inputId,"");
	inputVariablesHover();
}

function addOutputVariable(item) {
	var outputId = Math.random().toString(36).substr(2);
	var html = "<div class='outputVariables'><input id="+outputId+" type=\"text\" class=\"awsui-input awsui-input-input\" autocomplete='off'  name=\"outputVariable\"><div class='delOutputVarOpt'><div style='display: none' class='delOutputBut' onclick='delOutputVariable(this)'><i class='awsui-iconfont'>&#xe626;</i></div></div></div>";
	$(item).parent().parent().append(html);
	initOutputVariableProcessVar(outputId,"");
	outputVariablesHover();
}

function addInputVariableGroup() {
	var inputId = Math.random().toString(36).substr(2);
	var content = "<div class='inputVariableGroup' style=\"width: 100%;border: 1px solid #e9e9e9;\" >\n" +
		"<div style='width: 100%;height: 17px'><div class='delInputVariableGroup' onclick='delInputVariableGroup(this)'><i class='awsui-iconfont'>&#xe626;</i></div></div>"+
		"                                                <div style=\"width: 45%;float: left;margin-left: 10px;\">\n" +
		"                                                    <div>决策输入变量</div>\n" +
		"                                                    <input type=\"text\" placeholder=\"决策输入变量\" class=\"awsui-input awsui-input-input\" autocomplete='off'  name=\"decisionInput\">\n" +
		"                                                </div>\n" +
		"                                                <div style=\"width: 48%;display: inline-block;margin-left: 14px;margin-bottom: 13px;\">\n" +
		"                                                    <div>输入映射变量</div>\n" +
		"                                                    <div class='inputVariables'><input id="+inputId+" type=\"text\" class=\"awsui-input awsui-input-input\" autocomplete='off'  name=\"inputVariable\"><div class='delInputVarOpt'><div class='delInputBut' style='display: none' onclick='delInputVariable(this)'><i class='awsui-iconfont'>&#xe626;</i></div></div></div>\n" +
		"                                                </div>\n" +
		"                                            </div>";
	$("#inputsVariableList").append(content);
	initInputVariableAtFormula(inputId,"");
	inputVariableGroupHover();
	inputVariablesHover();
}

function delInputVariable(item) {
	$(item).parent().parent().remove();
}
function delOutputVariable(item) {
	$(item).parent().parent().remove();
}

function delInputVariableGroup(item) {
	$(item).parent().parent().remove();
}

function inputVariableGroupHover() {
	$(".inputVariableGroup").hover(function(){
		$(this).find(".delInputVariableGroup").show();
	},function () {
		$(this).find(".delInputVariableGroup").hide();
	});
}
function inputVariablesHover() {
	$(".inputVariables").hover(function(){
		if($(this).parent().find('div[class="inputVariables"]').length > 1){
			$(this).find(".delInputBut").show();
		}else {
			$(this).find(".delInputBut").hide();
		}
	},function () {
		$(this).find(".delInputBut").hide();
	});
}

function outputVariablesHover() {
	$(".outputVariables").hover(function(){
		if($(this).parent().find('div[class="outputVariables"]').length > 1){
			$(this).find(".delOutputBut").show();
		}else {
			$(this).find(".delOutputBut").hide();
		}
	},function () {
		$(this).find(".delOutputBut").hide();
	});
}

function checkVariables() {
	var msg = "";
	var inputValidFlag = true;
	var inputValueArray = [];
	var inputsVariableGroup= $("#inputsVariableList").children(".inputVariableGroup");
	var outputVariableGroup= $("#outputsVariableList").children(".outputVariableGroup");
	//校验输入变量名称不能空
	$.each(inputsVariableGroup, function() {
		var inputValue = $(this).find("input[name='decisionInput']").val();
		if(inputValue == ""){
			inputValidFlag = false;
			msg = "[决策输入变量]不能为空";
		}
	});

	//校验输入变量名称不能为数字
	if(inputValidFlag){
		var valid = new RegExp(/^\d/);
		$.each(inputsVariableGroup, function() {
			var inputValue = $(this).find("input[name='decisionInput']").val();
			if(valid.test(inputValue)){
				inputValidFlag = false;
				msg = "[决策输入变量]不能以数字开头";
			}
		});
	}
	/*//校验输入变量名称不能为中文
	if(inputValidFlag){
		var valid = /[\u4E00-\u9FA5\uF900-\uFA2D]/;
		$.each(inputsVariableGroup, function() {
			var inputValue = $(this).find("input[name='decisionInput']").val();
			if(valid.test(inputValue)){
				inputValidFlag = false;
				msg = "[决策输入变量]不能使用中文或者双字节字符";
			}
		});
	}*/

	//校验输入变量名称字符长度
	if(inputValidFlag){
		$.each(inputsVariableGroup, function() {
			var inputValue = $(this).find("input[name='decisionInput']").val();
			if(inputValue.length > 120){
				inputValidFlag = false;
				msg = "[决策输入变量]长度不允许超过120个字符";
			}
		});
	}

	//校验输入变量名称特殊字符
	if(inputValidFlag){
		$.each(inputsVariableGroup, function() {
			var inputValue = $(this).find("input[name='decisionInput']").val();
			if(checkSymbols(inputValue) || inputValue.indexOf('(') > -1 || inputValue.indexOf(')') > -1 || inputValue.indexOf('[') > -1 || inputValue.indexOf(']') > -1 || inputValue.indexOf(' ') > -1 ){
				inputValidFlag = false;
				msg = "[决策输入变量]不允许包含空格()[]|'\"。、，+*/%^=\\!&:;~`#<>$等字符";
			}
		});
	}

	//校验输入变量名称不能重复
	if(inputValidFlag){
		$.each(inputsVariableGroup, function() {
			var inputValue = $(this).find("input[name='decisionInput']").val();
			if($.inArray(inputValue,inputValueArray) == -1){
				inputValueArray.push(inputValue);
			}else {
				inputValidFlag = false;
				msg = "[决策输入变量]"+inputValue+"重复，输入变量名称不允许重复";
			}
		});
	}

	//校验输入映射变量不能为空
	if (inputValidFlag) {
		$.each(inputsVariableGroup, function () {
			var inputVariables = $(this).find("input[name='inputVariable']");
			$.each(inputVariables, function () {
				if ($(this).val() == "") {
					inputValidFlag = false;
					msg = "[决策映射变量]不能为空";
				}
			});
		});
	}
	
	//校验输出映射变量不能为空
	/*if (inputValidFlag) {
		$.each(outputVariableGroup, function () {
			var outputVariables = $(this).find("input[name='outputVariable']");
			$.each(outputVariables, function () {
				if ($(this).val() == "") {
					inputValidFlag = false;
					msg = "[输出映射变量]不能为空";
				}
			});
		});
	}*/
	//校验同一决策输出变量，输出映射变量不能允许重复
	if (inputValidFlag) {
		$.each(outputVariableGroup, function () {
			var outputVariables = $(this).find("input[name='outputVariable']");
			var outputVariableArray = [];
			$.each(outputVariables, function () {
				if($.inArray($(this).val(),outputVariableArray) == -1){
					outputVariableArray.push($(this).val());
				}else {
					inputValidFlag = false;
					msg = "[输出映射变量]"+$(this).val()+"重复，输出映射变量不允许重复";
				}
			});
		});
	}

	if(!inputValidFlag){
		$.simpleAlert(msg, "info", 2000,{
			callback:function(){
				$.simpleAlert("close");
			}
		});
		return false;
	}else {
		return true;
	}
}

function refreshCurrentDecision() {
	var dmnDefId = $("#dmnRuleFileList").val();
	var decisionId = $("#dmnDecisionList").val();
	awsui.ajax.request({
		url: "./jd",
		data: {
			sid: $("#sid").val(),
			cmd: 'CONSOLE_M_DMN_INPUT_OUTPUT_VARIABLE_RULE',
			dmnDefId:dmnDefId,
			selectViewId:decisionId
		},
		ok: function (r) {
			if (r.result == "error") {
				$.simpleAlert(r.msg, r.result, 2000);
			} else if (r.result == 'ok') {
				var dataInputs = [];
				if(typeof(r.data.inputs) !="undefined" && r.data.inputs.length > 0){
					$.each(r.data.inputs,function (index,input) {
						if(typeof(input.decisionType) !='undefined' || input.decisionType != 'decisionExpression') {
							dataInputs.push(input.variableName);
						}
					});
				}
				var inputsVariableGroup= $("#inputsVariableList").children(".inputVariableGroup");
				$.each(inputsVariableGroup, function() {
					var inputValue = $(this).find("input[name='decisionInput']").filter(":disabled").val();
					if(typeof(inputValue) !="undefined"){
						if($.inArray(inputValue,dataInputs) >= 0){
							dataInputs.splice($.inArray(inputValue,dataInputs),1);
						}else {
							$(this).remove();
						}
					}
				});
				$.each(dataInputs,function (index,inputVal) {
					var content = "";
					var inputId = Math.random().toString(36).substr(2);
					var inputDisabled = 'disabled="disabled"';
					content += "<div class='inputVariableGroup'>\n" +
						"<div style='width: 100%;height: 17px'><div class='delInputVariableGroup'></div></div>"+
						"                                                <div style=\"width: 45%;float: left;margin-left: 10px;\">\n" +
						"                                                    <div>决策输入变量</div>\n" +
						"                                                    <input type=\"text\" class=\"awsui-input awsui-input-input\" " + inputDisabled+"  name=\"decisionInput\" autocomplete='off' value="+inputVal+">\n" +
						"                                                </div>\n" +
						"                                                <div style=\"width: 48%;display: inline-block;margin-left: 14px;margin-bottom: 13px;\">\n" +
						"                                                    <div>输入映射变量</div>\n" +
						"                                                    <div class='inputVariables'><input id="+inputId+" type=\"text\" class=\"awsui-input awsui-input-input\"  name=\"inputVariable\" autocomplete='off'><div class='delInputVarOpt'><div class='delInputBut' style='display: none' onclick='delInputVariable(this)'><i class='awsui-iconfont'>&#xe626;</i></div></div></div>\n" +
						"                                                </div>\n" +
						"                                            </div>";
					$(".addInputVariableGroup").after(content);
					initInputVariableAtFormula(inputId,"");
					inputVariableGroupHover();
					inputVariablesHover();
				});
				
				var dataOutputs = [];
				if(typeof(r.data.outputs) !="undefined" && r.data.outputs.length > 0){
					$.each(r.data.outputs,function (index,output) {
						dataOutputs.push(output.variableName);
					});
				}
				var outputsVariableGroup = $("#outputsVariableList").children(".outputVariableGroup");
				$.each(outputsVariableGroup, function() {
					var outputValue = $(this).find("input[name='decisionOutput']").val();
					if(typeof(outputValue) !="undefined"){
						if($.inArray(outputValue,dataOutputs) >= 0){
							dataOutputs.splice($.inArray(outputValue,dataOutputs),1);
						}else {
							$(this).remove();
						}
					}
				});
				$.each(dataOutputs,function (index,outputVal) {
					var outputId = Math.random().toString(36).substr(2);
					var content = "";
					content += "<div class='outputVariableGroup'>\n" +
						"                                                <div style=\"width: 45%;float: left;margin-left: 10px;\">\n" +
						"                                                    <div>决策输出变量</div>\n" +
						"                                                    <input type=\"text\" class=\"awsui-input awsui-input-input\" disabled=\"disabled\"  name=\"decisionOutput\" value="+outputVal+">\n" +
						"                                                </div>\n" +
						"                                                <div style=\"width: 48%;display: inline-block;margin-left: 14px;margin-bottom: 14px;\">\n" +
						"                                                    <div>输出映射变量<div style='display: inline-block;margin-left: 5px;' onclick='addOutputVariable(this)'><i class=\"addBtnIconFont awsui-iconfont\">&#58915;</i></div></div>\n" +
						"                                                    <div class='outputVariables'><input id="+outputId+" type=\"text\"  name=\"outputVariable\" autocomplete='off'><div class='delOutputVarOpt'><div class='delOutputBut' style='display: none' onclick='delOutputVariable(this)'><i class='awsui-iconfont'>&#xe626;</i></div></div></div>\n" +
						"                                                </div>\n" +
						"                                            </div>";
					$(".refreshDecisionGroup").after(content);
					initOutputVariableProcessVar(outputId,"");
					outputVariablesHover();
				});
				$.simpleAlert("刷新规则集成功", "ok", 1500);
			}
		}
	});
}
