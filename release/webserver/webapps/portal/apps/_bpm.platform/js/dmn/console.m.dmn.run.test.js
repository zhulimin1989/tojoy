$(document).ready(function() {
	var sid = $("#sid").val();
	var dmnDefId = $("#dmnDefId").val();
	var appId = $("#appId").val();
	var activeViewId = $("#activeViewId").val();
	initDecisionTableSelect(sid,dmnDefId,appId,activeViewId,dmnXml);
})

function initDecisionTableSelect(sid,dmnDefId,appId,activeViewId,dmnXml){
	awsui.ajax.request({
		type: "POST",
		url: "./jd",
		data: {
			sid: sid,
			cmd: 'CONSOLE_M_DMN_RUN_RULE_SELECT',
			appId: appId,
			dmnDefId:dmnDefId,
			activeViewId:activeViewId,
			dmnXml:dmnXml
		},
		ok: function (r) {
			if (r.result == "error") {
				$.simpleAlert(r.msg, r.result, 2000);
			} else if (r.result == 'ok') {
				var options = r.data.dmnRuleArr;
				var optgrop = {
					width: "100%",
					data: options,
					placeholder: 请选择规则集
				};
				$("#decisionTableSelect").select2(optgrop);
				var data = $("#decisionTableSelect").select2("data")[0];
				if (data) {
					$("#decisionTableSelect").val(data.id).trigger("change");
				}
			}
		}
	});
	
	$("#decisionTableSelect").on("change", function (e) {
		var data = $(this).select2("data")[0];
		if (!data) {
			return;
		}
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			data: {
				sid: sid,
				cmd: 'CONSOLE_M_DMN_RUN_RULE_LIST',
				appId: appId,
				dmnDefId:dmnDefId,
				selectViewId:data.id,
				dmnXml:dmnXml
			},
			ok: function (r) {
				if (r.result == "error") {
					$.simpleAlert(r.msg, r.result, 2000);
				} else if (r.result == 'ok') {
					var content = "";
					console.log(r.data);
					$.each(r.data.decisionTables,function (index,decisionTable) {
						content += "<div id=\""+decisionTable.id+"\" hitpolicy=\""+decisionTable.hitpolicy+"\" class=\"awsui-container-fluid\" style='margin-bottom: 10px'>";
						content += "<div class=\"awsui-row\">\n" +
							"                <div id=\"run_rule_title"+decisionTable.id+"\" class=\"awsui-col-xs-12 awsui-col-sm-12 awsui-col-md-12 awsui-col-lg-12 awsui-text\" style=\"color: #3080D9\">\n" +
							"                    " + decisionTable.name +
							"                </div>\n" +
							"            </div>";
						content += "<div style='margin-right:31px;padding: 17px;border: 1px solid #e2e2e2;'><div class=\"awsui-row\">\n" +
							"                <div class=\"awsui-col-xs-12 awsui-col-sm-12 awsui-col-md-12 awsui-col-lg-12 awsui-text\" style='font-family:PingFangSC-Medium, PingFang SC;color:#333333'>\n" +
							"                    输入\n" +
							"                </div>\n" +
							"            </div>";
						
						content += "<div class=\"awsui-row\">\n" +
							"                <div class=\"awsui-col-xs-12 awsui-col-sm-12 awsui-col-md-12 awsui-col-lg-12\">\n" +
							"                    <div>";
						//遍历输入
						$.each(decisionTable.inputs,function (index,input) {
							var disabled = "";
							if(typeof(input.disabled) !="undefined" && input.disabled == true){
								disabled = "disabled";
							}
							content += "<div class=\"awsui-container-fluid\" style=\"margin-left: 20px\">";
							content += "<div class=\"awsui-row\">\n" +
								"                                <div id=\"input_title_"+input.id+"\" class=\"awsui-col-xs-12 awsui-col-sm-12 awsui-col-md-12 awsui-col-lg-12 awsui-text\">"+input.name+"</div>\n" +
								"                            </div>";
							if(decisionTable.type == 'decisionTable'){
								content += "<div class=\"awsui-row\">\n" +
									"                                <div class=\"awsui-col-xs-11 awsui-col-sm-11 awsui-col-md-11 awsui-col-lg-11 awsui-form-parent\">\n" +
									"                                    <input id=\"run_input_"+input.id+"\" type=\"text\" class=\"awsui-input\" decisionType=\""+decisionTable.type+"\"  variableName=\""+input.variableName+"\" variableType=\""+input.type+"\" autocomplete=\"off\" inputExpressionText=\""+input.inputExpressionText+"\" "+disabled+">\n" +
									"                                </div>\n" +
									"                            </div>";
							}else if(decisionTable.type == 'decisionExpression'){
								content += "<div class=\"awsui-row\">\n" +
									"                                <div class=\"awsui-col-xs-11 awsui-col-sm-11 awsui-col-md-11 awsui-col-lg-11 awsui-form-parent\">\n" +
									"                                    <div id=\"run_input_" + input.id + "\" decisionType=\"" + decisionTable.type + "\" variableName=\"" + input.variableName + "\" variableType=\"" + input.type + "\" style='width: 100%'  inputExpressionText=\"" + input.inputExpressionText + "\">" +
									"<div class='expression_item'>" +
									"<input id=\"expression_variable_name\" autocomplete=\"off\" type=\"text\" class=\"awsui-input\" placeholder='变量名称'  style=\"width: 40%;\">" +
									"<input id=\"expression_variable_value\" autocomplete=\"off\" type=\"text\" class=\"awsui-input\" placeholder='变量值'  style=\"width: 40%;\">" +
									"<div class='expression_item_opts' style='width: 57px;display: inline-block'><div class='expression_item_add' onclick='addExpressionInputVariable(this)' style='display: inline-block'><i class='awsui-iconfont' style=\"font-size: 13px;padding-right: 2px;\">&#58915;</i></div>" +
									"<div class='expression_item_del'  style='display: none' onclick='delExpressionInputVariable(this)'><i class='awsui-iconfont' style=\"font-size: 13px;padding-right: 2px;\">&#xe626;</i></div>" +
									"</div>" +
									"</div>\n" +
									"</div>\n" +
									"</div>\n" +
									"</div>";
							}
							content += "</div>";
						});
						content += "</div>\n" +
							"                </div>\n" +
							"            </div>\n" +
							"            <div class=\"awsui-row\">\n" +
							"                <div class=\"awsui-col-xs-12 awsui-col-sm-12 awsui-col-md-12 awsui-col-lg-12 awsui-text\" style='font-family:PingFangSC-Medium, PingFang SC;color:#333333'>\n" +
							"                    输出\n" +
							"                </div>\n" +
							"            </div>\n" +
							"            <div class=\"awsui-row\">\n" +
							"                <div class=\"awsui-col-xs-12 awsui-col-sm-12 awsui-col-md-12 awsui-col-lg-12\">\n" +
							"                    <div>";
						
						//遍历输出
						$.each(decisionTable.outputs,function (index,output) {
							content += "<div class=\"awsui-container-fluid\" style=\"margin-left: 20px\">\n" +
								"                            <div class=\"awsui-row\">\n" +
								"                                <div id=\"output_title_"+output.id+"\" class=\"awsui-col-xs-12 awsui-col-sm-12 awsui-col-md-12 awsui-col-lg-12 awsui-text\">"+output.name+"</div>\n" +
								"                            </div>\n" +
								"                            <div class=\"awsui-row\">\n" +
								"                                <div class=\"awsui-col-xs-11 awsui-col-sm-11 awsui-col-md-11 awsui-col-lg-11 awsui-form-parent\">\n" +
								"                                    <input id=\"run_output_"+output.id+"\" type=\"text\" variableName=\""+output.variableName+"\" variableType=\""+output.type+"\" name=\""+output.name+"\" class=\"awsui-input\" disabled=\"disabled\" >\n" +
								"                                </div>\n" +
								"                            </div>\n" +
								"                        </div>";
						});
						//遍历依赖关系
						$.each(decisionTable.informationRequirement,function (index,ir) {
							content += "<input id=\"run_ir_"+ir.decisionId+"\" type='hidden' >"
						});
						content += "</div>\n" +
							"                </div>\n" +
							"            </div>\n" +
							"        </div></div>"
					});
					$("#decisionTableContainer").html(content);
					initInputsBoxByType(r.data.decisionTables);
				}
			}
		});
		
	});
}

function addExpressionInputVariable(item) {
	var html = "<div class=\"expression_item\"><input id=\"expression_variable_name\" autocomplete=\"off\" placeholder='变量名称' type=\"text\" class=\"awsui-input\" style=\"width: 40%;\"><input id=\"expression_variable_value\" autocomplete=\"off\" placeholder='变量值' type=\"text\" class=\"awsui-input\" style=\"width: 40%;\"><div class=\"expression_item_opts\" style=\"width: 57px;display: inline-block\"><div class=\"expression_item_add\" onclick=\"addExpressionInputVariable(this)\" style=\"display: inline-block\"><i class=\"awsui-iconfont\" style=\"font-size: 13px;padding-right: 2px;\">&#58915;</i></div><div class=\"expression_item_del\" onclick=\"delExpressionInputVariable(this)\" style=\"display: inline-block\"><i class=\"awsui-iconfont\" style=\"font-size: 13px;padding-right: 2px;\">&#xe626;</i></div></div></div>";
	$(item).parent().parent().parent().append(html);
	if($(item).parent().parent().parent().children().length >= 2) {
		$(item).parent().parent().parent().find('.expression_item_del').show();
	}else{
		$(item).parent().parent().parent().find('.expression_item_del').hide();
	}
	expressionHover();
}

function delExpressionInputVariable(item) {
	if($(item).parent().parent().parent().children().length > 2) {
		$(item).parent().parent().parent().find('.expression_item_del').show();
	}else{
		$(item).parent().parent().parent().find('.expression_item_del').hide();
	}
	$(item).parent().parent().remove();
	expressionHover();
}

function initInputsBoxByType(decisionTables){
	$.each(decisionTables,function (index,decisionTable) {
		if(typeof(decisionTable) != 'undefined' && decisionTable.type =='decisionTable'){
			//遍历输入
			$.each(decisionTable.inputs,function (index,input) {
				if(input.type == 'integer'){
					var width = $("#run_input_"+input.id).parent().width;
					$("#run_input_"+input.id).numberbox({
						width:width,
						max:2147483647,
						min:-2147483648,
						uplength:1,
						disabled:input.disabled
					});
					$("#run_input_"+input.id).next().css('height',"26px");
				}
				if(input.type == 'long'){
					var width = $("#run_input_"+input.id).parent().width;
					$("#run_input_"+input.id).numberbox({
						width:width,
						max:9223372036854775807,
						min:-9223372036854775808,
						uplength:1,
						disabled:input.disabled
					});
					$("#run_input_"+input.id).next().css('height',"26px");
				}
				if(input.type == 'double'){
					var width = $("#run_input_"+input.id).parent().width;
					$("#run_input_"+input.id).numberbox({
						width:width,
						max:9999999999999999999999999999,
						min:-999999999999999999999999999,
						uplength:1,
						disabled:input.disabled
					});
					$("#run_input_"+input.id).next().css('height',"26px");
				}
				if(input.type == 'date'){
					var width = $("#run_input_"+input.id).parent().width;
					$("#run_input_"+input.id).datepicker({dateFmt:"yyyy-MM-dd HH:mm:ss",readOnly:input.disabled});
					$("#run_input_"+input.id).attr("placeholder","请选择日期");
				}
				if(input.type == 'boolean'){
					var options = [{"id":"","text":"-"},{"id":"true","text":"是"},{"id":"false","text":"否"}]
					var optgrop = {
						width: "100%",
						data: options,
						allowClear: true,
						placeholder: "请选择布尔值",
						disabled:input.disabled
					};
					$("#run_input_"+input.id).select2(optgrop);
				}
				
			});
		}else if(typeof(decisionTable) != 'undefined' && decisionTable.type =='decisionExpression'){
			expressionHover();
		}
	});
	
}

function closeSideBar(){
	try {
		var that = parent;
		var w = $(window.parent.window).width();
		that.$(".awsui-sidebar").animate({
			'right': '-' + w + 'px'
		}, 1000);
		that.$.mask("close");
	} catch (e) {
	
	}
}

function expressionHover() {
	$(".expression_item").hover(function(){
		$(this).find(".expression_item_opts").show();
	},function () {
		$(this).find(".expression_item_opts").hide();
	});
}

function closeRunTestConsole() {
	$("#runTestPromptConsole").addClass("runTestPromptConsoleClosed");
}

function clearPromptConsole() {
	runTestConsoleInstance.data.runTestConsoleData.length = 0;
}

function showRunTestConsole() {
	$("#runTestPromptConsole").show();
	setTimeout(function () {
		$("#runTestPromptConsole").removeClass("runTestPromptConsoleClosed");
		var consoleBody = document.getElementsByClassName("dmn-console-body")[0];
		consoleBody.scrollTop = consoleBody.scrollHeight;
	},50)
}

function runTestConsoleAddMsg (info,level) {
	var promptMsg = {info:info,level:level};
	runTestConsoleInstance.data.runTestConsoleData.push(promptMsg);
	showRunTestConsole();
}

function saveRunTestData() {
	var sid = $("#sid").val();
	var dmnDefId = $("#dmnDefId").val();
	var appId = $("#appId").val();
	var activeViewId = $("#activeViewId").val();
	var inputsData = [];
	var decisionTables = $("#decisionTableContainer").children('div');
	var integerReg=/^-?\d+$/;
	var doubleReg =/^-?\d+(\.\d+)?/;
	var integerFlag = false;
	var doubleFlag = false;
	var expressFlag = false;
	$.each(decisionTables, function (index, decisionTable) {
		var inputs = {};
		var tableInputs = [];
		$(decisionTable).find("[id^='run_input_']").each(function (index, input) {
			var run_input = {};
			run_input.id = input.id.replace("run_input_", "");
			run_input.type = $(input).attr("variableType");
			var decisionType = $(input).attr("decisionType");
			var expressionValues = [];
			if(decisionType == 'decisionExpression'){
				$(input).find(".expression_item").each(function (index1, expression) {
					var exp = {};
					var variableName = $(expression).find("#expression_variable_name").val();
					var variableValue = $(expression).find("#expression_variable_value").val();
					if(typeof(variableValue) != 'undefined' && variableValue != "" && typeof(variableName) != 'undefined' && variableName == ""){
						//只校验变量值有，变量名称没有
						expressFlag = true;
					}else {
						if(typeof(variableValue) != 'undefined' && variableValue == "" && typeof(variableName) != 'undefined' && variableName == ""){
							//变量名和变量值都为空不添加
						}else {
							exp[variableName] = variableValue;
							expressionValues.push(exp);
						}
					}
				});
				run_input.value = JSON.stringify(expressionValues);
			}else {
				run_input.value = $(input).val();
			}
			run_input.variableName = $(input).attr("variableName");
			run_input.inputExpressionText = $(input).attr("inputExpressionText");
			run_input.disabled =$(input).is(":disabled");
			tableInputs.push(run_input);
			if((run_input.type == 'integer' || run_input.type == 'long') && decisionType != 'decisionExpression'){
				if(!integerReg.test(run_input.value)){
					integerFlag = true;
				}
			}else if(run_input.type == 'double' && decisionType != 'decisionExpression'){
				if(!doubleReg.test(run_input.value)){
					doubleFlag = true;
				}
			}
		});
		var tableOutputs = [];
		$(decisionTable).find("[id^='run_output_']").each(function (index, output) {
			var run_output = {};
			run_output.id = output.id.replace("run_output_", "");
			run_output.type = $(output).attr("variableType");
			run_output.name = $(output).attr("name");
			run_output.variableName = $(output).attr("variableName");
			tableOutputs.push(run_output);
		});
		var tableIrs = [];
		$(decisionTable).find("[id^='run_ir_']").each(function (index, ir) {
			var run_ir = {};
			run_ir.decisionId = ir.id.replace("run_ir_", "");
			tableIrs.push(run_ir);
		});
		inputs.id = decisionTable.id;
		inputs.hitpolicy = $(decisionTable).attr("hitpolicy");
		inputs.inputs = tableInputs;
		inputs.outputs  = tableOutputs;
		inputs.informationRequirement  = tableIrs;
		inputsData.push(inputs);
	});
	if(integerFlag){
		runTestConsoleAddMsg("整数类型输入不正确","warning");
		$.simpleAlert("close");
		return false;
	}
	if(doubleFlag){
		runTestConsoleAddMsg("浮点数类型输入不正确","warning");
		$.simpleAlert("close");
		return false;
	}
	if(expressFlag){
		runTestConsoleAddMsg("表达式变量值不为空时，值所对应的变量名称不能为空","warning");
		$.simpleAlert("close");
		return false;
	}
	closeRunTestConsole();
	awsui.ajax.request({
		type: "POST",
		url: "./jd",
		data: {
			sid: sid,
			cmd: 'CONSOLE_M_DMN_EVALUATE_DECISION',
			appId: appId,
			dmnDefId:dmnDefId,
			dmnXml:dmnXml,
			inputsData:JSON.stringify(inputsData)
		},
		ok: function (r) {
			if (r.result == "error") {
				$.simpleAlert("close");
				runTestConsoleAddMsg(r.msg,"warning");
			} else if (r.result == 'ok') {
				if(typeof(r.data.errorMsg) != 'undefined' && r.data.errorMsg != ""){
					$.simpleAlert("close");
					runTestConsoleAddMsg(r.data.errorMsg,"error");
					return false;
				}
				$.simpleAlert("测试成功", "ok", 2000);
				$.each(r.data.decisionTables,function (index,decisionTable) {
					//顺序匹配是多输出，用select2显示
					if(typeof(decisionTable.hitpolicy) != 'undefined' && (decisionTable.hitpolicy == 'RULE ORDER' || decisionTable.hitpolicy == 'COLLECT')){
						$.each(decisionTable.outputs,function (index,output){
							if(typeof(output.value) !="undefined"){
								var outputValArray = output.value.split('<,>');
								var options = [];
								for(var i=0; i<outputValArray.length;i++){
									var opt = {"id":outputValArray[i],"text":outputValArray[i]};
									options.push(opt);
								}
								var optgrop = {
									width: "100%",
									data: options,
									multiple : true
								};
								$("#run_output_"+output.id).select2(optgrop);
								$("#run_output_"+output.id).val(outputValArray).trigger("change");
							}
						});
					}else {
						$.each(decisionTable.outputs,function (index,output){
							$("#run_output_"+output.id).val(output.value);
						});
					}
					$.each(decisionTable.inputs,function (index,input){
						$("#run_input_"+input.id).val(input.value);
					});
				});
			}
		},
		err:function(e){
			runTestConsoleAddMsg(e.msg,"warning");
			$.simpleAlert("close");
		}
	});
}
