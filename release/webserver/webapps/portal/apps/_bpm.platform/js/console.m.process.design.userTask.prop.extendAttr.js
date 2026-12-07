var readonlyflag = false;
try {
	if (parent.isReadOnlyAppAuth) {
		readonlyflag = true;
	}
} catch (e) {
}
$(document).ready(function () {
	if (readonlyflag) {
		$("#addExSettingBtn").remove();
		$("select").next().find('.select2-selection').unbind("keydown");
	}
});

function  setGatewaySettingBtnState(type){
	if(type == "disable"){
		$("#openGatewaySet").removeAttr("onclick");
		$("#openGatewaySet").css("color","#d6d6d6");
	}else{
		$("#openGatewaySet").attr("onclick","openUsertaskGateWaySet();");
		$("#openGatewaySet").css("color","#1E9FFF");
	}
}

function openUsertaskGateWaySet(){
	var nodes = parent.BPMNBiz.getALLTasksListAndActivity();
	var cnode = null;
	for (var i = 0, size_i = nodes.length; i < size_i; i++) {
		var node = nodes[i];
		if(node.id == elementId ){
			cnode = node;
			break;
		}
	}
	parent.BPMNBiz.showPropertiesDialog(false,cnode,null,"openHideGateway");
}


function setExtendPropertyHeight() {
	// jQuery('#extendPropertyShow').height($(window).height() - 210);
}

function getSettingJson() {
	var jsonStr = $("#extendPropertyShow").val();
	if (jsonStr) {
		$(".ttr").remove();
		if (jsonStr.indexOf("{") < 0) {
			jsonStr = BASE64.decoder(jsonStr);
		}
		var extendSetting;
		try {
			extendSetting = JSON.parse(jsonStr);
		} catch (e) {
			try {
				extendSetting = awsui.decode(jsonStr);
			} catch (e) {
			}
		}
		return extendSetting;
	}
	return "";
}

var isIobdShowSwBtn;
var isIorShowSwBtn;
var isIocShowSwBtn;
var isIosShowSwBtn;

function initExtendAttrSwitchButton() {
	//业务域
	var checkFlag = (iobd == '') ? false : true
	isIobdShowSwBtn = initSwitchButtonsSimpleExtend("isIobdShow", checkFlag, $("#isIobdShowPanel"), "iobdShow");
	//组织域
	var checkFlag = (ior == '') ? false : true
	isIorShowSwBtn = initSwitchButtonsSimpleExtend("isIorShow", checkFlag, $("#isIorShowPanel"), "iorShow");
	//自定义
	var checkFlag = (ioc == '') ? false : true
	isIocShowSwBtn = initSwitchButtonsSimpleExtend("isIocShow", checkFlag, $("#isIocShowPanel"), "iocShow");
	//系统
	var checkFlag = (ios == '') ? false : true
	isIosShowSwBtn = initSwitchButtonsSimpleExtend("isIosShow", checkFlag, $("#isIosShowPanel"), "iosShow");
	if (!ioxDisabled) {
		consolePropertiesListClickEvent.init("#extendAttrContent");
	}
}

function initSwitchButtonsSimpleExtend(id, isChecked, showPanelObj, selectId) {
	var op = getConsolePropertiesListSWStyle(function () {
		if ($("#" + id).prop("checked")) {
			$(showPanelObj).show();
		} else {
			$(showPanelObj).hide();
			$("#" + selectId).val("").trigger("change");
		}
	});
	var opt = $.extend(op, {disabled: ioxDisabled});
	var switchBtn = $("#" + id).switchButton(opt);
	switchBtn.changeStatus(isChecked);
	var consoleOptTitle = $("div[itemname=" + id + "]").find(".console-opt-title");
	if (isChecked) {
		consoleOptTitle.addClass("console-txt-open");
		$(showPanelObj).show();
	} else {
		consoleOptTitle.removeClass("console-txt-open");
		$(showPanelObj).hide();
	}
	itemBindSwitchNameForExtendAttr(id);
	return switchBtn;
}

//item绑定switch对象
function itemBindSwitchNameForExtendAttr(id) {
	$(".console-item[itemname=" + id + "]").attr("checkboxname", id + "SwBtn");
}

/* 设置'扩展属性'属性 */
var initExtendSetting = false;

function initExSetting() {
	if (window.modelManager) {
		$(".process_ext").show()
	}
	//如果不控制properties_frame overflowhidden  有些情况popbox会引起双滚动条
	parent.$("#properties_frame").contents().find("body").css("overflow", "hidden");
	//文档说明popbox
	var html = $(".ext-explanation-panel").html();
	var popboxW = $(window).width() * 0.8;
	$("#ext-explanation").popBox({
		pId:"properties_frame",
		trigger: 'click',
		//title: '说明',
		width: popboxW,
		height: 200,
		content: html
	});
	initExtendSetting = true;
	var extendSetting = getSettingJson();
	if (extendSetting) {
		$.each(extendSetting, function (i) {
			var key = extendSetting[i].key;
			var value = extendSetting[i].value;
			var desc = extendSetting[i].desc;
			addExSetting(key, value, desc);
		});
		if ((typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) || (typeof parent.isReadOnlyAppAuth != 'undefined' && parent.isReadOnlyAppAuth)) {
			$("#extendSetting .awsui-input").attr("disabled", "disabled");
			$(".oppanel a").remove();
		}
	}
}

function addExSetting(key, value, desc) {
	var max = 0;
	$("#extendSetting .console-item").find("textarea.awsui-input").each(function () {
		var indx = parseInt($(this).attr("indx"));
		if (indx > max) {
			max = indx;
		}
	});
	var textareaId = "textarea_" + (max + 1);
	var num = $(".ttr").length + 1;
	num = num ? num : 1;
	key = key ? key : "";
	value = value ? value : "";
	desc = desc ? desc : "";
	/*
	var html = "<tr class='ttr'><td>";
	html += num++ + "</td>";
	html += "<td><input type='text' name='key' class='txt' placeholder='" + 不重复的唯一标识 + "'/>";
	html += "<textarea name='value' class='txt textarea' placeholder='" + 属性值支持公式 + "'>" + value + "</textarea>";
	html += "<input style='width:95%;' class='txt' type='text' name='desc' placeholder='" + 描述信息 + "' /></td>";
	html += "<td><a href='#' onclick='removeExSetting(this);return false;'><img src='../commons/img/delete1_16.png' bordor='0'></a></td></tr>";
	*/
	var html = '<div class="console-item ttr">';
	html += '<div class="console-main" style="padding:0px;">';
	html += '<div class="awsui-col-sm-1 awsui-col-md-1 awsui-col-xs-1" style="height: 111px;line-height: 111px;text-align: center;">';
	html += num++;
	html += '</div>';
	html += '<div class="awsui-col-sm-11 awsui-col-md-11 awsui-col-xs-11">';
	html += '<div class="awsui-col-sm-11 awsui-col-md-11 awsui-col-xs-11 formpanel" style="width:97%">';
	html += "<input type='text' name='key' class='awsui-input' placeholder='" + 不重复的唯一标识 + "'/>";
	html += "<textarea name='value' class='awsui-input textarea' id='" + textareaId + "' indx='" + (max + 1) + "' placeholder='" + 属性值支持公式 + "'>" + value + "</textarea>";
	html += "<input class='awsui-input' type='text' name='desc' style='margin-top: 5px;' placeholder='" + 描述信息 + "' /></td>";
	html += "</div>";
	html += "<div class='awsui-col-sm-1 awsui-col-md-1 awsui-col-xs-1 oppanel' style='width:3%'>";
	html += "<a href='#' onclick='removeExSetting(this);return false;' class='remove-item-op'><i class='awsui-iconfont' style='color:red;'>&#58918;</i></a>";
	html += "</div>";
	html += '</div>';
	/*
	html += '<div class="awsui-col-sm-1 awsui-col-md-1 awsui-col-xs-1" style="text-align:center;">';
	html += "<a href='#' onclick='removeExSetting(this);return false;'><i class='awsui-iconfont' style='color:red;'>&#58918;</i></a>";
	html += '</div>';
	*/
	html += '</div>';
	html += '</div>';
	var tr = $(html), inputs = tr.find("input");
	inputs.eq(0).val(key);
	inputs.eq(1).val(desc);
	$("#extendSetting").append(tr);
	var contextData = {};
	contextData.data = [];
	contextData.appId = parent.$("#appId").val();
	contextData.processDefId = parent.$("#processDefId").val();
	var option = {
		height: 50,
		sid: $("#sid").val(),
		inDialog: true,
		defaultValue: value,
		contextData: contextData,
		targetWindow: parent,
		id: textareaId
	}
	$("#" + textareaId).awsFormula(option);
	$("#" + textareaId).next().addClass("formula_css2");
	bindEvent();
}

function bindEvent() {
	$('#extendSetting').find("textarea[name='value']").each(function () {
		// var clickevt = $(this).data("events").keydown;
		// var addE = false;
		// if (clickevt != null) {
		// 	$.each(clickevt, function () {
		// 		if (this.namespace == "killenter") {
		// 			addE = true;
		// 			return false;
		// 		}
		// 	})
		// }
		// if (!addE) {
		// 	$(this).on("keydown.killenter", function (event) {
		// 		var event = event || window.event;
		// 		if (event.keyCode == 13) {
		// 			return false;
		// 		}
		// 	});
		// }
	});
	$('.ttr').off('mouseenter').on('mouseenter', function (e) {
		$(this).find(".remove-item-op").show();
	});
	$('.ttr').off('mouseleave').on('mouseleave', function (e) {
		$(this).find(".remove-item-op").hide();
	});
}

function doRemoveExSetting(obj) {
	//$(obj).parent().parent("tr").remove();
	$(obj).parents(".ttr").remove();
	setExtendProperty();
}

function removeExSetting(obj) {
	var options = {
		title: 提示,
		content: 确认删除吗 + "？",
		onConfirm: function () {
			doRemoveExSetting(obj);
		}
	};
	$.confirm(options);
}

function buildJson() {
	var jsonStr = [];
	$(".ttr").each(function (i) {
		var key = $(this).find("[name='key']").val();
		var val = $(this).find("[name='value']").val();
		var desc = $(this).find("[name='desc']").val();
		if ($.trim(key) != "") {
			var obj = {
				key: key,
				value: val,
				desc: desc
			}
			jsonStr.push(obj);
		}
	});
	return jsonStr;
}

/* 扩展属性 */
function setExtendProperty() {
	var jsonStr = [];
	if (initExtendSetting) {
		jsonStr = buildJson();
	} else {
		jsonStr = getSettingJson();
	}
	if (jsonStr && jsonStr.length > 0) {
		$("#extendProperty").val(BASE64.encoder(JSON.stringify(jsonStr)));
	} else {
		$("#extendProperty").val("");
	}
	$("#IOBD").val($("#iobdShow").val());
	$("#IOR").val($("#iorShow").val());
	$("#IOS").val($("#iosShow").val());
	$("#IOC").val($("#iocShow").val());
}

function initExtendPropertyCombobox() {
	var w = $(".ext-select-parent-panel").width();
	var commonOpt = {
		width: w,
		height: 25,
		placeholder: 请选择分类,
		allowClear: true,
		disabled: ioxDisabled,
		filter: false,
		"language": {
			"noResults": function () {
				return 无数据;
			}
		}
	};
	commonOpt.data = iobdData;
	commonOpt.selectVal = iobd;
	$("#iobdShow").select2(commonOpt).val(iobd).trigger("change");
	commonOpt.data = iorData;
	commonOpt.selectVal = ior;
	$("#iorShow").select2(commonOpt).val(ior).trigger("change");
	commonOpt.data = iosData;
	commonOpt.selectVal = ios;
	$("#iosShow").select2(commonOpt).val(ios).trigger("change");
	commonOpt.data = iocData;
	commonOpt.selectVal = ioc;
	$("#iocShow").select2(commonOpt).val(ioc).trigger("change");
	initExSetting();
	$(".extendattr-select2-panel").off("click").on("click", function () {
		return false;
	});
	if (readonlyflag) {
		$("input").each(function () {
			if ($(this).hasClass('select2-hidden-accessible')) {
				$(this).addClass("disable").attr("disabled", "disabled")
				$(this).next().find(".select2-selection").off("keydown");
			}
		});
	}
}
