/**
 * ui组件关联流程任务
 * author zhangmeng 
 * date 2014-4-24
 */
$(document).ready(function() {
	UIConfig.initConfigJson();
});

/**
 * 每个UI组件必须实现的两个方法
 */
var UIConfig = {
	//获取UI组件的配置信息，由UI组件设置界面调用
	getConfigJson : function() {
		var data = {};
		return awsui.encode(data);
	},
	//初始化UI组件设置界面
	initConfigJson : function() {
	}
};



