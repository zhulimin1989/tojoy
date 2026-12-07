$(document).ready(function () {
	UIConfig.initConfigJson();
});
/**
 * 每个UI组件必须实现的两个方法
 */
var UIConfig = {
	//获取UI组件的配置信息，由UI组件设置界面调用
	getConfigJson: function () {
		var data = {};
		var value = $("#formItemId").val().split("|");
		data.formItemId = value[0];
		data.boTitle = value[1];
		return awsui.encode(data);
	},
	//初始化UI组件设置界面
	initConfigJson: function () {
		//初始化配置表单
		if (componentSetting.formItemId) {
			$("#formItemId").customSelect(componentSetting.formItemId + "|" + componentSetting.boTitle);
		}
	}
};
