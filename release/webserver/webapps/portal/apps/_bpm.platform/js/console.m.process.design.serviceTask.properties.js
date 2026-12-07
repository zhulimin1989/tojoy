/**
 * 服务节点属性
 * autor kongdb
 */
var isAsyncName;
$(function () {
	//初始化属性页
	//$("#isAsync_" + (isAsync ? 1 : 0)).check("option", "checked", true);
	$("#service_cc_name").on("click", openServiceList).buttonedit({
		onClick: openServiceList,
		iconFont:'&#58992;'
	});
	$("#processServicePanel").height($(window).height()-190);
	//$("#type_delegate").on("ifChanged", initType);
	$("input[name='type_delegate_r']").on("ifChecked", initType);
	initType();
	if (serviceConfig.id != null) {
		cc_service_info = serviceConfig;
		$("#service_cc_name").val(serviceConfig.name);
		$("#td_task_service").hide();
		$("#td_cc_service").show();
		showMapping();
		$("#type_delegate").val('type_delegate2');
		$("#type_delegate").prop("checked", false);
		$("#info_area_tr").show();
		$("#config_area_tr").show();
	} else {
		$("#service_class").val(serviceConfig.service_class);
		$("#td_task_service").show();
		$("#td_cc_service").hide();
		hideMapping();
		$("#type_delegate").prop("checked", true);
		$("#info_area").hide();
		$("#type_delegate").val('type_delegate1');
		$("#config_area_tr").hide();
	}
	if (serviceConfig.typeId != 'delegateService') {
		typeInfo(serviceConfig);
	}
	$("li[toolbarId=toolbar-mapping]").on("click", function () {
		$("#toolbar-area").css("overflow", "hidden");
		resetMapping(serviceConfig);
	});
	//临时删除
	jQuery("#rtListTable").find(".refreshButton").remove();
	asyncModeexecuteBtn();
	consolePropertiesListClickEvent.init("#isAsyncMode");
});
function asyncModeexecuteBtn(){
	if(isAsync){
		isAsyncName='异步';
	}
	else {
		isAsyncName='同步';
	}
	var executeOpt = {
		showtextflag: false,
		color: '#82b1ec',//开背景色
		onBtnColor:'#1a73e8',
		onColor:'#1a73e8',
		secondaryColor: '#bdc1c6',//关背景色
		swwidth: 30,//宽度
		swheight: 12,//高度
		change: function () {
			if ($("#isAsync").prop("checked") == true) {
				isAsyncName = "异步";
				isAsync=true;
			} else {
				isAsyncName = "同步";
				isAsync=false;
			}
			$('#defaultBtn').find('.console-menu-btn-txt').text(isAsyncName);
		}
	};
	$('#async').downSelect([
		{
			btnId: "defaultBtn",
			type:"html",
			active:true,
			backgroundColor:"#FFB800",
			color:"#634700",
			popbox:{color: '#b6b6b6',},
			name: "<label style='padding-right: 3px;'>"+isAsyncName+"</label>",
			width: 80, //
			domId: "defaultContent",//对应页面上的一个DIV片段，这个整个部分需要放到popbox里面，注意不要重复这个div的内容，注意popbox销毁的时候，不要把这个div干掉
			callback: function (btnId, item) {
				var showText = $("#"+btnId).find('.console-menu-btn-txt').text();
				if("异步" == showText){
					isAsync=false;
					isAsyncName='同步';
					istaskOpenTypeSwBtn.changeStatus(isAsync);
					$('#defaultBtn').find('.console-menu-btn-txt').text("同步");
				}else {
					isAsync=true;
					istaskOpenTypeSwBtn.changeStatus(isAsync);
					isAsyncName='异步';
					$('#defaultBtn').find('.console-menu-btn-txt').text("异步");
				}
			}
		}
	]);
	istaskOpenTypeSwBtn = $("#isAsync").switchButton(executeOpt);
	//istaskOpenTypeSwBtn = $("#defaultBtn").switchButton(executeOpt);
	istaskOpenTypeSwBtn.changeStatus(isAsync);
	itemBindSwitchName("isAsync",isAsync);
	
}
//item绑定switch对象
function itemBindSwitchName(id,isCheck){
	var item = $(".console-item[itemname="+id+"]");
	item.attr("checkboxname",id);
	item.attr("isCheck",isCheck);
}

function initType() {
	var data;
	if(serviceConfig.id != null){
		data  = [
			{id:"type_delegate1",text:普通服务},
			{id:"type_delegate2",text:流程服务,"selected":true}
		]
	}else{
		data  = [
			{id:"type_delegate1",text:普通服务,"selected":true},
			{id:"type_delegate2",text:流程服务}
		];
	}
	var opt = {
		width : '100%',
		data : data
	};
	$("#type_delegate").select2(opt);
}
function getTypeDelegate(value) {
	if (value == "") {
		return false;
	}else {
		if(value == 'type_delegate1'){
			$("#td_task_service").show();
			$("#td_cc_service").hide();
			hideMapping();
			$("#type_delegate").prop("checked", true);
			$("#info_area").hide();
			$("#config_area_tr").hide();
		}else if(value =='type_delegate2') {
			$("#td_task_service").hide();
			showMapping();
			$("#type_delegate").val('type_delegate2');
			$("#type_delegate").prop("checked", false);
			openServiceList();
		}
	}
	
}
// 根据cc id得到服务名称，映射，配置等信息
var reqConfig = {};

function resetMapping(serviceConfig) {
	if (objEquals(reqConfig, serviceConfig)) {
		return;
	}
	reqConfig = serviceConfig;
	var params = {
		sid: $("#sid").val(),
		cmd: "CONSOLE_M_PROCESS_SERVICE_MAPPING",
		elementId: $("#elementId").val(),
		optSetting: awsui.encode(serviceConfig),
		extendParamJson: extendParamJson
	};
	awsui.ajax.request({
		url: "./jd",
		type: "POST",
		dataType: "json",
		data: params,
		success: function (r) {
			if (awsui.ajax.ok(r)) {
				var options = {
					"inMapping": r.data.inMappings,
					"outMapping": r.data.outMappings,
					"inputParams": r.data.inputParams,
					"outputParams": r.data.outputParams,
					"inputMapping": r.data.inputMapping,
					"outputMapping": r.data.outputMapping
				};
				mappingForm.options.value = awsui.encode(options);
				mappingForm.target = "mappingFrame";
				mappingForm.submit();
			}
		}
	});
}

function hideMapping() {
	$("li[toolbarId=toolbar-mapping]").hide();
}

function showMapping() {
	$("li[toolbarId=toolbar-mapping]").show();
}

//请求服务的设置信息
function typeInfo(optSetting) {
	// 默认类型不请求
	var params = {
		sid: $("#sid").val(),
		cmd: "CONSOLE_M_PROCESS_SERVICE_TYPE_INFO",
		elementId: $("#elementId").val(),
		optSetting: awsui.encode(optSetting),
		propertyType: $("#propertyType").val(),
		extendParamJson: extendParamJson
	};
	awsui.ajax.request({
		url: "./jd",
		type: "POST",
		dataType: "json",
		async: false,
		data: params,
		success: function (r) {
			if (awsui.ajax.ok(r)) {
				if (r.data.name != null) {
					$("#service_cc_name").val(r.data.name);
				}
				$("#info_area").show();
				$("#info_area_tr").replaceWith(r.data.infoArea);
				$("#config_area_tr").html(r.data.configArea);
				//PIF20210811208 3个mq的前端加上@公式支持
				$("#config_area_tr").find("#Content").atFormula({
					sid: $("#sid").val()
				});
				//异常来源select2
				if ($("#errorPart").length > 0) {
					var selectOpt = {
						width: "100%"
					}
					$("#errorPart").select2(selectOpt);
				}
				
				if(r.data.configArea!=""){
				}
			}
		}
	});
}

//事件
function validateRT(formId) {
	var isExistEvent = false;
	var form = document.getElementById(formId);
	var className = $('#className').val();
	if (jQuery.trim(className) == '') {
		$.simpleAlert("[Java" + 类名 + "]" + 不允许为空, "info", 2000);
		return;
	}
	if (!checkValue(className, "[Java" + 类名 + "]" + 不允许出现 + "|'\"。、，+*/%^=\\!&:;~`#<>$" + 字符)) {
		jQuery("input[name='className']").css("border", "dashed #FF3300 1px");
		jQuery("input[name='className']").focus();
		return false;
	}
	$('#rtListTable font[name="rtType"]').each(function (index, element) {
		if (form.rtType.value == $(this).text()) {
			$.simpleAlert(此事件类型已经被注册, "info", 2000);
			isExistEvent = true;
			return false;
		}
	});
	if (isExistEvent) {
		return;
	}
	form.cmd.value = 'CONSOLE_M_PROCESS_USERTASK_RUNTIMECLASS_VALIDATE';
	$.ajax({
		type: "POST",
		url: "./w?sid=" + form.sid.value + '&cmd=' + form.cmd.value,
		data: $('#' + formId + '').serializeArray(),
		success: function (msg) {
			form.reset();
			$('#rtListTable').append(msg);
			//临时删除
			jQuery("#rtListTable").find(".refreshButton").remove();
			
			isShowNoViewContent();
			//鼠标经过显示事件触发器的刷新删除按钮
			showEventButtons();
		}
	});
}

function removeRTClass(obj) {
	var options = {
		title: 提示,
		content: 确认要卸载这个类吗 + "?",
		mode: true,
		onConfirm: function () {
			$(obj).closest("tr").closest("tr").remove();
			deleteParamsByRTClass(obj);
			isShowNoViewContent();
		}
	};
	$.confirm(options);
}
function checkParamsServiceTask(){
	var configData = AWSForm.getFormData(null, "", $("#boItemList").val() == null ? "" : $("#boItemList").val());
	if(typeof (configData)!="undefined"){
		var CC = configData.CC;
		var Destination = configData.Destination;
		var Content = configData.Content;
		var ProducerGroup = configData.ProducerGroup;
		var Topic = configData.Topic;
		var exchangeType = configData.exchangeType;
		if (typeof(Destination)!="undefined"&&Destination=="") {
			$.simpleAlert("[主题名]不允许为空", "info");
			return false;
		}
		if (typeof(Content)!="undefined"&&Content=="") {
			$.simpleAlert("[消息内容]不允许为空", "info");
			return false;
		}
		if (typeof(ProducerGroup)!="undefined"&&ProducerGroup=="") {
			$.simpleAlert("[组名]不允许为空", "info");
			return false;
		}
		if (typeof(Topic)!="undefined"&&Topic=="") {
			$.simpleAlert("[消息主题]不允许为空", "info");
			return false;
		}
		if (typeof(exchangeType)!="undefined"&&exchangeType=="") {
			$.simpleAlert("[交换机类型]不允许为空", "info");
			return false;
		}
	}else{
		return false;
	}
	return true;
}
// 保存配置
function saveServiceTask() {
	try {
		var inM = mappingFrame.window.getInMappings();
		$('#inMappingConfig').val(JSON.stringify(inM));
	} catch (e) {
	}
	try {
		var outM = mappingFrame.window.getOutMappings();
		$('#outMappingConfig').val(JSON.stringify(outM));
	} catch (e) {
	}
	
	var extend = {};
	if ($("#type_delegate").prop("checked") || cc_service_info == null) {
		extend.service_class = $("#service_class").val();
		extend.typeId = type_def;
		parent.BPMNBiz.addNoteIcon($("#elementId").val(), "");
	} else {
		
			var configData = AWSForm.getFormData(null, "", $("#boItemList").val() == null ? "" : $("#boItemList").val());
		
		extend = cc_service_info;
		extend.configData = configData;
	}
	
	$('#optSetting').val(awsui.encode(extend));
	setAutoTaskBeforeSave();
	setRTClass();
	setExtendProperty();
}

/*填充触发器hidden*/
function setRTClass() {
	var rtAttrArray = new Array();
	$('#rtListTable tr').each(function (index, element) {
		var td = $(this).children("td:first");
		var rtIdInputs = td.find('div');
		if (rtIdInputs.length != 0) {
			var rtEvent = rtIdInputs.find('b').text();
			var rtClass = rtIdInputs.find('font[name=clazz]').text();
			var rtAttrs = '{"event":"' + rtEvent + '","clazz":"' + rtClass + '"}';
			rtAttrArray.push(rtAttrs);
		}
	});
	$('#executionListeners').val('[' + rtAttrArray.toString() + ']');
}

var type_def = "delegateService";
var cc_service_info = null;

function selectService(treeNode) {
	cc_service_info = treeNode.optSetting;
	$("#service_cc_name").val(treeNode.name);
	typeInfo(cc_service_info);
	serviceConfig = cc_service_info;
	$('#dlg_title').dialog('close');
	//更改打开方式
	$("#td_cc_service").show();
	$("#info_area_tr").show();
	$("#config_area_tr").show();
	if (treeNode.iconFont != null && treeNode.iconFont != "") {
		parent.BPMNBiz.addNoteIcon($("#elementId").val(), treeNode.iconFont.code + "|" + treeNode.iconFont.color);
	}else if (treeNode.icon != null && treeNode.icon != "") {
		parent.BPMNBiz.addNoteIcon($("#elementId").val(), treeNode.icon);
	} 
}

//打开服务列表
function openServiceList() {
	awsui.ajax.request({
		url: "./jd",
		type: "POST",
		dataType: "json",
		data: {
			sid: $('#sid').val(),
			cmd: "CONSOLE_M_PROCESS_SERVICETASK_SERVICELIST_DATA_JSON",
			processDefId: $("#processDefId").val()
		},
		success: function (data) {
			var setting = {
				dataModel: {
					data: data
				},
				event: {
					onDblClick: function (node) {
						if (node.isSelect == null) {
							selectService(node);
						}
					}
				}
			};
			$("#dlg_content > #tree").empty();
			var tree = awsui.tree.init($("#dlg_content > #tree"), setting);
			$("#dlg_title").dialog({
				buttons: [{
					text: 确定,
					cls: "blue",
					handler: function () {
						var node = tree.getSelectedNode();
						if (node == null) {
							$.simpleAlert(没有选择服务节点);
						} else if (node.isSelect === false) {
							$.simpleAlert(请选择服务节点);
						} else {
							selectService(tree.getSelectedNode());
						}
						//更改打开方式
						$("#td_cc_service").show();
						$("#info_area_tr").show();
						$("#config_area_tr").show();
						
					}
				}, {
					text: 取消,
					handler: function () {
						$("#td_cc_service").show();
						$('#dlg_title').dialog('close');
					}
				}]
			});
		}
	});
}

var AWSForm = {
		/**
		 * 将输入控件集合序列化成对象<br>
		 * 名称或编号作为键，value属性作为值
		 *
		 * @param {Array}
		 *            inputs input/select/textarea的对象集合
		 * @return {object} json 对象 {key:value,...}
		 */
		_serializeInputs: function (inputs, filter, includes) {
			var json = {};
			if (!inputs) {
				return json;
			}
			for (var i = inputs.length - 1; i >= 0; i--) {
				var input = $(inputs[i]);
				var type = input.attr('type');
				if (type) {
					type = type.toLowerCase();
				}
				if (input.length == 0) {
					continue;
				}
				var tagName = input.get(0).tagName;
				var id = input.attr('id');
				var name = input.attr('name');
				if (name == undefined) {
					name = id;
				}
				var value = "";
				if (filter && (";" + filter + ";").indexOf(";" + name + ";") == -1) {
					continue;
				}
				if (includes != null && ("," + includes + ",").indexOf("," + name + ",") == -1) {
					continue;
				}
				// 判断输入框是否已经序列化过
				if (input.hasClass('_isSerialized')) {
					continue;
				}
				// input输入标签
				if (tagName == 'INPUT' && type) {
					switch (type) {
						case 'checkbox':
							jQuery("input[name='" + name + "']").each(function (index, element) {
								var separator = $(element).attr("separator");
								if (separator == undefined) {
									separator = ",";
								}
								if ($(element).attr("stype") != undefined && $(element).attr("stype") == "int") {
									if ($(element).prop("checked") == true) {
										value += "1";
									} else {
										value += "0";
									}
									value += separator;
								} else if ($(element).attr("stype") != undefined && $(element).attr("stype") == "boolean") {
									if ($(element).prop("checked") == true) {
										value += "true";
									} else {
										value += "false";
									}
									value += separator;
								} else if ($(element).attr("stype") != undefined && $(element).attr("stype") == "custom") {
									var customval = $(element).attr("customval");
									if (customval) {
										var temp = customval.split("|");
										if (temp.length == 2) {
											if ($(element).prop("checked") == true) {
												value += temp[0];
											} else {
												value += temp[1];
											}
											value += separator;
										}
									}
								} else {
									if ($(element).prop("checked") == true) {
										value += $(element).val() + separator;
									}
								}
							});
							if (value.length > 0) {
								value = value.substring(0, value.length - 1);
							}
							break;
						case 'radio':
							jQuery("input[name='" + name + "']").each(function (index, element) {
								if ($(element).prop("checked") == true) {
									value += $(element).val();
								}
							});
							break;
						case 'datetime-local':
							var dateTime = input.val();
							if (dateTime.indexOf("T") > -1) {
								dateTime = dateTime.replace("T", " ");
							}
							value += dateTime;
							break;
						default:
							if ($("#" + name).length > 0 && $("#" + name).hasClass("edui-default")) {// HTML排版
								value = UE.getEditor(name).getContent();
							} else if ($("#" + name + "_f_star").length > 0) {// 星标组件
								value = input.val() == "" ? 0 : input.val();
							} else if ($("#slider-" + name).length > 0 && $("#slider-" + name).hasClass("slider")) {// 滑杆
								value = input.val() == "" ? 0 : input.val();
							} else if ($("#" + name).length > 0 && $("#" + name).hasClass("currency")) {// 货币
								value = input.val().replace(/,/g, "");
							} else if ($("#_awsui_combobox_display_value_" + name).length > 0) {// 单行（支持键盘参考的单行）
								// value = $("#_awsui_combobox_display_value_" + name).val();
								value = input.val();
							} else {
								value = input.val();
							}
					}
				} else {
					// 非input输入标签，如：select,textarea
					if (type == "select2") {
						value = input.val() || "";
						if (value) {
							value = value.toString();
							var separator = input.data("separator");
							if (separator && value.indexOf(",") > 0) {
								value = value.replace(/,/g, separator);
							}
						}
					} else if ($("#" + name).length > 0 && $("#" + name).hasClass("edui-default")) {// HTML排版
						value = UE.getEditor(name).getContent();
					} else {
						value = input.val();
					}
				}
				if (value == "undefined") {
					value = "";
				}
				json[name || id] = value;
				// 清除序列化标记
				input.removeClass('_isSerialized');
			}
			// 防止html排版在手机端保存不上
			if ($('#isMobile').val() == 'true' || $("#deviceType").val() == 'weixin') {
				var arr = filter.split(';');
				for (var i = 0; i < arr.length; i++) {
					var key = arr[i];
					if (key && !json.hasOwnProperty(key)) {
						if ($('#' + key).length > 0 && $('#' + key).hasClass('edui-default')) {// HTML排版
							value = UE.getEditor(key).getContent();
							json[key] = value;
						}
					}
				}
			}
			return json;
		},
		/**
		 * 序列化表单值,结果以key/value形式返回key为表单对象名称(name||id),value为其值.<br>
		 * HTML格式：<br>
		 * 1).表单容器：通常是一个form表单（如果不存在就以body为父容器），里面包含输入标签和子容器;<br>
		 * 2).子容器（也可以没有）：必须包括属性fieldset="XXX" div标签，里面包含输入标签和子容器。<br>
		 * 序列化后将生成以XXX为主键的json对象.如果子容器存在嵌套则以fieldset为主键生成不同分组的json对象.<br>
		 * 3).输入标签：输入标签为input类型标签（包括：'checkbox','color','date','datetime','datetime-local',<br>
		 * 'email','file','hidden','month','number','password','radio','range ','reset','search','submit',<br>
		 * 'tel','text','time ','url','week'）. 而'button','reset','submit','image'会被过虑掉.
		 *
		 * @param{$()} frm jQuery表单对象
		 * @returns {Object} json对象 最多包含两层结构
		 */
		getFormData: function (frm, filter, includes) {
			if (frm == undefined) {
				frm = $('#frmMain');
			}
			if (filter == undefined) {
				filter = $("#boItemList").val();
			}
			var json = {};
			frm = frm || $('body');
			if (!frm) {
				return json;
			}
			var groups = frm.find('div[fieldset]');
			var inputs = frm.find('input[type!=button][type!=reset][type!=submit][type!=image],select,textarea');
			var json = this._serializeInputs(inputs, filter, includes);
			return json;
		}
}
