/**
 * number UI数字
 * add by zhangmeng
 */
$(document).ready(function () {
	UIConfig.initConfigJson();
	UIConfig.initSetCascade();
	parent.$("#DisplayFrame").height(170);
});
var UIConfig = {
	getConfigJson: function () {
		var data = {};
		data.isShowZero = $("input[name='isShowZero']:checked").val();
		data.placeholder = $("#placeholder").val();
		data.isClearAll = $("#isClearAll").prop("checked");
		data.autoZero = $("#autoZero").prop("checked");
		data.scientificCounting = $("#scientificCounting").prop("checked");
		if(data.scientificCounting){
			data.keepDecimal = $("#keepDecimal").val();
			if(!/^\d+$/.test(data.keepDecimal)){
				$.simpleAlert("[保留小数位]请输入正整数")
				return false;
			}
		}
		return awsui.encode(data);
	},
	//初始化UI组件设置界面
	initConfigJson: function () {
		//初始化配置表单
		if (componentSetting != "0") {
			this.initForm();
		}
	},
	//初始化配置表单
	initForm: function () {
		$("#placeholder").val(componentSetting.placeholder);
		var isShowZero = componentSetting.isShowZero;
		if (isShowZero == 1) {
			$("#chk1").check("option", "checked", true);
		} else {
			$("#chk0").check("option", "checked", true);
		}
		if (componentSetting.autoZero == false) {
			$("#autoZero").check("option", "checked", false);
		}
		var isClearAll = componentSetting.isClearAll;
		if (isClearAll == undefined) {
			isClearAll = true;
		}
		$("#isClearAll").check("option", "checked", isClearAll);
		if(componentSetting.scientificCounting){
			$("#scientificCounting").check("option", "checked", true);
			$("td[name=\"scientificCountingK\"]").show();
		}
		if(componentSetting.keepDecimal != null){
			$("#keepDecimal").val(componentSetting.keepDecimal);
		}else{
			$("#keepDecimal").val(1); //默认1
		}
		$("#scientificCounting").on("ifClicked", function () {
			if ($(this).prop("checked")) {
				$("td[name=\"scientificCountingK\"]").hide();
			} else {
				$("td[name=\"scientificCountingK\"]").show();
			}
		});
	},
	initSetCascade: function () {
		var availableTags = [{
			label: "%",
			value: "%"
		}, {
			label: "px",
			value: "px"
		}, {
			label: "m",
			value: "m"
		}];
		$("#symbol").combobox({
			width: 320,
			multiple: false,
			listHeight: 120,
			editable: true,
			source: availableTags
		});
	}
}; 