/**
 * add by zhangmeng
 * 2014-04-18 UI组件星级打分
 */
$(function(){
	UIConfig.initConfigJson();
});

/**
 * 每个UI组件必须实现的两个方法
 */
var UIConfig = {
	//获取UI组件的配置信息，由UI组件设置界面调用
	getConfigJson : function() {
		var data ={};
		data.isShowScore=$("input[name='isShowScore']:checked").val()==1?true:false;
		data.starScore=$("input[name='starScore']:checked").val();
		data.starCount=frmMain.starCount.value;
		if(data.starCount==""||data.starCount==null){
			data.starCount=5;
		}
		return awsui.encode(data);
	},
	//初始化UI组件设置界面
	initConfigJson : function() {
		if(componentSetting.starCount){
		  this.initForm();
		}
	},
	initForm:function(){
		var isShowScore=componentSetting.isShowScore==true?1:0;;
		var starScore=componentSetting.starScore;
		var starCount=componentSetting.starCount;
		$("input[name='starScore'][value='"+starScore+"']").check("option", "checked", true);
		$("#starCount").customSelect(starCount);
		$("input[name='isShowScore'][value='"+isShowScore+"']").check("option", "checked", true);
	}
};



