/**
 *手机预览控制页面背景图
 */
$(function () {
	var bodyWidth = $("body").width();
	var mobileBgImgWidth = $("#mobileBg").width();
	var mobileImgLeft = ((bodyWidth - mobileBgImgWidth) / 2);
	var mobileContentWidth = mobileBgImgWidth - (31 * 2);
	var marginTop = 100;
	$("#mobileBg").css("left", mobileImgLeft);
	$("#mobileContent").css("marginLeft", mobileImgLeft + 33);
	$("#mobileContent").css("width", mobileContentWidth);
	$("#mobileIframe").css("marginTop", marginTop);
	$("#mobileBg").show();
}); 