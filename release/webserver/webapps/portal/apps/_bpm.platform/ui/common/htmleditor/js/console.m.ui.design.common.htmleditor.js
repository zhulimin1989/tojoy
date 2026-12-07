/**
 * add by zhangmeng
 * 2014-04-18 UI组件HTML排版
 */

$(function(){
	UIConfig.initConfigJson();
	var contextData = {};
	var formulaData = [];
	formulaData.push("BO_" + parent.parent.boDefId);
	contextData.data = formulaData;
    try {
        contextData.appId = parent.parent.$("#appId").val();
    } catch (e) {
        contextData.appId = parent.parent.settingParam.appId;
    }
	var options = {
			sid: $("#sid").val(),
			inDialog: true,
			defaultValue: $("#waterMarkFlag").val(),
			contextData: contextData,
		targetWindow: parent.parent.parent,
		id: "waterMarkFlag"
	}
	$("#waterMarkFlag").awsFormula(options);
	//处理火狐浏览器兼容问题
	 if($.browser.isFirefox){
		parent.$("#DisplayFrame").height(parent.window.innerHeight - 140);
	}else{
		parent.$("#DisplayFrame").height(parent.window.innerHeight - 135);
	}
});

/**
 * 每个UI组件必须实现的两个方法
 */
var UIConfig = {
	//获取UI组件的配置信息，由UI组件设置界面调用
	getConfigJson : function() {
		var data = {};
		data.htmlHeight=$.trim(frmMain.htmHeight.value);
		data.htmlWidth=$.trim(frmMain.htmlWidth.value);
		if($.trim(data.htmlHeight).length>0&&!UIUtil.isNum(data.htmlHeight)){
			data.error=高度必须是数字类型;
		  return awsui.encode(data);
		}
		if($.trim(data.htmlWidth).length>0 && !UIUtil.isNum(data.htmlWidth) && data.htmlWidth.indexOf("%")<0){
			data.error = 宽度必须是数字类型或者百分比;
			return awsui.encode(data);
		}
		data.isAdvance= $("#isAdvance").prop("checked");
		data.isPasteplain= $("#isPasteplain").prop("checked");
		data.waterMarkFlag = $.trim(frmMain.waterMarkFlag.value);
		data.compressFlag = $.trim(frmMain.compressFlag.value);
        data.isSupportUpFile = $("#isSupportUpFile").prop("checked");
        data.isSupportUpImg = $("#isSupportUpImg").prop("checked");
        data.isWaterMark = $("#isWaterMark").prop("checked");
        data.isCompress = $("#isCompress").prop("checked");

		return awsui.encode(data);
	},
	//初始化UI组件设置界面
	initConfigJson : function() {
		//初始化配置表单
		if(componentSetting!="0"){
		  this.initForm();
		}
	},
	initForm:function(){
		var htmlHeight=componentSetting.htmlHeight;
		var htmlWidth=componentSetting.htmlWidth;
		var isAdvance=componentSetting.isAdvance;
		var isPasteplain=componentSetting.isPasteplain;
		var compressFlag = componentSetting.compressFlag;
		var waterMarkFlag=componentSetting.waterMarkFlag;
		if(isAdvance){
			$("#isAdvance").check("option", "checked", true);
		}
		if(isPasteplain){
			$("#isPasteplain").check("option", "checked", true);
		}
		if (componentSetting.isSupportUpFile === false) {
			$("#isSupportUpFile").check("option", "checked", false);
        }
		if (componentSetting.isSupportUpImg === false) {
			$("#isSupportUpImg").check("option", "checked", false);
        }
		if (componentSetting.isWaterMark === false) {
			$("#isWaterMark").check("option", "checked", false);
        }
		if (componentSetting.isCompress === false) {
			$("#isCompress").check("option", "checked", false);
        }
		$("#htmHeight").val(htmlHeight);
		$("#htmlWidth").val(htmlWidth);
		$("#waterMarkFlag").val(waterMarkFlag);
		$("#compressFlag").val(compressFlag);
	}
};



