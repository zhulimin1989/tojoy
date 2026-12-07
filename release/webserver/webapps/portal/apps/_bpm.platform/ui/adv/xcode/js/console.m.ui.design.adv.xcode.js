/**
 * ui组件条形/二维码
 * author zhangmeng
 * date 2014-4-24
 */
$(document).ready(function () {
	$("#code0").on("ifClicked", function () {
		UIConfig.isSetCascade(0);
		$(".bcodeTr").show();
	});
	$("#code1").on("ifClicked", function () {
		UIConfig.isSetCascade(1);
		$(".bcodeTr").hide();
	});
	$("#code0").on("ifChanged", function () {
		parent.$("#DisplayFrame").height($(".frmMainXcode").height());
	});
	$("#code1").on("ifChanged", function () {
		parent.$("#DisplayFrame").height($(".frmMainXcode").height()+33);
	});

	UIConfig.initConfigJson();
	var contextData = {};
	var formulaData = [];
	formulaData.push("BO_" + parent.parent.boDefId);
	formulaData.push("APP");
	contextData.data = formulaData;
    try {
        contextData.appId = parent.parent.$("#appId").val();
    } catch (e) {
        contextData.appId = parent.parent.settingParam.appId;
    }
	var option = {
		sid: parent.$("input[name=sid]").val(),
		inDialog: true,
		defaultValue: $("#bCodeInfo").val(),
		contextData: contextData,
		targetWindow: parent.parent.parent,
		id: "bCodeInfo"
	}
	$("#bCodeInfo").awsFormula(option);
	var qrCodeOption = option;
	qrCodeOption.id = "qrCodeInfo";
	qrCodeOption.defaultValue = $("#qrCodeInfo").val();
	$("#qrCodeInfo").awsFormula(qrCodeOption);
	$("#bCodeInfo").css("width", "97.7%");
	$("#qrCodeInfo").css("width", "100%");
	parent.$("#DisplayFrame").height($(".frmMainXcode").height());
	$("#showType0").on("ifClicked", function () {
		UIConfig.isSetShowType(0);
	});
	$("#showType1").on("ifClicked", function () {
		UIConfig.isSetShowType(1);
	});
	$("#showType2").on("ifClicked", function () {
		UIConfig.isSetShowType(2);
	});
});
/**
 * 每个UI组件必须实现的两个方法
 */
var UIConfig = {
	//获取UI组件的配置信息，由UI组件设置界面调用
	getConfigJson: function () {
		var data = this.configJson();
		return awsui.encode(data);
	},
	//初始化UI组件设置界面
	initConfigJson: function () {

		//初始化配置表单
		if (componentSetting.codeType) {
			this.initForm();
		} else {
			$('.barcode').show();
			$('.xcode').hide();
		}
	},
	//初始化配置表单
	initForm: function () {
		var codeInfo = componentSetting.codeInfo;
		var codeType = componentSetting.codeType;
		$("input[name=gridShowType][value=" + componentSetting.gridShowType + "]").check("option", "checked", true);
		$("input[name=code][value=" + codeType + "]").check("option", "checked", true);
		if (codeType == "bCode") {
			$("#barWidth").val(componentSetting.width);
			$("#bCodeInfo").val(codeInfo);
			$('#bc').show();
			$('#qr').hide();
			$('.barcode').show();
			$('.xcode').hide();
			var showMsgDesc = componentSetting.showMsgDec;
			if (componentSetting.showMsgDec != undefined) {
				var showTypeVal = "0";
				if (showMsgDesc) {
					showTypeVal = 0;
					UIConfig.isSetShowType(0);
				} else if (!showMsgDesc) {
					showTypeVal = 1;
					UIConfig.isSetShowType(1);
				} else {
					showTypeVal = 2;
					UIConfig.isSetShowType(2);
				}
				$("input[name=showType][value=" + showTypeVal + "]").check("option", "checked", true);
			} else {
				//showMsgDec 是2019年8月份加的  兼容这之前的属性
				var showTypeVal = "0"
				UIConfig.isSetShowType(0);
				$("input[name=showType][value=" + showTypeVal + "]").check("option", "checked", true);
			}
			if (componentSetting.showType != undefined && componentSetting.positionType != undefined && componentSetting.copyType != undefined) {
				//兼容码位置 复制 显示方式的属性
				var showType = componentSetting.showType;
				UIConfig.isSetShowType(showType);
				var positionType = componentSetting.positionType;
				var copyType = componentSetting.copyType;
				$("input[name=showType][value=" + showType + "]").check("option", "checked", true);//显示类型
				$("input[name=positionType][value=" + positionType + "]").check("option", "checked", true);//显示位置
				$("input[name=copyType][value=" + copyType + "]").check("option", "checked", true);//是否允许复制
			}
			parent.$("#DisplayFrame").height(parent.window.innerHeight - 200);
		} else {
			$("#width").val(componentSetting.width);
			$("#height").val(componentSetting.height);
			$("#qrCodeInfo").val(codeInfo);
			$(".bcodeTr").hide();
			$('#qr').show();
			$('.barcode').hide();
			$('.xcode').show();
			$('#bc').hide();
			parent.$("#DisplayFrame").height($(".frmMainXcode").height() + 100);
		}
	},
	//控制键盘参考“是”“否” 选中
	isSetCascade: function (val) {
		if (val == '1') {
			$('#qr').show();
			$('.barcode').hide();
			$('.xcode').show();
			$('#bc').hide();
			parent.$("#DisplayFrame").height($(".frmMainXcode").height() + 100);
		} else {
			$('#bc').show();
			$('#qr').hide();
			$('.barcode').show();
			$('.xcode').hide();
		}
	},
	isSetShowType: function (val) {
		if (val == '0') {
			$(".showType0Tr").show();
		} else {
			$(".showType0Tr").hide();
		}
	},
	//数据源json
	configJson: function () {
		var data = {};
		var code = $("input[name=code]:checked").val();
		data.gridShowType = $("input[name=gridShowType]:checked").val();
		if (code == "bCode") {
			data.width = $("#barWidth").val();
			data.codeType = "bCode";
			data.codeInfo = $("#bCodeInfo").val();
			//data.showMsgDec = $("input#showMsgDec").prop("checked");
			data.showType = $("input[name=showType]:checked").val();
			data.positionType = $("input[name=positionType]:checked").val();
			data.copyType = $("input[name=copyType]:checked").val();
		} else {
			data.width = $("#width").val();
			data.height = $("#height").val();
			data.codeType = "qrCode";
			data.codeInfo = $("#qrCodeInfo").val();
			if (!UIUtil.isNum(data.height)) {
				data.error = "[高度]必须是数字类型";
				return data;
			}
		}
		if (!UIUtil.isNum(data.width)) {
			data.error = "[宽度]必须是数字类型";
			return data;
		}
		if ($.trim(data.codeInfo).length == "") {
			data.error = "[配置信息]不允许为空";
			return data;
		}
		if (/.*[\u4e00-\u9fa5]+.*$/.test(data.codeInfo)) {
			data.error = "[配置信息]不允许包含中文";
			return data;
		}
		return data;
	}
};



