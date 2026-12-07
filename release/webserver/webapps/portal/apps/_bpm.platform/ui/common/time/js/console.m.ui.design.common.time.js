/**
 * add by zhangmeng
 * 2014-04-18 UI组件时间组件
 */
$(function() {
	UIConfig.initConfigJson();
	$("input[value='seconds']").on("ifChecked",function(){
		$("input[value='minutes']").check("option", "checked", true);
	});
	$("input[value='minutes']").on("ifUnchecked",function(){
		$("input[value='seconds']").check("option", "checked", false);
	});
});

/**
 * 每个UI组件必须实现的两个方法
 */
var UIConfig = {
	//获取UI组件的配置信息，由UI组件设置界面调用
	getConfigJson : function() {
		var configJson = this.configJson();
		return awsui.encode(configJson);
	},
	//初始化UI组件设置界面
	initConfigJson : function() {
		if (componentSetting) {
			$("#placeholder").val(componentSetting.placeholder);
			var dateFmt = componentSetting.dateFmt;
			if(dateFmt == "HH"){
				$("input[name='fmt']").check("option", "checked", false);
			}else if(dateFmt == "HH:mm"){
				$("input[value='seconds']").check("option", "checked", false);
			}
		}
	},
	// 数据源json
	configJson : function() {
		var data = {};
		data.placeholder = $("#placeholder").val();
		if($("input[value='seconds']").prop("checked")){
			data.dateFmt = "HH:mm:ss";
		} else if ($("input[value='minutes']").prop("checked")){
			data.dateFmt = "HH:mm";
		} else {
			data.dateFmt = "HH";
		}
		return data;
	}
};

