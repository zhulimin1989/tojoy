/**
 * add by zhangmeng
 * 2014-04-18 UI组件滑杆
 */
$(function(){
	 UIConfig.initConfigJson();
	 parent.$("#DisplayFrame").height(document.body.scrollHeight);
	 $($("#defaultStyle").next()).css("width",'97.5%');
});

/**
 * 每个UI组件必须实现的两个方法
 */
var UIConfig = {
	//获取UI组件的配置信息，由UI组件设置界面调用
	getConfigJson : function() {
		var data = this.configJson();
		return awsui.encode(data);
	},//初始化UI组件设置界面
	initConfigJson : function() {
		if (componentSetting != 0) {
			this.initForm();
		}
	},
	//初始化配置
	initForm : function() {
		var direction=componentSetting.direction;//水平h/垂直v
		var min=componentSetting.min;//最小值
		var max=componentSetting.max;//最大值
		var minIncrement=componentSetting.minIncrement;//最小移动量
		var unit=componentSetting.unit;//单位
		var unitColor  = componentSetting.unitColor;//单位颜色
		var unitFontsize  = componentSetting.unitFontsize;//单位颜色
		if (unit == undefined) {
			unit = "";
		}
		//var maxIncrement=componentSetting.maxIncrement;//最大移动量
		var defaultStyle=componentSetting.defaultStyle;//预设风格
		var customStyle=componentSetting.customStyle;//自定义风格
		var isEvent=componentSetting.isEvent;//消息事件
		$("#min").val(min);
		$("#max").val(max);
		$("#minIncrement").val(minIncrement);
		$("#unit").val(unit);
		$("#unitColor").val(unitColor?unitColor:"AAAAAA");
		$("#unitFontsize").val(unitFontsize?unitFontsize:"12");
		//$("#maxIncrement").val(maxIncrement);
		$("#defaultStyle").customSelect(defaultStyle);
		$("#customStyle").val(customStyle);
		$("input[name='direction'][value='"+direction+"']").check("option", "checked", true);
		$("#isEvent").check("option", "checked", isEvent);
	}, //数据源json
	configJson : function() {
	 	var data={};
	 	data.direction=$("input[name='direction']:checked").val();
	 	data.max=frmMain.max.value;
	 	data.min=frmMain.min.value;
	 	data.minIncrement=frmMain.minIncrement.value;
	 	data.unit=frmMain.unit.value;
	 	data.unitColor=frmMain.unitColor.value;
	 	data.unitFontsize=frmMain.unitFontsize.value;
	 	//data.maxIncrement=frmMain.maxIncrement.value;
	 	if($.trim(data.min).length==0){
			data.error=最小值不允许为空;
		  return data;
		}
	 	if($.trim(data.min).length>0&&!UIUtil.isNum(data.min)){
			data.error=最小值必须是数字类型;
		  return data;
		}
		if($.trim(data.max).length==0){
			data.error=最大值不允许为空;
		  return data;
		}
		if($.trim(data.max).length>0&&!UIUtil.isNum(data.max)){
			data.error=最大值必须是数字类型;
		  return data;
		}
		if(parseInt($.trim(data.max))<parseInt($.trim(data.min))){
			data.error=最大值不能小于最小值;
		  return data;
		}
		if($.trim(data.minIncrement).length>0&&!UIUtil.isNum(data.minIncrement)){
			data.error=最小移动量必须是数字类型;
		  return data;
		}
		if($.trim(data.unitFontsize).length>0&&!UIUtil.isNum(data.unitFontsize)){
			data.error=单位字体大小必须是数字类型;
		  return data;
		}
		//if($.trim(data.maxIncrement).length>0&&!UIUtil.isNum(data.maxIncrement)){
		//	data.error="[最大移动量]必须是数字类型";
		//  return data;
		//}
		//if($.trim(data.maxIncrement)<$.trim(data.minIncrement)){
		//	data.error="[最大移动量]不能小于[最小移动量]";
		 // return data;
		//}
		if(parseInt($.trim(data.minIncrement))>(parseInt($.trim(data.max))-parseInt($.trim(data.min)))){
			data.error=最小移动量不能大于最大值与最小值之间的间值;
		  return data;
		}
	 	if($("#defaultStyle").val()==null){
	 		data.defaultStyle="../commons/js/jquery/scripts/ui/slider/css/luna/luna.css";
	 	}else{
	 	 data.defaultStyle=$("#defaultStyle").val();                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     
	 	}
	 	data.customStyle=frmMain.customStyle.value;
	 	data.isEvent=$("#isEvent").prop("checked");
	 	return data;
	 }
};



