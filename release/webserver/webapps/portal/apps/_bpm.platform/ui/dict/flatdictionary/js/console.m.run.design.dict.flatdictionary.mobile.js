/**
 * UI平板数据字典-手机端  运行
 * @author wangshibao
 */
var dataMain;
$(document).ready(function() {
	$(".mui-title").text(parent.$("#" + $("#targetBoItemName").val() + "Label").text());

	//计算列的宽度
	if (layernum == "3") {//
		$(".firstul").html(list.firstColHtml);
		$(".secondul").html(list.secondColHtml);
		$(".thirdul").html(list.thirdColHtml);
		dataMain = list.dataMain;

		var firstColWidth = Math.floor($(document).width() * 0.26);
		var secondColWidth = Math.floor($(document).width() * 0.33);
		var thirdColWidth = $(document).width() - firstColWidth - secondColWidth;
		$('#aws-form-wrapper1').css('width', firstColWidth + 'px');
		$('#aws-form-wrapper2').css('width', secondColWidth + 'px');
		$('#aws-form-wrapper3').css('width', thirdColWidth + 'px');
		
		$('#aws-form-wrapper1,#aws-form-wrapper2,#aws-form-wrapper3').height(parent.$("#" + $("#targetBoItemName").val() + "_div").height() - $("header").height());
		
		$('#aws-form-wrapper2 li[class=active]').click();
	} else if (layernum == "2") {//两层
		$(".firstul").html(list.secondColHtml);
		$(".aws-form-wrapper2").remove();
		$(".thirdul").html(list.thirdColHtml);
		dataMain = list.dataMain;

		var firstColWidth = Math.floor($(document).width() * 0.4);
		var thirdColWidth = $(document).width() - firstColWidth;
		$('.firstcol').css('width',firstColWidth + 'px');
		$('.thirdcol').css('width',thirdColWidth + 'px');
		
		$('#aws-form-wrapper1,#aws-form-wrapper3').height(parent.$("#" + $("#targetBoItemName").val() + "_div").height() - $("header").height());
		
		$('#aws-form-wrapper1 li[class=active]').click();
	}
	// $("#aws-form-wrapper1 li").on("tap",function(){
		// alert(1);
		// firstColClick(this);
	// });
	// calHeight();

});
function calHeight() {
	if (layernum == "3") {//
		//三列一样高(border和背景色需要)
		$('.firstcol,.secondcol,.thirdcol').height($(window).height() - $("header").height());
	} else if (layernum == "2") {//两层
		//两列一样高(border和背景色需要)
		$('.firstcol,.thirdcol').height($(window).height() - $("header").height() - 2);
	}
}

function firstColClick(obj) {
	var group1Value = $(obj).attr('value');
	//
	$.ajax({
		url : './jd',
		method : 'POST',
		data : {
			sid : frmMain.sid.value,
			cmd : 'CLIENT_UI_FLATDICTIONARY_CHANGE',
			config : escape(JSON.stringify(config)),
			boItemName : frmMain.targetBoItemName.value,
			grid : '',
			group1Value : group1Value,
			boItemValue : frmMain.boItemValue.value
		},
		success : function(val) {
			$(".firstul").html("");
			$(".secondul").html("");
			$(".thirdul").html("");
			$(".firstul").html(val.firstColHtml);
			$(".secondul").html(val.secondColHtml);
			$(".thirdul").html(val.thirdColHtml);
			dataMain = val.dataMain;
			
		}
	});
}

function secondColClick(obj) {
	if (layernum == "3") {
		$(".secondul li[class=active]").removeClass('active');
	} else if (layernum == "2") {
		$(".firstul li[class=active]").removeClass('active');
	}
	$(obj).addClass('active');
	var key = $(obj).text();
	var thirdArray = dataMain[key].split(",");
	var html = "";
	var isFullPath = config.mapping.isFullPath;
	var fullPathDelimiter = config.mapping.fullPathDelimiter;
	for (var i = 0; i < thirdArray.length; i++) {
		var returnValue = thirdArray[i];
		if(isFullPath === true){
			if (layernum == "3") {
				returnValue = $("#aws-form-wrapper1 li[class=active]").text() + fullPathDelimiter + $("#aws-form-wrapper2 li[class=active]").text() + fullPathDelimiter + returnValue;
			} else if (layernum == "2") {
				returnValue = $("#aws-form-wrapper1 li[class=active]").text() + fullPathDelimiter + returnValue;
			}	
		}
		html += "<li " + (thirdArray[i].split("\$\|")[0] == $("#boItemValue").val() ? " class='active'" : "") + " onclick='selectValue(this,\"" + thirdArray[i].split("\$\|")[0] + "\");return false;'>" + thirdArray[i].split("\$\|")[1] + "</li>";
	}
	$(".thirdul").html("");
	$(".thirdul").html(html);
	
}

//回填字段 val回填字段值
function selectValue(obj, val) {
	var targetName = frmMain.targetBoItemName.value;
	var isWeixin = parent.$.browser.isWxWork ||  parent.$.browser.isWechat;
	if(isWeixin){
		if ($("#grid_data_open_frame_mobile",parent.document).contents().find("#Grid_" + targetName).length > 0) {
			$("#grid_data_open_frame_mobile",parent.document).contents().find("#Grid_" + targetName).val(val);
			$("#grid_data_open_frame_mobile",parent.document).contents().find("#Grid_" + targetName + "_DISPLAY").val(obj.innerText);
		} else if ($("#grid_data_open_frame_mobile",parent.document).contents().find("#"+targetName).length > 0) {
			$("#grid_data_open_frame_mobile",parent.document).contents().find("#"+targetName).val(val);
			$("#grid_data_open_frame_mobile",parent.document).contents().find("#"+targetName + "_DISPLAY").val(obj.innerText);
		}
	}else{
		if (parent.document.getElementById("Grid_" + targetName)) {
			parent.document.getElementById("Grid_" + targetName).value = val;
			parent.document.getElementById("Grid_" + targetName + "_DISPLAY").value = obj.innerText;
		} else if (parent.document.getElementById(targetName)) {
			parent.document.getElementById(targetName).value = val;
			parent.document.getElementById(targetName + "_DISPLAY").value = obj.innerText;
		}
	}
	var isMobile = parent.$("#isMobile").val();
	if (isMobile == true || isMobile == "true") {
		if (parent.executeDynamicRule) {
			parent.executeDynamicRule(targetName, val);
		}
		try {
			$("#grid_data_open_frame_mobile",parent.document).contents().find("#frmMain").css('display','unset');
		}catch (e) {
		
		}
		parent.mobileChooseDivShow.close();
		
	}
}

function closePage() {
	try {
		$("#grid_data_open_frame_mobile",parent.document).contents().find("#frmMain").css('display','unset');
	}catch (e) {
	
	}
	parent.mobileChooseDivShow.close();
}

function getFiled() {
	var id = parent.$("iframe[id$='_ifm']").attr("id");
	if (id.indexOf("_ifm") > -1) {
		id = id.substring(0, id.indexOf("_ifm"));
	}
	return id;
}
function clearData(){
	parent.$("#" + $("#targetBoItemName").val()).val('');
	parent.$("#" + $("#targetBoItemName").val() + "_DISPLAY").val('');
	closePage();
}
