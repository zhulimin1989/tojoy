/**
 * ui组件图片标识
 * author zhangmeng 
 * date 2014-4-24
 */
$(document).ready(function() {
	    parent.$("#DisplayFrame").height(document.body.scrollHeight);
		UIConfig.initConfigJson();
	});

/**
 * 每个UI组件必须实现的两个方法
 */
var UIConfig = {
	//获取UI组件的配置信息，由UI组件设置界面调用
	getConfigJson : function() {
		var data = this.configJson();
		return awsui.encode(data);
	},
	//初始化UI组件设置界面
	initConfigJson : function() {
		if(componentSetting.BOAC){
		  this.initForm();
		}
	},
	//初始化配置表单
	initForm:function(){
	},
	 //数据源json
	 configJson : function() {
		var data = {};
		
		return data;
	}
};



