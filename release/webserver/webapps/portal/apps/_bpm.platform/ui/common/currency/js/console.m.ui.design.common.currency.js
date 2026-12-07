$(document).ready(function() {
	UIConfig.initConfigJson();
	$($("#currencySymbol").next()).css("width",'97.5%');
});
var UIConfig = {
	getConfigJson : function() {
		var formInputArray = document.getElementById('frmMain').elements;
		var isClearAllCurrency = $("#isClearAllCurrency").prop("checked");
		var configJson = UIUtil.getJsonStr(formInputArray);
		if ($('#currencySymbol').val() == 'other') {
			var value = $("#symbol").val();
			if(value.trim().length == ""){
				configJson=awsui.decode(configJson);
				configJson.error = "[货币符号]不允许为空";
				return awsui.encode(configJson);
			}
		}
		configJson = eval('('+configJson+')');
		configJson.isClearAllCurrency = isClearAllCurrency;
		configJson = JSON.stringify(configJson);
		return configJson;
	},
	initConfigJson : function() {
		this.initForm();
	},
	initForm : function() {
		$("#symbolTr").hide();
		//货币类型更改
		$('#currencySymbol').change(function() {
			if ($('#currencySymbol').val() == 'other') {
				$("#symbolTr").show();
				parent.$("#DisplayFrame").height(220);
			} else {
				$("#symbolTr").hide();
				$("#symbol").val("");
			}
		}); 
		if (componentSetting!="0") {
			parent.$("#DisplayFrame").height(220);
			var isClearAllCurrency = componentSetting.isClearAllCurrency;
			if(isClearAllCurrency==undefined){
				isClearAllCurrency = true;
			}
			$("#isClearAllCurrency").check("option","checked", isClearAllCurrency);
			$("#placeholder").val(componentSetting.placeholder);
			var isShowZero = componentSetting.isShowZero;
			if (isShowZero == 1) {
				$("#chk1").check("option", "checked", true);
			} else {
				$("#chk0").check("option", "checked", true);
			}
			var value = componentSetting.symbol;
			var currencySymbolValue = componentSetting.currencySymbol;
			$("#currencySymbol").customSelect(currencySymbolValue);
			if ($('#currencySymbol').val() == 'other') {
				$("#symbolTr").show();
				parent.$("#DisplayFrame").height(220);
			} else {
				$("#symbolTr").hide();
				$("#symbol").val("");
			}
			$("#symbol").val(value);
		}
		

	}
}; 