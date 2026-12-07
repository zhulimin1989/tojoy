$(document).ready(function() {
	UIConfig.initConfigJson();
	parent.$("#DisplayFrame").height(document.body.scrollHeight);
});

/**
 * 每个UI组件必须实现的两个方法
 */
var UIConfig = {
	// 获取UI组件的配置信息，由UI组件设置界面调用
	getConfigJson : function() {
		var data = {};
		data.config = $("#config").val();
		return awsui.encode(data);
	},
	// 初始化UI组件设置界面
	initConfigJson : function() {
		// 初始化配置表单
		if (componentSetting.search && componentSetting.search == "1") {
			this.initForm();
		} else {
			$("#placeholder").val(componentSetting.placeholder);
			$("#config").val(componentSetting.config);
			parent.$("#DisplayFrame").height(document.body.scrollHeight);
		}
	},
	// 初始化配置表单
	initForm : function() {
	}
};
