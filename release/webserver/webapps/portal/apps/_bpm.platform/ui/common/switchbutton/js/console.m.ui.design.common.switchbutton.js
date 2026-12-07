/**
 * 开关
 * author fulp
 * 2014-12-06
 */
$(document).ready(function() {
	$('.awsui-numberbox-arrow').remove();
	$('.awsui-numberbox-arrow').empty();
	$("#fontSize").numberbox({
		defaultValue : 13,
		uplength : 1,
		min : 12,
		max : 18
	});
	$("#fontSize").height(28);

	//parent.$("#DisplayFrame").css("height", "395px");
	parent.$("#DisplayFrame").height(document.body.scrollHeight + 80);
	$("#chk0").on("ifClicked", function() {
		UIConfig.isSetCascade('0');
	});
	$("#chk1").on("ifClicked", function() {
		UIConfig.isSetCascade('1');
	});
	$("input[name='storeflag']").on("ifClicked", function() {
		if ($(this).val() == "2") {
			$("#customValTR").show();
		} else {
			$("#customValTR").hide();
		}
		parent.$("#DisplayFrame").height(document.body.scrollHeight);
	});
	UIConfig.initConfigJson();
});
/**
 * 每个UI组件必须实现的两个方法
 */
var UIConfig = {
	//获取UI组件的配置信息，由UI组件设置界面调用
	getConfigJson : function() {
		//数据源json
		var data = {};
		var showtextType = $("#chk0").prop("checked") ? "0" : "1";
		if (showtextType == "0") {
			if (frmMain.onText.value.trim().length == 0) {
				data.error = 开文字不允许为空;
			}
			if (frmMain.onText.value.trim().length > 0 && frmMain.offText.value.trim().length == 0) {//验证
				data.error = 关文字不允许为空;
			}
		}
		if (showtextType == "0") {
			data.dataType = "yesflag";
			data.onText = frmMain.onText.value;
			//开文字
			data.offText = frmMain.offText.value;
			//关文字
		} else {
			data.dataType = "noflag";
		}
		if (frmMain.switchWidth.value.trim().length == 0) {
			data.error = 宽度不允许为空;
		}
		if (frmMain.switchHeight.value.trim().length == 0) {//验证
			data.error = 高度不允许为空;
		}
		data.switchWidth = frmMain.switchWidth.value;//宽度
		data.switchHeight = frmMain.switchHeight.value;//高度
		data.Color = frmMain.Color.value;//开背景色
		data.secondColor = frmMain.secondColor.value;//关背景色
		data.jackColor = frmMain.jackColor.value;//开关颜色
		data.onColor = frmMain.onColor.value;//开字体颜色
		data.offColor = frmMain.offColor.value;//关字体颜色
		data.fontSize = frmMain.fontSize.value;//字体大小

		var storeflag = -1;
		$("input[name='storeflag']").each(function(){
			if ($(this).prop("checked")) {
				storeflag = $(this).val();
			}
			if ($(this).val() == "2" && $(this).prop("checked")) {
				var customVal = $("#customVal").val();
				if (customVal == "") {
					data.error = 自定义值不允许为空;
				} else {
					if (customVal.indexOf("|") == -1) {
						data.error = 自定义值需要设置两个值;
					}
					data.customVal = customVal;
				}
			}
		});
		data.storeFlag = storeflag;
		return awsui.encode(data);
	},
	//初始化UI组件设置界面
	initConfigJson : function() {
		if (componentSetting.dataType) {
			this.initForm();
		}
	},
	//初始化配置
	initForm : function() {
		if (componentSetting.dataType != undefined) {
			if (componentSetting.dataType == "yesflag") {
				UIConfig.isSetCascade("0");
				$("#chk0").check("option", "checked", true);
			} else if (componentSetting.dataType == "noflag") {
				UIConfig.isSetCascade("1");
				$("#chk1").check("option", "checked", true);
			}
		}

		$("#customValTR").hide();
		if (componentSetting.storeFlag != undefined) {
			if (componentSetting.storeFlag == "0") {
				$("#check0").check("option", "checked", true);
				$("#check1").check("option", "checked", false);
				$("#check2").check("option", "checked", false);
			} else if (componentSetting.storeFlag == "1") {
				$("#check0").check("option", "checked", false);
				$("#check1").check("option", "checked", true);
				$("#check2").check("option", "checked", false);
			} else if (componentSetting.storeFlag == "2") {
				$("#check0").check("option", "checked", false);
				$("#check1").check("option", "checked", false);
				$("#check2").check("option", "checked", true);
				$("#customValTR").show();
				var customVal = "";
				if (componentSetting.customVal) {
					customVal = componentSetting.customVal;
				}
				$("#customVal").val(customVal);
			}
		}

		var onText = componentSetting.onText;
		var offText = componentSetting.offText;
		if (onText != undefined) {
			$("#onText").val(onText);
		}
		if (offText != undefined) {
			$("#offText").val(offText);
		}
		var switchWidth = componentSetting.switchWidth;
		var switchHeight = componentSetting.switchHeight;
		var Color = componentSetting.Color;
		var secondColor = componentSetting.secondColor;
		var onColor = componentSetting.onColor;
		var offColor = componentSetting.offColor;
		var jackColor = componentSetting.jackColor;
		var fontSize = componentSetting.fontSize;
		if (fontSize == undefined || fontSize == "") {
			fontSize = 13;
		}
		if (switchWidth != undefined) {
			$("#switchWidth").val(switchWidth);
		}
		if (switchHeight != undefined) {
			$("#switchHeight").val(switchHeight);
		}
		$("#Color").val(Color);
		$("#secondColor").val(secondColor);
		$("#onColor").val(onColor);
		$("#offColor").val(offColor);
		$("#jackColor").val(jackColor);
		$("#fontSize").val(fontSize);

		if (Color == undefined || Color == "") {
			$("#Color").css("background-color", "#64bd63");
		} else {
			$("#Color").css("background-color", "#" + Color);
		}
		if (secondColor == undefined || secondColor == "") {
			$("#secondColor").css("background-color", "#dfdfdf");
		} else {
			$("#secondColor").css("background-color", "#" + secondColor);
		}
		if (onColor == undefined || onColor == "") {
			$("#onColor").css("background-color", "#6b6e6e");
		} else {
			$("#onColor").css("background-color", "#" + onColor);
		}
		if (offColor == undefined || offColor == "") {
			$("#offColor").css("background-color", "#7a7a7a");
		} else {
			$("#offColor").css("background-color", "#" + offColor);
		}
		if (jackColor == undefined || jackColor == "") {
			$("#jackColor").css("background-color", "#ffffff");
		} else {
			$("#jackColor").css("background-color", "#" + jackColor);
		}
	},
	//被动级联配置
	isSetCascade : function(val) {
		if (val == '0') {
			//显示文字　　是
			$("#switchtext").show();
		} else if (val == '1') {
			//显示文字　否
			$("#switchtext").hide();
		}
		//parent.$("#DisplayFrame").css("height", "395px");
		parent.$("#DisplayFrame").height(document.body.scrollHeight);
	}
};
