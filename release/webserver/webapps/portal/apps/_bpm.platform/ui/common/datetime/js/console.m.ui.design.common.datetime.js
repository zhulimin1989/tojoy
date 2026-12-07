/**
 * add by zhangmeng
 * 2014-04-21 日期时间组件
 */
$(function() {
	UIConfig.initConfigJson();
	parent.$("#DisplayFrame").height(document.body.scrollHeight+35);
	$("input[value='seconds']").on("ifChecked",function(){
		$("input[value='minutes']").check("option", "checked", true);
	});
	$("input[value='minutes']").on("ifUnchecked",function(){
		$("input[value='seconds']").check("option", "checked", false);
	});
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
			var dateFmt = componentSetting.dateFmt;
			if(dateFmt == "yyyy-MM-dd HH"){
				$("input[name='fmt']").check("option", "checked", false);
			}else if(dateFmt == "yyyy-MM-dd HH:mm"){
				$("input[value='seconds']").check("option", "checked", false);
			}
			$("#advSetting").val(componentSetting.advSetting);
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
	// 数据源json
	configJson : function() {
		var data = {};
		data.placeholder = $("#placeholder").val();
		data.minDate = $("#minDate").val();
		data.maxDate = $("#maxDate").val();
		data.showtype = $("input[name='showtype']:checked").val();
		data.advSetting = $("#advSetting").val();
		if($("input[value='seconds']").prop("checked")){
			data.dateFmt = "yyyy-MM-dd HH:mm:ss";
		} else if ($("input[value='minutes']").prop("checked")){
			data.dateFmt = "yyyy-MM-dd HH:mm";
		} else {
			data.dateFmt = "yyyy-MM-dd HH";
		}
		data.showDayOfWeek = $("#showDayOfWeek").prop("checked")+"";
		data.dwfmt = $("#dwfmt").val();
		if(data.showDayOfWeek == "true" && !data.dwfmt){
			data.error = 星期格式不允许为空;
		}
		return data;
	}
};
