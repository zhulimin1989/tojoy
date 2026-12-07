/**
 * add by zhangmeng
 * 2014-04-12 UI组件日期
 */
$(function() {
	UIConfig.initConfigJson();
	parent.$("#DisplayFrame").height(document.body.scrollHeight+55);
	if(parent.$("#tooltip").length == 0){ // 适配单独出现的场景，如基础字典
		$("body").css("padding","10px");
	}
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
		//初始化配置表单
		if (componentSetting.search && componentSetting.search == "1") {
			this.initForm();
		}else{
			$("#placeholder").val(componentSetting.placeholder);
			$("#minDate").val(componentSetting.minDate);
			$("#maxDate").val(componentSetting.maxDate);
			$("input[value='" + componentSetting.showtype + "']").check("option", "checked", true);
			if(componentSetting.showDayOfWeek == "true"){
				$("#showDayOfWeek").check("option", "checked", true);
				$("#dwfmtTr").show();
				$("#dwfmt").val(componentSetting.dwfmt);
			}
			$("#advSetting").val(componentSetting.advSetting);
		}
		$("#showDayOfWeek").on("ifChanged",function(){
			if($(this).prop("checked")){
				$("#dwfmtTr").show();
			} else {
				$("#dwfmtTr").hide();
			}
		});
	},
	initForm : function() {
	},
	configJson : function() {
		var data = {};
		data.placeholder = $("#placeholder").val();
		data.minDate = $("#minDate").val();
		data.maxDate = $("#maxDate").val();
		data.showtype = $("input[name='showtype']:checked").val();
		data.advSetting = $("#advSetting").val();
		data.showDayOfWeek = $("#showDayOfWeek").prop("checked")+"";
		data.dwfmt = $("#dwfmt").val();
		if(data.showDayOfWeek == "true" && !data.dwfmt){
			data.error = 星期格式不允许为空;
		}
		return data;
	}
};

