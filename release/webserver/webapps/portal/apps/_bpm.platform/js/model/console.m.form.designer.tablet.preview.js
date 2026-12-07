var isVertical=true;
/**
 *平板预览控制页面背景图
 */
$(function() {
	$("#rotationBtn").on("click", function() {
		var position = $("#rotationBtn").attr("position");
		if (position && position == "vertical") {
			isVertical=false;
			horizontalScreen();
		} else {
			isVertical=true;
			verticalScreen();
		}
	});
	verticalScreen();
});

//竖屏
function verticalScreen() {
	var tagletBg = $("#tabletBg");
	tagletBg.width(800);
	tagletBg.height(809);
	var bodyWidth = $("body").width();
	var tabletBgImgWidth = tagletBg.width();
	var tabletBgImgHeight = tagletBg.height();
	tagletBg.attr("src", "../apps/_bpm.platform/img/model/form_designer/pad.png");
	var tabletImgLeft = ((bodyWidth - tabletBgImgWidth) / 2) - 28;
	var tabletContentWidth = tabletBgImgWidth - (94 * 2);
	var tabletContentHeight = tabletBgImgHeight - (84* 2);
	var marginTop = 83;
	$("#tabletBg").css("left", tabletImgLeft);
	$("#tabletContent").css("marginLeft", tabletImgLeft + 97);
	$("#tabletContent").css("width", tabletContentWidth);
	$("#tabletContent").css("height", tabletContentHeight);
	$("#tabletIframe").css("marginTop", marginTop);
	$("#rotationBtn").attr("position", "vertical");
	$("#tabletIframe").attr("src",$("#tabletIframe").attr("src")+"&tmp="+Math.random);
}

//横屏
function horizontalScreen() {
	var tagletBg = $("#tabletBg");
	var width=window.screen.width;
	var tabletWCha=98;
	var tabletHCha=74;
	var marginTop = 71;
	var marginLeftCha = 104;
	if(width==1024){
		tagletBg.width(1024-54);
		tagletBg.height(633);
		tabletWCha=70;
		tabletHCha=70;
		marginLeftCha=30;
	}else{
		tagletBg.width(1015);
		tagletBg.height(633);
	}
	var bodyWidth = $("body").width();
	var tabletBgImgWidth = tagletBg.width();
	var tabletBgImgHeight= tagletBg.height();
	tagletBg.attr("src", "../apps/_bpm.platform/img/model/form_designer/pad2.png");
	var tabletImgLeft = ((bodyWidth - tabletBgImgWidth) / 2) - 28;
	var tabletContentWidth = tabletBgImgWidth - (tabletWCha * 2);
	var tabletContentHeight = tabletBgImgHeight - (tabletHCha * 2);
	if(width==1024){
		tabletImgLeft=12;
		$("#tabletContent").css("marginLeft", tabletImgLeft + 98);
		$("#tabletContent").css("width", tabletContentWidth-61);
	}else{
		$("#tabletContent").css("marginLeft", tabletImgLeft + 104);
		$("#tabletContent").css("width", tabletContentWidth-14);
	}
	$("#tabletBg").css("left", tabletImgLeft);
	//$("#tabletContent").css("width", tabletContentWidth-14);
	$("#tabletContent").css("height", tabletContentHeight);
	$("#tabletIframe").css("marginTop", marginTop);
	$("#rotationBtn").attr("position", "horizontal");
	$("#tabletIframe").attr("src",$("#tabletIframe").attr("src")+"&tmp="+Math.random);
}



