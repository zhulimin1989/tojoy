/**
 * ui组件关联流程任务
 * author zhangmeng 
 * date 2014-4-24
 */
$(document).ready(function() {
	parent.$("#DisplayFrame").height(390);
	$("#dict").select2({
		templateResult: function (item) {
			var $result = $("<span >" + item.imgs + item.text + "</span>");
			return $result;
		},
		width: "100%",
		placeholder: "请选择",
		allowClear: true,
		data: dictList
	});
	$("#dict").val("").trigger("change");
	UIConfig.initConfigJson();
});

/**
 * 每个UI组件必须实现的两个方法
 */
var UIConfig = {
	//获取UI组件的配置信息，由UI组件设置界面调用
	getConfigJson : function() {
		var data = {};
		data.versionId = $("#versionId").val();
		data.ccTask = $("#ccTask").prop("checked");
		var dictData = $("#dict").select2("data")[0];
		if (dictData) {
			data.dict = {
				fileName: dictData.id,
				categoryName: dictData.categoryName,
				sourceAppId: dictData.sourceAppId
			}
		}
		return awsui.encode(data);
	},
	//初始化UI组件设置界面
	initConfigJson : function() {
		$("#versionId").val(componentSetting.versionId);
		if(componentSetting.ccTask == true){
			$("#ccTask").check("option","checked",true);
		}
		if (componentSetting.dict) {
			$("#dict").val(componentSetting.dict.fileName).trigger("change");
		}
	}
};



