/**
 * 外链填单JS
 */
$(document).ready(function() {
	ShareLinkUtil.initShareLinkData(linkData,0);
	
	
	initAdvancedParams();
	
	initSwitchButton();
	
});
function initAdvancedParams() {
	for(var i=0;i<2;i++){
		addUpdateFieldsEvent();
	}
}
function initSwitchButton() {
	var executionModeSwitch = $("#autoSubmit").switchButton({
		showtextflag : true,//显示文字
		color : '#5FB878',//开背景色
		secondaryColor : '#f5f5f5',//关背景色
		jackColor : '#FFFFFF',//按钮色
		onColor : '#fff', //开字体颜色
		offColor : '#949494',//关字体颜色
		ontext : "",//开显示文字
		offtext : "",//关显示文字
		swwidth : 60,//宽度
		swheight : 20,//高度
		fontSize : 12
	});
	var executionModeSwitch1 = $("#fillFormByPassword").switchButton({
		showtextflag : true,//显示文字
		color : '#5FB878',//开背景色
		secondaryColor : '#f5f5f5',//关背景色
		jackColor : '#FFFFFF',//按钮色
		onColor : '#fff', //开字体颜色
		offColor : '#949494',//关字体颜色
		ontext : "",//开显示文字
		offtext : "",//关显示文字
		swwidth : 60,//宽度
		swheight : 20,//高度
		fontSize : 12
	});
	var executionModeSwitch2 = $("#submitByLimitTime").switchButton({
		showtextflag : true,//显示文字
		color : '#5FB878',//开背景色
		secondaryColor : '#f5f5f5',//关背景色
		jackColor : '#FFFFFF',//按钮色
		onColor : '#fff', //开字体颜色
		offColor : '#949494',//关字体颜色
		ontext : "",//开显示文字
		offtext : "",//关显示文字
		swwidth : 60,//宽度
		swheight : 20,//高度
		fontSize : 12
	});
}

/**
 * 添加强制更新规则
 */
function addUpdateFieldsEvent() {
	var container = $('.field_items');
	var count = container.find(".field_item").length;
	if(count>20){
		$.simpleAlert("最多不能超过20个","info");
		return false;
	}
	var item = $('<div class="awsui-input-group field_item">');
	var col_1 = $('<span class="awsui-col-md-5 awsui-col-sm-5 awsui-col-xs-5"></span>');
	var resourceSet = $('<select name="bofield" class="resourceSet"></select>');
	var col_2 = $('<span class="awsui-col-md-1 awsui-col-sm-1 awsui-col-xs-1 field_item_text_align_c">更新为</span>');
	var col_3 = $('<span class="awsui-col-md-5 awsui-col-sm-5 awsui-col-xs-5 at_col_width">');
	var at = $('<input type="text" placeholder="支持@公式。如果判断空，请输入空" value="" class="awsui-input awsui-at ">');
	col_1.append(resourceSet);
	col_3.append(at);
	item.append(col_1).append(col_2).append(col_3);
	container.append(item);
	
	resourceSet.select2({width:'100%'});
}