var hasScroll=false;
var cwListGlobal;
var isCwNew = 1;
$(document).ready(function () {
	var tempate = templateInfo[0];
	var paddingTop = tempate.paddingTop;
	var paddingBottom = tempate.paddingBottom;
	var paddingLeft = tempate.paddingLeft;
	var paddingRight = tempate.paddingRight;
	/*
	$(".template-design-panel").css("padding-top", paddingTop);
	$(".template-design-panel").css("padding-bottom", paddingBottom);
	$(".template-design-panel").css("padding-left", paddingLeft);
	$(".template-design-panel").css("padding-right", paddingRight);
	*/

    $("body").css("padding-top", paddingTop);
    $("body").css("padding-bottom", paddingBottom);
    $("body").css("padding-left", paddingLeft);
    $("body").css("padding-right", paddingRight);

	paddingLeft = paddingLeft.replace("px", "");
	paddingRight = paddingRight.replace("px", "");
	//$(".template-design-panel").css("width", ($(window).width() - parseInt(paddingLeft) - parseInt(paddingRight)) + "px");
    //$(".template-design-panel").css("height", ($(window).height() - $(".template-toolbar-nav").height() - 20) + "px");
    $(".template-design-panel").css("width", "100%");
    $(".template-design-panel").css("height", "100%");

	 
	$("#opType").change(function () {
		var opType = $(this).val();
		if (opType == "url") {
			$(".targetcls").show();
			$(".turncls").hide();
		} else if (opType == "turn") {
			$(".targetcls").hide();
			$(".turncls").show();
		} else {
			$(".targetcls").hide();
			$(".turncls").hide();
		}
	});
	//AT公式
	/*
	$(".awsui-at").atFormula({
		sid: sid
	});
	*/
	
	//renderMyXpages();
    getParentCw();
	$(window).resize(function() {
		var resizeFlag="";
		if(hasScrollbarForDesign()){
			resizeFlag="resize";
		}
        //$(".template-design-panel").css("width", ($(window).width() - parseInt(paddingLeft) - parseInt(paddingRight)) + "px");
        $(".template-design-panel").css("width", "100%");
        $(".template-design-panel").css("height", "100%");
		resizeMyXpagesForDesign(cwListGlobal,resizeFlag);
	 });
	
});

function resizeMyXpagesForDesign(cwList,resizeFlag){
	 var clientWidth = document.documentElement.clientWidth || document.body.clientWidth;
	 for (var i=0; i < cwList.length; i++) {
		    var allWidth=returnAllWidthForDesign(resizeFlag);
		    //allWidth=allWidth-parseInt(templateInfo[0].paddingLeft.replace("px",""))-parseInt(templateInfo[0].paddingRight.replace("px",""));
		    var eachCwWidth=cwList[i].width;
		    var marginTop=templateInfo[0].marginTop;
		    var marginBottom=templateInfo[0].marginBottom;
		    var marginLeft=templateInfo[0].marginLeft;
		    var marginRight=templateInfo[0].marginRight;
		    var height=cwList[i].height;
		    var ww=0.3333333333;
		    if(eachCwWidth=="1"){
		    	ww=0.3333333333;
		    }else if(eachCwWidth=="2"){
		    	ww=0.5;
		    }else if(eachCwWidth=="3"){
		    	ww=0.6666666667
		    }else if(eachCwWidth=="4"){
		    	ww=1;
		    }else{
		    	ww=0.3333333333;
		    }
			var width=parseInt(allWidth)*ww;
			marginLeft=marginLeft.replace("px","");
			marginRight=marginRight.replace("px","");
			width=width-parseInt(marginLeft)-parseInt(marginRight);
			width=width+"px";
			var height=parseInt(height)+"px";
			
			var eachobj=$(".each-cw-item[rowid='" + cwList[i].id + "']");
			if($(eachobj).length>0){
				$(eachobj).css("width",width);
				
				$(eachobj).attr("divwidth",width);
				$(eachobj).attr("divheight",height);
			}
	};
	
}




function replaceCwUrlSid(url, key) {
	var reg = new RegExp("(^|&)" + key + "=([^&]*)");
	url = url.replace(reg, "");
}

function renderCwFormElement(cwId, cwSubId) {
	var htmlStr = $(".cw-default-element").html();
	$("#easy-tab-nav-link").find("li").first().attr("subcwid", cwSubId);
	$("#easy-content-nav-link").find(".nav-config-panel").first().append(htmlStr);
	$("#easy-content-nav-link").find(".nav-config-panel").attr("subcwid", cwSubId);
}

function renderNewCwFormElement(cwId, cwSubId,type) {

	var htmlStr = $(".cw-default-element").html();
	$("#easy-content-nav-link").append("<div class='nav-config-panel' subcwid='" + cwSubId + "'>" + htmlStr + "</div>");
	$("#easy-tab-nav-link").append("<li class='nav-config-li' subcwid='" + cwSubId + "'><span class='tabtitlecls'>新窗体</span><span class='tabremovecls'>×</span></li>");
	$("#easy-content-nav-link").find(".nav-config-panel[subcwid='" + cwSubId + "']").find("#cwName").val("新窗体");
	easyTabInit("easy-tab-nav-link", "easy-content-nav-link");
	$("#easy-tab-nav-link").find("li").removeClass("current");
	$("#easy-tab-nav-link").find("li[subcwid='" + cwSubId + "']").addClass("current");
	$("#easy-content-nav-link").find(".nav-config-panel").css("display", "none");
	$("#easy-content-nav-link").find(".nav-config-panel[subcwid='" + cwSubId + "']").css("display", "block");
	//标题默认14px
	$("#easy-content-nav-link").find(".nav-config-panel[subcwid='" + cwSubId + "']").find("#fontSize").val("14px");
   // $("#easy-content-nav-link").find(".nav-config-panel[subcwid='" + cwSubId + "']").find("#cwStyle").val("0");
	if(type == "add"){
        //非tab  新增时 默认简约风格2 tab时默认简约风格3
        if($("#easy-content-nav-link").find(".nav-config-panel").length>1){
            //$("#easy-content-nav-link").find(".nav-config-panel[subcwid='" + cwSubId + "']").find("#cwStyle").val("3");
            $("#easy-content-nav-link").find(".nav-config-panel").find("#cwStyle").val("3");
        }else{
            $("#easy-content-nav-link").find(".nav-config-panel[subcwid='" + cwSubId + "']").find("#cwStyle").val("2");
        }
	}

	//标题风格默认是 简约2和3 都显示标题栏 相关
    $(".notitlebarcls").show();

    var pobj = $("#easy-content-nav-link").find(".nav-config-panel[subcwid='" + cwSubId + "']");


	//重置页面内容处
    pobj.find(".cwurl-select-cls").show();
    pobj.find(".type1cls").hide();
    pobj.find(".type2cls").hide();

    $("#easy-content-nav-link").find(".nav-config-panel[subcwid='" + cwSubId + "']").find("#cwUrlAppId").val("");
    $("#easy-content-nav-link").find(".nav-config-panel[subcwid='" + cwSubId + "']").find("#cwUrlId").val("");


    $(".cwStyle").change(function () {
        var cwStyle = $(this).val();
        $(".cwStyle").val(cwStyle)
        var selectVal = $('.cwStyle option:selected').val();
        if (selectVal == "0") {
            //无标题风格  隐藏 标题栏 和按钮
            $(".notitlebarcls").hide();
        } else {
            $(".notitlebarcls").show();
        }
    });

	$(".easy-tab-nav-link").sortable({
		update: function () {
		}
	});
	var eachActiveId = "isActive_" + new Date().getTime();
	$("#easy-content-nav-link").find(".nav-config-panel[subcwid='" + cwSubId + "']").find(".isActive").attr("id", eachActiveId);
	registerCwFormEvent(cwId, cwSubId);
}

function showAddCwDlg(cwId, cwSubId) {

    isCwNew = "1";
    openCwDialogForNew(cwId);


    $("#easy-content-nav-link").empty();
    $("#easy-tab-nav-link").empty();

	renderNewCwFormElement(cwId, cwSubId,"add");
	renderCwOperation(cwSubId);
	$(".nav-config-panel[subcwid='" + cwSubId + "']").find(".paddingTop").val("5px").trigger("change");
	$(".nav-config-panel[subcwid='" + cwSubId + "']").find(".paddingBottom").val("5px").trigger("change");
	$(".nav-config-panel[subcwid='" + cwSubId + "']").find(".paddingLeft").val("5px").trigger("change");
	$(".nav-config-panel[subcwid='" + cwSubId + "']").find(".paddingRight").val("5px").trigger("change");
}

function openCwDialogForNew(cwId){
    forbidScroll();
    parent.$(".window-mask-fortool").show();
    $("#cw-manage-dlg").dialog({
        title: "添加内容", model: true, draggable: true, width: 750, height: 500,
        buttons: [{
            text: "ID:" + cwId,
            cls: "btnleftalign showidcls showcwidcls",
            handler: function () {
            }
        }, {
            text: "保存", cls: "blue", handler: function () {
                saveCwInfo(cwId);
                $("#cw-manage-dlg").dialog("close");
            }
        }, {
            text: "关闭", handler: function () {
                $("#cw-manage-dlg").dialog("close");
            }
        }
        ],onClose: function () {
            parent.$(".window-mask-fortool").hide();
            restoreScroll();
        }
    });
    $(".awsui-dialog .dlg-content").css("margin", "0px");
    $(".awsui-dialog .dlg-content").css("border", "none");
    $(".awsui-dialog .dlg-title").css("margin-bottom", "5px");

}

function saveCwInfo(cwId) {
	var subListConfig = [];
	$("#easy-tab-nav-link").find("li").each(function (i, ele) {
		//var len=$("#easy-content-nav-link").find(".nav-config-panel");
		//$("#easy-content-nav-link").find(".nav-config-panel").each(function(i,ele){
		var subCwId = $(ele).attr("subcwid");
		var pObj = $(".nav-config-panel[subcwid='" + subCwId + "']");
		var cwName = pObj.find("#cwName").val();
		var isActive = pObj.find(".isActive").val();
        var cwUrl = pObj.find("#cwUrl").val();
        var cwUrlAppId = pObj.find("#cwUrlAppId").val();
        var cwUrlId = pObj.find("#cwUrlId").val();
 		var cwStyle = pObj.find("#cwStyle").val();
		var cwScroll = pObj.find("#cwScroll").val();
		var paddingLeft = pObj.find(".paddingLeft").val();
		var paddingRight = pObj.find(".paddingRight").val();
		var paddingTop = pObj.find(".paddingTop").val();
		var paddingBottom = pObj.find(".paddingBottom").val();
		var fontSize = pObj.find("#fontSize").val();
		var fontFamily = pObj.find("#fontFamily").val();
		var isBold = pObj.find("#isBold").val();
		var isItalic = pObj.find("#isItalic").val();
		var sort = i + 1;
		var operationArea = [];
		pObj.find(".cwopmsg-list").find(".cwopmsg-list-row").each(function (j, eleop) {
			var id = $(eleop).attr("rowid");
			var name = $(eleop).find(".editcwopbtn").attr("opname");
			var type = $(eleop).find(".editcwopbtn").attr("optype");
			var content = $(eleop).find(".editcwopbtn").next().text();
			if(type  == "html"){
				content = $(eleop).find(".editcwopbtn").next().html();
				
			}
			var sort = "1";
			var ext1 = "";
			if (type == "url") {
				//ext1=$("#urltarget").val();
				ext1 = $(eleop).find(".editcwopbtn").attr("ext1");
				;
			} else if (type == "turn") {
				//ext1=$("#urltarget").val();
				ext1 = $(eleop).find(".editcwopbtn").attr("ext1");
				;
			}
			var ext2 = "";
			var ext3 = "";
			var operationAreaEach = {
				id: id,
				name: name,
				type: type,
				content: content,
				sort: sort,
				ext1: ext1,
				ext2: ext2,
				ext3: ext3
			};
			operationArea.push(operationAreaEach);
		});
		var eachj = {
			id: subCwId,
			cwName: cwName,
            cwUrl: cwUrl,
            cwUrlAppId: cwUrlAppId,
            cwUrlId: cwUrlId,
			cwStyle: cwStyle,
			cwScroll: cwScroll,
			paddingLeft: paddingLeft,
			paddingRight: paddingRight,
			paddingTop: paddingTop,
			paddingBottom: paddingBottom,
			fontSize: fontSize,
			fontFamily: fontFamily,
			isBold: isBold,
			isItalic: isItalic,
			operationArea: JSON.stringify(operationArea),
			isActive: isActive,
			sort: sort
		};
		subListConfig.push(eachj);
	});
	var templateId = $("#nowTemplateId").val();
	var params = {
		id: cwId,
		templateId: templateId,
		subListConfig: JSON.stringify(subListConfig)
	};
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.xpages_save_cw';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			$.simpleAlert("保存成功", "ok");
			getParentCw();
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}

function updateCwInfo(cwId) {
	var subListConfig = [];
	$("#easy-tab-nav-link").find("li").each(function (i, ele) {
		//$("#easy-content-nav-link").find(".nav-config-panel").each(function(i,ele){
		var subCwId = $(ele).attr("subcwid");
		var pObj = $(".nav-config-panel[subcwid='" + subCwId + "']");
		var cwName = pObj.find("#cwName").val();
		var isActive = pObj.find(".isActive").val();
		var cwUrl = pObj.find("#cwUrl").val();
        var cwUrlAppId = pObj.find("#cwUrlAppId").val();
        var cwUrlId = pObj.find("#cwUrlId").val();
		var cwStyle = pObj.find("#cwStyle").val();
		var cwScroll = pObj.find("#cwScroll").val();
		var paddingLeft = pObj.find(".paddingLeft").val();
		var paddingRight = pObj.find(".paddingRight").val();
		var paddingTop = pObj.find(".paddingTop").val();
		var paddingBottom = pObj.find(".paddingBottom").val();
		var fontSize = pObj.find("#fontSize").val();
		var fontFamily = pObj.find("#fontFamily").val();
		var isBold = pObj.find("#isBold").val();
		var isItalic = pObj.find("#isItalic").val();
		var sort = i + 1;
		var operationArea = [];
		pObj.find(".cwopmsg-list").find(".cwopmsg-list-row").each(function (i, eleop) {
			var id = $(eleop).attr("rowid");
			var name = $(eleop).find(".editcwopbtn").attr("opname");
			var type = $(eleop).find(".editcwopbtn").attr("optype");
			var content = $(eleop).find(".editcwopbtn").next().text();
			if(type  == "html"){
				content = $(eleop).find(".editcwopbtn").next().html();
				
			}
			var sort = "1";
			var ext1 = "";
			if (type == "url") {
				//ext1=$("#urltarget").val();
				ext1 = $(eleop).find(".editcwopbtn").attr("ext1");
				;
			} else if (type == "turn") {
				//ext1=$("#urltarget").val();
				ext1 = $(eleop).find(".editcwopbtn").attr("ext1");
				;
			}
			var ext2 = "";
			var ext3 = "";
			var operationAreaEach = {
				id: id,
				name: name,
				type: type,
				content: content,
				sort: sort,
				ext1: ext1,
				ext2: ext2,
				ext3: ext3
			};
			operationArea.push(operationAreaEach);
		});
		var eachj = {
			id: subCwId,
			cwName: cwName,
			cwUrl: cwUrl,
            cwUrlAppId: cwUrlAppId,
            cwUrlId: cwUrlId,
			cwStyle: cwStyle,
			cwScroll: cwScroll,
			paddingLeft: paddingLeft,
			paddingRight: paddingRight,
			paddingTop: paddingTop,
			paddingBottom: paddingBottom,
			fontSize: fontSize,
			fontFamily: fontFamily,
			isBold: isBold,
			isItalic: isItalic,
			operationArea: JSON.stringify(operationArea),
			isActive: isActive,
			sort: sort
		};
		subListConfig.push(eachj);
	});
	var templateId = $("#nowTemplateId").val();
	var params = {
		id: cwId,
		templateId: templateId,
		subListConfig: JSON.stringify(subListConfig)
	};
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.xpages_update_cw';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			$.simpleAlert("保存成功", "ok");
			getParentCw();
			/*
			var templateList = responseObject["data"]["templateList"];
			renderTemplateListElement(templateList);
		    //重新渲染左侧分类 防止新建或修改模板的时候 有新分类出现
			getTemplateCategoryData("2");
			*/
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}

function getParentCw(id) {
	var params = {
		templateId: templateId
	};
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.xpages_get_parent_cw';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			var cwList = responseObject["data"]["cwList"];
			cwListGlobal=cwList;
			renderParentCwElement(cwList);
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}

function renderParentCwElement(cwList) {
	$(".template-design-panel").empty();
	for (var i = 0; i < cwList.length; i++) {
		var line=cwList[i].line;
	    var lineindex=cwList[i].lineindex;
	    var linecount=cwList[i].linecount;
		var allWidth = returnAllWidthForDesign();
		//allWidth=allWidth-parseInt(templateInfo[0].paddingLeft.replace("px",""))-parseInt(templateInfo[0].paddingRight.replace("px",""));
		var eachCwWidth = cwList[i].width;
		var height = cwList[i].height;
		var marginTop=templateInfo[0].marginTop;
	    var marginBottom=templateInfo[0].marginBottom;
	    var marginLeft=templateInfo[0].marginLeft;
	    var marginRight=templateInfo[0].marginRight;
		 var ww=0.3333333333;
		if (eachCwWidth == "1") {
			ww=0.3333333333;
		} else if (eachCwWidth == "2") {
			ww = 0.5;
		} else if (eachCwWidth == "3") {
			ww=0.6666666667
		} else if (eachCwWidth == "4") {
			ww = 1;
		} else {
			ww=0.3333333333;
		}
		var width = parseInt(allWidth) * ww;
		marginLeft = marginLeft.replace("px", "");
		marginRight = marginRight.replace("px", "");
		width = width - parseInt(marginLeft) - parseInt(marginRight);
		width = width + "px";
		var height = parseInt(height) + "px";
		if ($(".each-cw-item[rowid='" + cwList[i].id + "']").length == 0) {
			var htmlStr = "";
			htmlStr += '<div  class="each-cw-item" rowid="' + cwList[i].id + '" style="width:' + width + ';height:' + height + ';margin-top:'+marginTop+';margin-bottom:'+marginBottom+';margin-left:'+templateInfo[0].marginLeft+';margin-right:'+templateInfo[0].marginRight+';"  divwidth="'+width+'" divheight="'+height+'"  eachcwwidth="'+eachCwWidth+'" line="'+line+'" lineindex="'+lineindex+'" linecount="'+linecount+'" thiswidth="' + eachCwWidth + '" thisheight="' + height + '">';
			htmlStr += '	<div class="cw-toolbar-op" rowid="' + cwList[i].id + '">';
			htmlStr += '	 	<div class="cw-toobar-icon updateCwbtn"><span class="icon awsui-iconfont" style="font-size:18px;">&#58901;</span></div>';
			htmlStr += '	 	<div class="cw-toobar-icon deleteCwbtn"><span class="icon awsui-iconfont" style="font-size:18px;">&#59056;</span></div>';
			htmlStr += '	</div>';
			htmlStr += '	<div class="cw-toolbar-bottomop" rowid="' + cwList[i].id + '">';
			htmlStr += '	 	<div class="cw-toobar-icon toSmall" title="' + 变小 + '"><span class="icon awsui-iconfont" style="font-size:20px;">&#xe7af;</span></div>';
			htmlStr += '	 	<div class="cw-toobar-icon toLow" title="' + 变低 + '"><span class="icon awsui-iconfont" style="font-size:20px;">&#xe782;</span></div>';
			htmlStr += '	 	<div class="cw-toobar-icon toHigh" title="' + 变高 + '"><span class="icon awsui-iconfont" style="font-size:20px;">&#xe7ae;</span></div>';
			htmlStr += '	 	<div class="cw-toobar-icon toLarge" title="' + 变大 + '"><span class="icon awsui-iconfont" style="font-size:20px;">&#xe7ad;</span></div>';
			//htmlStr += '	 	<div class="cw-toobar-icon toSmall" title="变小"><img class="icon" src="../apps/com.actionsoft.apps.addons.xpages/img/icon_cw_tosmall.png" width="16" height="16"/></div>';
			//htmlStr += '	 	<div class="cw-toobar-icon toLow" title="变低"><img class="icon" src="../apps/com.actionsoft.apps.addons.xpages/img/icon_cw_tolow.png" width="16" height="16"/></div>';
			//htmlStr += '	 	<div class="cw-toobar-icon toHigh" title="变高"><img class="icon" src="../apps/com.actionsoft.apps.addons.xpages/img/icon_cw_tohigh.png" width="16" height="16"/></div>';
			//htmlStr += '	 	<div class="cw-toobar-icon toLarge" title="变大"><img class="icon" src="../apps/com.actionsoft.apps.addons.xpages/img/icon_cw_tolarge.png" width="16" height="16"/></div>';
			htmlStr += '	</div>';
			htmlStr += '     <div id="easy-outer-nav-cwwrap_' + cwList[i].id + '" class="easy-outer-nav-cwwrap"></div>';
			htmlStr += '	<input type="hidden" name="eachcwitem" value="' + cwList[i].id + '">';
			htmlStr += '</div>';
			$(".template-design-panel").append(htmlStr);
			$(".each-cw-item").bind("mouseenter", function (event) {
				$(this).find(".cw-toolbar-op").css("display", "block");
				$(this).find(".cw-toolbar-bottomop").css("display", "block");
				var eachcwwidth = $(this).attr("eachcwwidth");
				if(parseInt(eachcwwidth) == 1){
					$(".toSmall").hide();
				}else{
					$(".toSmall").show();
				}
                if(parseInt(eachcwwidth) == 4){
                	$(".toLarge").hide();
				}else{
					$(".toLarge").show();
				}
			}).bind("mouseleave", function (event) {
				$(this).find(".cw-toolbar-op").css("display", "none");
				$(this).find(".cw-toolbar-bottomop").css("display", "none");
			});
		}
	}
	;
	for (var i = 0; i < cwList.length; i++) {
		var subList = cwList[i]["subList"];
		var cwId = cwList[i].id;
		if (subList.length > 1) {
			var tabStr = "";
			tabStr += '       <div id="easy-outer-nav-cw_' + cwId + '" class="easy-outer-nav-cw">';
			tabStr += '		         <ul id="easy-tab-nav-cw_' + cwId + '"  class="easy-tab-nav-cw">';
			tabStr += '		         </ul>';
			tabStr += '		         <div id="easy-content-nav-cw_' + cwId + '" class="easy-content-nav-cw">';
			tabStr += '		         </div>';
			tabStr += '		 </div>';
			$("#easy-outer-nav-cwwrap_" + cwId).append(tabStr);
			//渲染tab
			for (var j = 0; j < subList.length; j++) {
				renderNewCwShowElement(cwId, subList[j].id, subList[j]);
			}
			;
			//默认定位到第一个
			$("#easy-tab-nav-cw_" + cwId).find("li").first().click();
		} else {
			//渲染单个
			var cwSubInfo = subList[0];
			if (cwSubInfo == undefined) {
				var singleHtml = "";
                var messageheight =  $("#easy-outer-nav-cwwrap_" + cwId).height();
                singleHtml += "<div class='single-content-panel' style='height:"+messageheight+"px;'>";
                singleHtml+='<div class="awsui-message-page">';
                singleHtml+='<div class="content">';
                singleHtml+='<span class="icon" message-type="error"></span>';
				singleHtml += '<span class="title">&nbsp;' + 配置有误 + '</span>';
                singleHtml+='</div>';
                singleHtml+='</div>';
                singleHtml+='</div>';

				$("#easy-outer-nav-cwwrap_" + cwId).append(singleHtml);
			} else {
               var messageheight =  $("#easy-outer-nav-cwwrap_" + cwId).height()-35;
				var cwUrl = cwSubInfo.cwUrl;
				var cwNameI18N = cwSubInfo.cwNameI18N;
				var singleHtml = "";
				singleHtml += "<div class='single-title-bar'>";
				singleHtml += "    <div class='' style='display:inline-block;height:25px;line-height:25px;padding:0px 10px;'>" + cwNameI18N + "</div>";
				singleHtml += "</div>";
				singleHtml += "<div class='single-content-panel' style='height:"+messageheight+"px;'>";
				if (cwUrl == "") {
                    singleHtml+='<div class="awsui-message-page">';
                    singleHtml+='<div class="content">';
                    singleHtml+='<span class="icon" message-type="no_content"></span>';
					singleHtml += '<span class="title">' + 暂未配置内容 + '</span>';
                    singleHtml+='</div>';
                    singleHtml+='</div>';
				}
				singleHtml += "</div>";
				$("#easy-outer-nav-cwwrap_" + cwId).append(singleHtml);
			}

		}

        awsuiMessagePage();
	}
	;

    resizeMyXpagesForDesign(cwListGlobal,"resize");

	$(".toSmall").off("click").on("click", function () {
		var pid = $(this).parent().attr("rowid");
		var thiswidth = $(this).parent().parent().attr("thiswidth");
		var thisheight = $(this).parent().parent().attr("thisheight");
		updateCwStyleForBtn("small", thiswidth, thisheight, pid);
	});
	$(".toLarge").off("click").on("click", function () {
		var pid = $(this).parent().attr("rowid");
		var thiswidth = $(this).parent().parent().attr("thiswidth");
		var thisheight = $(this).parent().parent().attr("thisheight");
		updateCwStyleForBtn("large", thiswidth, thisheight, pid);
	});
	$(".toLow").off("click").on("click", function () {
		var pid = $(this).parent().attr("rowid");
		var thiswidth = $(this).parent().parent().attr("thiswidth");
		var thisheight = $(this).parent().parent().attr("thisheight");
		updateCwStyleForBtn("low", thiswidth, thisheight, pid);
	});
	$(".toHigh").off("click").on("click", function () {
		var pid = $(this).parent().attr("rowid");
		var thiswidth = $(this).parent().parent().attr("thiswidth");
		var thisheight = $(this).parent().parent().attr("thisheight");
		updateCwStyleForBtn("high", thiswidth, thisheight, pid);
	});
	/*
	$(".each-cw-item").resizable({
		minHeight: 150,
        minWidth: 250,
		stop : function() {
			updateCwStyle($(this));
		}
	});
	*/
	$(".template-design-panel").sortable({
		axis: false, helper: 'clone', opacity: 0.8, revert: true, scroll: true, distance: 10, cursor: 'crosshair',
		update: function () {
			updateCwSort();
		}
	});
	$(".updateCwbtn").off("click").on("click", function () {
		var pid = $(this).parent().attr("rowid");
		var nowTabIndex = 0;
		var currentTab = $("#easy-tab-nav-cw_" + pid).find("li.current");
		nowTabIndex = currentTab.index();
		showUpdateCwDialog(pid, nowTabIndex);
	});
	$(".deleteCwbtn").off("click").on("click", function () {
		var pid = $(this).parent().attr("rowid");
		var options = {
			title: 提示,
			content: 确定要删除该内容窗体吗 + "？",
			onConfirm: function () {
				deleteCwInfo(pid);
			}
		};
		$.confirm(options);
		return false;
	});
}

function renderNewCwShowElement(cwId, cwSubId, cwSubInfo) {
	var cwUrl = cwSubInfo.cwUrl;
	var cwName = cwSubInfo["cwName"];
	var cwNameI18N = cwSubInfo.cwNameI18N
	$("#easy-tab-nav-cw_" + cwId).append("<li class='nav-config-li' subcwid='" + cwSubId + "'>" + cwNameI18N + "</li>");
	$("#easy-content-nav-cw_" + cwId).append("<div class='nav-config-panel' subcwid='" + cwSubId + "'></div>");
	$(".nav-li-panel[subcwid='" + cwSubId + "']").html(cwName);
	if (cwUrl == null || cwUrl == undefined || cwUrl == "") {
		//未配置界面
		var htmls = "";
        var messageheight =  $("#easy-outer-nav-cwwrap_" + cwId).height()-35;
        htmls+='<div class="awsui-message-page-wrap" style="height:'+messageheight+'px;">';
        htmls+='<div class="awsui-message-page">';
        htmls+='<div class="content">';
        htmls+='<span class="icon" message-type="no_content"></span>';
		htmls += '<span class="title">' + 暂未配置内容 + '</span>';
        htmls+='</div>';
        htmls+='</div>';
        htmls+='</div>';

		$(".nav-config-panel[subcwid='" + cwSubId + "']").html(htmls);
 	} else {
		$(".nav-config-panel[subcwid='" + cwSubId + "']").html("<div class='cw-design-content-text'>" + cwNameI18N + "</div>");
	}
    awsuiMessagePage();
	easyTabInit("easy-tab-nav-cw_" + cwId, "easy-content-nav-cw_" + cwId);
	$("#easy-tab-nav-cw_" + cwId).find("li").removeClass("current");
	$("#easy-tab-nav-cw_" + cwId).find("li[subcwid='" + cwSubId + "']").addClass("current");
	$("#easy-content-nav-cw_" + cwId).find(".nav-config-panel").css("display", "none");
	$("#easy-content-nav-cw_" + cwId).find(".nav-config-panel[subcwid='" + cwSubId + "']").css("display", "block");
}

function showUpdateCwDialog(cwId, nowTabIndex) {
    isCwNew = "2";
    openCwDialogForUpdate(cwId);
	getCwInfo(cwId, nowTabIndex);
}

function openCwDialogForUpdate(cwId){
    parent.$(".window-mask-fortool").show();

    forbidScroll();
    $("#cw-manage-dlg").dialog({
		title: 修改内容, model: true, draggable: true, width: 750, height: 500,
        buttons: [{
            text: "ID:" + cwId,
            cls: "btnleftalign showidcls showcwidcls",
            handler: function () {
            }
        }, {
			text: 保存, cls: "blue", handler: function () {
                updateCwInfo(cwId);
                $("#cw-manage-dlg").dialog("close");
            }
        }, {
			text: 关闭, handler: function () {
                $("#cw-manage-dlg").dialog("close");
            }
        }
        ],onClose: function () {
            parent.$(".window-mask-fortool").hide();
            restoreScroll();
        }
    });

    $(".awsui-dialog .dlg-content").css("margin", "0px");
    $(".awsui-dialog .dlg-content").css("border", "none");
    $(".awsui-dialog .dlg-title").css("margin-bottom", "5px");

}

function getCwInfo(id, nowTabIndex) {
    var params = {
		id: id
	};
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.xpages_get_cw_by_id';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			var cwInfo = responseObject["data"]["cwInfo"];
			var subList = responseObject["data"]["cwInfo"]["subList"];
			$("#easy-tab-nav-link").empty();
			$("#easy-content-nav-link").empty();
			renderUpateCwDefaultForm(id, subList, nowTabIndex);
			$(".tabremovecls").last().off("click").on("click", function () {
				tabRemoveEvent($(this));
			});
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}

function tabRemoveEvent(obj) {
	var cwSubId = $(obj).parent().attr("subcwid");
	var options = {
		title: 提示,
		content: 确定要删除该TAB吗 + "？",
		onConfirm: function () {
			$("#easy-tab-nav-link").find("li[subcwid='" + cwSubId + "']").remove();
			$(".nav-config-panel[subcwid='" + cwSubId + "']").remove();
			//删除后定位到第一个
			$("#easy-tab-nav-link").find("li").first().click();
		}
	};
	$.confirm(options);
	return false;
}

function renderUpateCwDefaultForm(cwId, subList, nowTabIndex) {
	for (var i = 0; i < subList.length; i++) {
		renderNewCwFormElement(cwId, subList[i].id,"update");
		var subCwId = subList[i]["id"];
		var cwName = subList[i]["cwName"];
        var cwUrl = subList[i]["cwUrl"];
        var cwUrlAppId = subList[i]["cwUrlAppId"];
        var cwUrlId = subList[i]["cwUrlId"];
        var cwUrlIcon = subList[i]["cwUrlIcon"];
		var cwUrlIcon64 = subList[i]["cwUrlIcon64"];
		var iconFontColor = subList[i]["iconFontColor"];
		var iconFontCode = subList[i]["iconFontCode"];
        var cwUrlName = subList[i]["cwUrlName"];
 		var isBold = subList[i]["isBold"];
		var isItalic = subList[i]["isItalic"];
		var paddingLeft = subList[i]["paddingLeft"];
		var paddingRight = subList[i]["paddingRight"];
		var paddingBottom = subList[i]["paddingBottom"];
		var paddingTop = subList[i]["paddingTop"];
		var fontSize = subList[i]["fontSize"];
		var fontFamily = subList[i]["fontFamily"];
		var isActive = subList[i]["isActive"];
		if (cwUrl == null) {
			cwUrl = "";
		}
		var cwStyle = subList[i]["cwStyle"];
		var cwScroll = subList[i]["cwScroll"];
		var operationArea = subList[i]["operationArea"];
		$(".nav-config-li[subcwid='" + subCwId + "']").html("<span class='tabtitlecls'>" + cwName + "</span><span class='tabremovecls'>×</span>");
		$(".nav-config-panel[subcwid='" + subCwId + "']").find("#cwName").val(cwName);
		$(".nav-config-panel[subcwid='" + subCwId + "']").find("#cwUrl").val(cwUrl);
		$(".nav-config-panel[subcwid='" + subCwId + "']").find("#fontFamily").val(fontFamily);
		$(".nav-config-panel[subcwid='" + subCwId + "']").find("#fontSize").val(fontSize);
		//var data= [{id:cwUrl,text:cwUrl}];
		//renderSelect2EventForCWCommon(450,$(".nav-config-panel[subcwid='"+subCwId+"']").find(".cwUrl"),"内容页面",data);
		$(".nav-config-panel[subcwid='" + subCwId + "']").find(".isActive").val(isActive);
		var eachActiveId = $(".nav-config-panel[subcwid='" + subCwId + "']").find(".isActive").attr("id");
		var contextData = {};
		var formulaData = [];
		contextData.data = formulaData;
		contextData.appId = "";
		var options = {
			width: 583,
			inDialog: true,
			defaultValue: $("#" + eachActiveId).val(),
			targetWindow: parent.parent,
			id: eachActiveId,
			sid: sid,
			contextData: contextData
		};
		$("#" + eachActiveId).awsFormula(options);
		
		
		$(".nav-config-panel[subcwid='" + subCwId + "']").find("#cwScroll").val(cwScroll);
		$(".nav-config-panel[subcwid='" + subCwId + "']").find("#isBold").val(isBold);
		$(".nav-config-panel[subcwid='" + subCwId + "']").find("#isItalic").val(isItalic);
		renderCwOperation(subCwId, operationArea);
		renderSelect2EventForCW($(".nav-config-panel[subcwid='" + subCwId + "']").find(".paddingTop"), {id: paddingTop, text: paddingTop});
		renderSelect2EventForCW($(".nav-config-panel[subcwid='" + subCwId + "']").find(".paddingBottom"), {id: paddingBottom, text: paddingBottom});
		renderSelect2EventForCW($(".nav-config-panel[subcwid='" + subCwId + "']").find(".paddingLeft"), {id: paddingLeft, text: paddingLeft});
		renderSelect2EventForCW($(".nav-config-panel[subcwid='" + subCwId + "']").find(".paddingRight"), {id: paddingRight, text: paddingRight});
		$(".nav-config-panel[subcwid='" + subCwId + "']").find(".paddingLeft").val(paddingLeft).trigger("change");
		$(".nav-config-panel[subcwid='" + subCwId + "']").find(".paddingRight").val(paddingRight).trigger("change");
		$(".nav-config-panel[subcwid='" + subCwId + "']").find(".paddingTop").val(paddingTop).trigger("change");
		$(".nav-config-panel[subcwid='" + subCwId + "']").find(".paddingBottom").val(paddingBottom).trigger("change");



        if(cwUrlAppId!="" && cwUrlId!=""){
            var pobj = $(".nav-config-panel[subcwid='" + subCwId + "']");
            pobj.find(".cwurl-select-cls").hide();
            pobj.find(".type2cls").hide();
            pobj.find(".type1cls").show();
			if (iconFontCode != undefined && iconFontCode != null && iconFontCode != "") {
				pobj.find(".select-iconfont").show();
				pobj.find(".select-iconimg").hide();
				pobj.find(".select-iconfont").html(iconFontCode);
				pobj.find(".select-iconfont").css("color", iconFontColor);
			} else {
				pobj.find(".select-iconfont").hide();
				pobj.find(".select-iconimg").show();
				pobj.find(".select-icon").attr("src", cwUrlIcon64);
			}
            
            pobj.find(".select-text").html(cwUrlName);
            if(cwUrl!=null && cwUrl!=""){
                pobj.find("#cwUrl").val(cwUrl);
            }

            $("#easy-content-nav-link").find(".nav-config-panel[subcwid='" + subCwId + "']").find("#cwUrlAppId").val(cwUrlAppId);
            $("#easy-content-nav-link").find(".nav-config-panel[subcwid='" + subCwId + "']").find("#cwUrlId").val(cwUrlId);

        }else{
            var pobj = $(".nav-config-panel[subcwid='" + subCwId + "']");
            if(cwUrl!=null && cwUrl!=""){
                pobj.find(".cwurl-select-cls").hide();
                pobj.find(".type2cls").show();
                pobj.find(".type1cls").hide();

                var cwUrlAppId = pobj.find("#cwUrlAppId").val();
                var cwUrlId = pobj.find("#cwUrlId").val();
                if(cwUrlAppId!="" && cwUrlId!=""){
                    pobj.find(".show-cwurlapp-btn").show();
                }else{
                    pobj.find(".show-cwurlapp-btn").hide();
                }
                pobj.find("#cwUrl").val(cwUrl);

            }
        }

        $(".nav-config-panel[subcwid='" + subCwId + "']").find("#cwStyle").val(cwStyle);
        if (cwStyle == "0") {
            //无标题风格  隐藏 标题栏 和按钮
            $(".notitlebarcls").hide();
        } else {
            $(".notitlebarcls").show();
        }

	}
	;
	//默认定位到第一个
	$(".easy-outer-nav-link").find("li").first().click();
	//默认定位到tab的第几个
	if (nowTabIndex != undefined) {
		$(".easy-outer-nav-link li").eq(nowTabIndex).click();
	}

	$(".cwStyle").change(function () {
		var cwStyle = $(this).val();
		$(".cwStyle").val(cwStyle)
        var selectVal = $('.cwStyle option:selected').val();
        if (selectVal == "0") {
            //无标题风格  隐藏 标题栏 和按钮
			$(".notitlebarcls").hide();
        } else {
            $(".notitlebarcls").show();
        }
	});


}

function deleteCwInfo(id) {
	var params = {
		id: id
	};
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.xpages_delete_cw';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			getParentCw();
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}

function changeURLArg(url, arg, arg_val) {
	var pattern = arg + '=([^&]*)';
	var replaceText = arg + '=' + arg_val;
	if (url.match(pattern)) {
		var tmp = '/(' + arg + '=)([^&]*)/gi';
		tmp = url.replace(eval(tmp), replaceText);
		return tmp;
	} else {
		if (url.match('[\?]')) {
			return url + '&' + replaceText;
		} else {
			return url + '?' + replaceText;
		}
	}
	return url + '\n' + arg + '\n' + arg_val;
}

function registerCwFormEvent(cwId, cwSubId) {
	$(".cwUrl").blur(function (e) {
		var cwUrl = $(this).val();
		if (cwUrl != "") {
			if (cwUrl.indexOf("#sid5") < 0) {
				var cwUrl = changeURLArg(cwUrl, 'sid', '@sid');
				$(this).val(cwUrl);
			}
			
		}
	});
	$(".add-cw-tab-btn").off("click").on("click", function () {
		var cwNewSubId = getUUID();
		renderNewCwFormElement(cwId, cwNewSubId,"add");
		renderCwOperation(cwNewSubId);
		$(".cwStyle").change(function () {
			var cwStyle = $(this).val();
			$(".cwStyle").val(cwStyle)
		});
	});
	$(".tabremovecls").off("click").on("click", function () {
		tabRemoveEvent($(this));
	});
	//绑定实时监控输入框的功能
	$(".nav-config-panel[subcwid='" + cwSubId + "']").find("#cwName").bind('input propertychange', function () {
		var cwName = $(this).val();
		//截取栏目名长度
		var strLength = getStrLength(cwName);
		if (strLength > 8) {
			cwName = cutStr(cwName, 8);
		}
		$("#easy-tab-nav-link").find("li[subcwid='" + cwSubId + "']").find(".tabtitlecls").html(cwName);
	});
	renderSelect2EventForCW($(".nav-config-panel[subcwid='" + cwSubId + "']").find(".paddingTop"), {id: "0px", text: "上"});
	renderSelect2EventForCW($(".nav-config-panel[subcwid='" + cwSubId + "']").find(".paddingBottom"), {id: "0px", text: "下"});
	renderSelect2EventForCW($(".nav-config-panel[subcwid='" + cwSubId + "']").find(".paddingLeft"), {id: "0px", text: "左"});
	renderSelect2EventForCW($(".nav-config-panel[subcwid='" + cwSubId + "']").find(".paddingRight"), {id: "0px", text: "右"});
	/*
	var data= [];
	renderSelect2EventForCWCommon(450,$(".nav-config-panel[subcwid='"+cwSubId+"']").find(".cwUrl"),"内容页面",data);
	*/



	$(".select-cwurl-btn").off("click").on("click", function () {
		var subCwId = $(this).parents(".nav-config-panel").attr("subcwid");
		showSelectCwUrlDlg(cwId,subCwId);
	});


    $(".reselect-cwurl-btn").off("click").on("click", function () {
        var subCwId = $(this).parents(".nav-config-panel").attr("subcwid");
        showSelectCwUrlDlg(cwId,subCwId);
    });

    $(".select-text").off("click").on("click", function () {
        var subCwId = $(this).parents(".nav-config-panel").attr("subcwid");
        showSelectCwUrlDlg(cwId,subCwId);
    });


    $(".cwurl-nocontent-type2").off("click").on("click", function () {
        var subCwId = $(this).parents(".nav-config-panel").attr("subcwid");
        var pobj = $(".nav-config-panel[subcwid='" + subCwId + "']");

        pobj.find(".cwurl-select-cls").hide();
        pobj.find(".type2cls").show();
        pobj.find(".type1cls").hide();

        var cwUrlAppId = pobj.find("#cwUrlAppId").val();
        var cwUrlId = pobj.find("#cwUrlId").val();
        if(cwUrlAppId!="" && cwUrlId!=""){
            pobj.find(".show-cwurlapp-btn").show();
        }else{
            pobj.find(".show-cwurlapp-btn").hide();
        }
    });

    $(".cwurl-nocontent-type1").off("click").on("click", function () {
        var subCwId = $(this).parents(".nav-config-panel").attr("subcwid");
        showSelectCwUrlDlg(cwId,subCwId);

    });


    $(".show-cwurl-btn").off("click").on("click", function () {
        var subCwId = $(this).parents(".nav-config-panel").attr("subcwid");
        var pobj = $(".nav-config-panel[subcwid='" + subCwId + "']");

        pobj.find(".cwurl-select-cls").hide();
        pobj.find(".type2cls").show();
        pobj.find(".type1cls").hide();

        var cwUrlAppId = pobj.find("#cwUrlAppId").val();
        var cwUrlId = pobj.find("#cwUrlId").val();
         if(cwUrlAppId!="" && cwUrlId!=""){
             pobj.find(".show-cwurlapp-btn").show();
		}else{
             pobj.find(".show-cwurlapp-btn").hide();
         }
    });

    $(".show-cwurlapp-btn").off("click").on("click", function () {
        var subCwId = $(this).parents(".nav-config-panel").attr("subcwid");
        var pobj = $(".nav-config-panel[subcwid='" + subCwId + "']");

        pobj.find(".cwurl-select-cls").hide();
        pobj.find(".type2cls").hide();
        pobj.find(".type1cls").show();
    });



    $(".return-novalue-icon").off("click").on("click", function () {
        var subCwId = $(this).parents(".nav-config-panel").attr("subcwid");
        var pobj = $(".nav-config-panel[subcwid='" + subCwId + "']");

        pobj.find("#cwUrl").val("");
        pobj.find("#cwUrlAppId").val("");
        pobj.find("#cwUrlId").val("");

        pobj.find(".cwurl-select-cls").show();
        pobj.find(".type1cls").hide();
        pobj.find(".type2cls").hide();


    });


	//AT公式
	$(".awsui-at").atFormula({
		sid: sid
	});
}

function showSelectCwUrlDlg(cwId,subCwId) {
    $("#cw-manage-dlg").dialog("close");

    $("#cwurl-manage-dlg-content").empty();
    var urlStr = "<div class='cwapp-left'></div><div class='cwapp-right-wrap'><div name='oldtype1or2' class='cwapp-right' style='display:none;'></div></div>";
    $("#cwurl-manage-dlg-content").append(urlStr);

    loadAppList(subCwId);

    forbidScroll();
    parent.$(".window-mask-fortool").show();
	$("#cwurl-manage-dlg").dialog({
		title: 内容来源, model: true, draggable: true, width: 750, height: 500,
		buttons: [{
			text: 确定, id: "cwurldlg-ok-btn", cls: "blue cwurldlg-ok-btn", handler: function () {

				if(selectAppNode!=undefined){
                    var id = selectAppNode.id;
                    var appId = selectAppNode.appId;
                    var icon = selectAppNode.icon;
					var icon64 = selectAppNode.icon64;
					var iconFontColor = "";
					var iconFontCode = "";
					if (selectAppNode.parentIconFont != undefined) {
						iconFontColor = selectAppNode.parentIconFont.color;
						iconFontCode = selectAppNode.parentIconFont.code;
					}
					
                    var functionPre = selectAppNode.functionPre;
                    var urlIdentifier = selectAppNode.urlIdentifier;
                    var name = selectAppNode.name;
                    var pid = selectAppNode.pid;
                    var type = selectAppNode.type;

                    var pidNode = appTree.getNodeById(pid);
                    var pname = pidNode.name;
                    var pobj = $(".nav-config-panel[subcwid='" + subCwId + "']");
					if (iconFontCode != undefined && iconFontCode != null && iconFontCode != "") {
						pobj.find(".select-iconfont").show();
						pobj.find(".select-iconimg").hide();
						pobj.find(".select-iconfont").html(iconFontCode);
						pobj.find(".select-iconfont").css("color", iconFontColor);
					} else {
						pobj.find(".select-iconfont").hide();
						pobj.find(".select-iconimg").show();
						pobj.find(".select-icon").attr("src", icon64);
					}
					
                    pobj.find(".select-text").html(pname+" - " +name);

                    pobj.find(".cwurl-select-cls").hide();
                    pobj.find(".type1cls").show();
                    pobj.find(".type2cls").hide();

                    var obj = $(".cwapp-item.active");
                    if(name!=undefined && name!=null && name!=""){
                        $.ajaxSettings.async = false;
                        var functionName =  functionPre+"_getUrl";
                        try {
                            if(typeof(eval(functionName)) == "function") {
                                if(eval(functionName+"()") === false){
                                    return;
                                }else{
                                    setUrlEvent(id,subCwId,appId,type);
                                }
                            } else {
                                setUrlEvent(id,subCwId,appId,type);
                            }
                        } catch(e) {
                            setUrlEvent(id,subCwId,appId,type);
                        }
                        $.ajaxSettings.async = true;
                    }else{
                        $("#cwurl-manage-dlg").dialog("close");
                    }
				}else{
					$.simpleAlert(请选择内容源, "info");

                }



			}
		}, {
			text: 关闭, id: "cwurldlg-close-btn", cls: "cwurldlg-close-btn", handler: function () {
				$("#cwurl-manage-dlg").dialog("close");
			}
		}, {
			text: 开发说明, id: "cwurldlg-dev-btn", cls: "cwurldlg-dev-btn", handler: function () {
                 var url="https://docs.awspaas.com/apps/com.actionsoft.apps.addons.xpages/admin/registercwurl.html";
                 window.open(url);

            }
        }
		],onClose: function () {
            parent.$(".window-icon awsui-iconfont-fortool").hide();
			if(isCwNew =="1"){
				openCwDialogForNew(cwId);
			}else{
                openCwDialogForUpdate(cwId);
			}
			restoreScroll();


        }
	});
	$(".awsui-dialog .dlg-content").css("margin", "0px");
	$(".awsui-dialog .dlg-content").css("border", "none");
	$(".awsui-dialog .dlg-title").css("margin-bottom", "5px");

}


/**
 * 给cw的Url赋值
 * @param id
 * @param subCwId
 * @param appId
 * @param type
 * @returns {boolean}
 */
function setUrlEvent(id,subCwId,appId,type) {

	if(type=="3"){
        //判断url是否存在
        var xpagesContent = $(".xpagesContent[rowid='"+id+"']").text();
        if($(".xpagesContent[rowid='"+id+"']").length==0){
            xpagesContent = $("div[rowid='" + id + "']").find(".xpagesContent").text();//比如dw中没有给xpagesContent 添加rowid
            if(xpagesContent == "" ){
                xpagesContent = $("div[rowid='" + id + "']").find(".xpagesContent").val();
            }
        }
	}else if(type=="2"){
        xpagesContent = $(".cwapp-right").find(".xpagesContent").val();
        if(xpagesContent == "" ){
            xpagesContent = $(".cwapp-right").find(".xpagesContent").text();
            if(xpagesContent == "" ){
                xpagesContent  =  $("#defaultSelectCwUrlContent").val();
			}
        }
    }else if(type=="1"){
		xpagesContent = selectAppNode.xpagesContent;
	}


    if (!xpagesContent) {
        $.simpleAlert('链接未生成或者链接为空', "info", 2000);
        return false;
    } else {
        //回填url
        $(".nav-config-panel[subcwid='" + subCwId + "']").find("#cwUrl").val(xpagesContent);
        $(".nav-config-panel[subcwid='" + subCwId + "']").find("#cwUrlAppId").val(appId);
        $(".nav-config-panel[subcwid='" + subCwId + "']").find("#cwUrlId").val(id);

    }
    $("#cwurl-manage-dlg").dialog("close");
}
function renderSelect2EventForCW(obj, placeholder, newData) {
	var data = [
		{id: "0px", text: "0px"},
		{id: "5px", text: "5px"},
		{id: "10px", text: "10px"},
		{id: "15px", text: "15px"},
		{id: "20px", text: "20px"}
	];
	if (newData != null && newData != undefined) {
		var addFlag = true;
		for (var i = 0; i < data.length; i++) {
			if (data[i].text == newData) {
				addFlag = false;
				break;
			}
		}
		;
		if (addFlag) {
			var eachj = {id: newData, text: newData};
			data.push(eachj);
		}
	}
	var opt2 = {
		width: 144,
		multiple: false,
		tags: true,
		data: data
	};
	/*
	var opt2 = {
		width : 110,
		multiple : false,
		placeholder:placeholder,
		tags:true,
		data:[],
		query: function (query) {
			var dataExt = {results:data};
			dataExt.results.push({id: query.term, text: query.term});
			query.callback(dataExt);
		}
	};
	*/
	$(obj).select2(opt2);
}

function renderSelect2EventForCWCommon(width, obj, placeholder, data, newData) {
	if (newData != null && newData != undefined) {
		var addFlag = true;
		for (var i = 0; i < data.length; i++) {
			if (data[i].text == newData) {
				addFlag = false;
				break;
			}
		}
		;
		if (addFlag) {
			var eachj = {id: newData, text: newData};
			data.push(eachj);
		}
	}
	var opt2 = {
		width: width,
		multiple: false,
		placeholder: placeholder,
		tags: true,
		data: data
	};
	$(obj).select2(opt2);
}


function renderCwOperation(subCwId, operationList) {
	var pObj = $(".nav-config-panel[subcwid='" + subCwId + "']");
	pObj.find("#operationArea-panel").empty();
	var wrapStr = "";
	wrapStr += "<div class='addcwopbtn config-add-btn' subcwid='" + subCwId + "'>+" + 新建操作按钮 + "</div>";
	wrapStr += "<div class='op-desc'>" + 说明 + "：" + 操作按钮可拖动排序 + "</div>";
	wrapStr += "<ul class='cwopmsg-list-header'></ul>";
	wrapStr += "<div class='cwopmsg-list'></div>";
	pObj.find("#operationArea-panel").append(wrapStr);
	var headerstr = "<li class='w40'>" + 名称 + "</li><li  class='w30'>" + 类型 + "</li><li  class='w30'>" + 操作 + "</li>";
	pObj.find(".cwopmsg-list-header").append(headerstr);
	var tablestr = "";
	if (operationList != undefined && operationList.length != 0) {
		for (var i = 0; i < operationList.length; i++) {
			var messageinfo = operationList[i];
			var ext1 = messageinfo.ext1;
			tablestr += '<ul  class="cwopmsg-list-row" rowid="' + messageinfo["id"] + '">';
			tablestr += '<li  class="w40 leftalign" style="padding-left:10px;">' + messageinfo["name"] + '</li>';
			tablestr += '<li  class="w30 middlealign">' + returnTypeText(messageinfo["type"]) + '</li>';
			tablestr += '<li  class="w30 middlealign">';
			tablestr += '<a class="editcwopbtn config-add-btn" rowid="' + messageinfo["id"] + '"  opname="' + messageinfo["name"] + '"  optype="' + messageinfo["type"] + '" ext1="' + ext1 + '">' + 编辑 + '</a> &nbsp;&nbsp;';
			tablestr += '<div style="display:none;" rowid="' + messageinfo["id"] + '"  opname="' + messageinfo["name"] + '"  optype="' + messageinfo["type"] + '"  ext1="' + ext1 + '" >' + messageinfo["content"] + '</div>';
			tablestr += '<a class="deletecwopbtn config-add-btn" rowid="' + messageinfo["id"] + '" >' + 删除 + '</a></li>';
			tablestr += '</li>';
			tablestr += '</ul>';
		}
	}
	pObj.find(".cwopmsg-list").append(tablestr);
	registerOpEvent(subCwId);
}

function returnTypeText(type) {
	var typeText = "";
	if (type == "refresh") {
		//刷新
		typeText = 刷新;
	} else if (type == "space") {
		//间隔
		typeText = 间隔;
	} else if (type == "turn") {
		//展示隐藏
		typeText = 展开收起;
	} else if (type == "url") {
		typeText = 打开URL地址;
	} else if (type == "js") {
		//JS 调用
		typeText = JS代码;
	} else if (type == "html") {
		//html代码
		typeText = HTML代码;
	}
	return typeText;
}

function registerOpEvent() {
	$(".addcwopbtn").off("click").on("click", function () {
		var subCwId = $(this).attr("subcwid");
		showAddOpDlg(subCwId);
	});
	$(".editcwopbtn").off("click").on("click", function () {
		var opid = $(this).attr("rowid");
		var opname = $(this).attr("opname");
		var optype = $(this).attr("optype");
		var ext1 = $(this).attr("ext1");
		var opcontent = $(this).next().html();
		var subCwId = $(this).parents(".nav-config-panel").attr("subcwid");
		showEditOpDlg(subCwId, opid, opname, optype, opcontent, ext1);
	});
	$(".deletecwopbtn").off("click").on("click", function () {
		var opid = $(this).attr("rowid");
		var pid = $(this).parent().attr("rowid");
		var options = {
			title: 提示,
			content: 确定要删除该操作按钮吗 + "？",
			onConfirm: function () {
				$(".cwopmsg-list-row[rowid='" + opid + "']").remove();
			}
		};
		$.confirm(options);
		return false;
	});
	$(".cwopmsg-list").sortable({
		axis: false, helper: 'clone', opacity: 0.8, revert: true, scroll: false, distance: 10, cursor: 'crosshair',
		update: function () {
		}
	});
}

function showAddOpDlg(subCwId) {
	$("#opName").val("");
	$("#opType").val("refresh");
	$("#opContent").val("");
	$("#opExt1").val("");
	$("#urltarget").val("1");
	var opid = getUUID();
	$("#cwop-manage-dlg").dialog({
		title: 添加操作按钮, model: true, draggable: true, width: 550, height: 450,
		buttons: [{
			text: 保存, cls: "blue", handler: function () {
				saveOpData(subCwId, opid);
			}
		}, {
			text: 关闭, handler: function () {
				$("#cwop-manage-dlg").dialog("close");
			}
		}
		]
	});
	$(".awsui-dialog .dlg-content").css("margin", "0px");
	$(".awsui-dialog .dlg-content").css("border", "none");
	$(".awsui-dialog .dlg-title").css("margin-bottom", "5px");
	$(".targetcls").hide();
	$(".turncls").hide();
}

function saveOpData(subCwId, opid) {
	var pObj = $(".easy-content-nav-link").find(".nav-config-panel[subcwid='" + subCwId + "']");
	var opName = $('#opName').val();
	var reg = new RegExp('^[^\\\\\\/:*?\\"<>]+$'); 
	if (!opName) {
		$.simpleAlert('[名称]不允许为空', "info", 2000);
		return false;
	}else{
		    if(!reg.test(opName)){//不能包含特殊字符
			 	$.simpleAlert('名字称不能包含 \\  / : * ? " < >');
			 	return false;
			 } 
	}
	
	var opType = $("#opType").val();
	var opContent = $("#opContent").val();
	var opExt1 = $("#opExt1").val();
	var ext1 = "";
	if (opType == "url") {
		ext1 = $("#urltarget").val();
	} else if (opType == "turn") {
		ext1 = $("#turnflag").val();
	}
	var tablestr = "";
	tablestr += '<ul  class="cwopmsg-list-row" rowid="' + opid + '">';
	tablestr += '<li  class="w40 leftalign" style="padding-left:10px;">' + opName + '</li>';
	tablestr += '<li  class="w30 middlealign">' + returnTypeText(opType) + '</li>';
	tablestr += '<li  class="w30 middlealign">';
	tablestr += '<a class="editcwopbtn config-add-btn" rowid="' + opid + '" opname="' + opName + '"  optype="' + opType + '" ext1="' + ext1 + '">编辑</a> &nbsp;&nbsp;';
	tablestr += '<div style="display:none;" rowid="' + opid + '"  opname="' + opName + '"  optype="' + opType + '"   ext1="' + ext1 + '">' + opContent + '</div>';
	tablestr += '<a class="deletecwopbtn config-add-btn" rowid="' + opid + '" >删除</a></li>';
	tablestr += '</li>';
	tablestr += '</ul>';
	pObj.find(".cwopmsg-list").append(tablestr);
	registerOpEvent();
	$("#cwop-manage-dlg").dialog("close");
}

function updateOpData(subCwId, opid) {
	var pObj = $(".easy-content-nav-link").find(".nav-config-panel[subcwid='" + subCwId + "']");
	var opName = $('#opName').val();
	var reg = new RegExp('^[^\\\\\\/:*?\\"<>]+$'); 
	if (!opName) {
		$.simpleAlert('[名称]不允许为空', "info", 2000);
		return false;
	}else{
		    if(!reg.test(opName)){//不能包含特殊字符
			 	$.simpleAlert('名字称不能包含 \\  / : * ? " < >');
			 	return false;
			 } 
	}
	var opType = $("#opType").val();
	var opContent = $("#opContent").val();
	var opExt1 = $("#opExt1").val();
	var ext1 = "";
	if (opType == "url") {
		ext1 = $("#urltarget").val();
	} else if (opType == "turn") {
		ext1 = $("#turnflag").val();
	}
	var tablestr = "";
	tablestr += '<li  class="w40 leftalign" style="padding-left:10px;">' + opName + '</li>';
	tablestr += '<li  class="w30 middlealign">' + returnTypeText(opType) + '</li>';
	tablestr += '<li  class="w30 middlealign">';
	tablestr += '<a class="editcwopbtn config-add-btn" rowid="' + opid + '" opname="' + opName + '"  optype="' + opType + '" ext1="' + ext1 + '">编辑</a> &nbsp;&nbsp;';
	tablestr += '<div style="display:none;" rowid="' + opid + '"  opname="' + opName + '"  optype="' + opType + '"    ext1="' + ext1 + '">' + opContent + '</div>';
	tablestr += '<a class="deletecwopbtn config-add-btn" rowid="' + opid + '" >删除</a></li>';
	tablestr += '</li>';
	pObj.find(".cwopmsg-list-row[rowid=" + opid + "]").empty();
	pObj.find(".cwopmsg-list-row[rowid=" + opid + "]").append(tablestr);
	registerOpEvent(subCwId);
	$("#cwop-manage-dlg").dialog("close");
}

function showEditOpDlg(subCwId, opid, opname, optype, opcontent, ext1) {
	$("#cwop-manage-dlg").dialog({
		title: "修改操作按钮", model: true, draggable: true, width: 550, height: 450,
		buttons: [{
			text: "保存", cls: "blue", handler: function () {
				updateOpData(subCwId, opid);
			}
		}, {
			text: "关闭", handler: function () {
				$("#cwop-manage-dlg").dialog("close");
			}
		}
		]
	});
	$(".awsui-dialog .dlg-content").css("margin", "0px");
	$(".awsui-dialog .dlg-content").css("border", "none");
	$(".awsui-dialog .dlg-title").css("margin-bottom", "5px");
	$("#opName").val(opname);
	$("#opType").val(optype);
	$("#opContent").val(opcontent);
	if (optype == "url") {
		$("#urltarget").val(ext1);
		$(".targetcls").show();
	} else if (optype == "turn") {
		$("#turnflag").val(ext1);
		$(".turncls").show();
	} else {
		$(".targetcls").hide();
		$(".turncls").hide();
	}
}

function updateCwSort() {
	var arr = document.getElementsByName("eachcwitem");
	var names = "";
	for (var i = 0; i < arr.length; i++) {
		names = names + arr[i].value + "_";
	}
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.xpages_save_cw_sort&t=' + Math.random();
	awsui.ajax.post(url, {cwIdStr: names, templateId: templateId}, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			//$.simpleAlert('保存成功','ok',1000,{model:true});
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}

function updateCwStyleForBtn(type, thiswidth, thisheight, cwId) {
	thisheight = thisheight.replace("px", "");
	if (thisheight == "NaN") {
		thisheight = "300";
	}
	thisheight = parseInt(thisheight);
	var eachCwWidth = thiswidth;
	if (type == "small") {
		if (thiswidth > 1) {
			eachCwWidth = parseInt(thiswidth) - 1;
		} else {
			eachCwWidth = parseInt(thiswidth);
		}
	} else if (type == "large") {
		if (thiswidth < 4) {
			eachCwWidth = parseInt(thiswidth) + 1;
		} else {
			eachCwWidth = parseInt(thiswidth);
		}
	} else if (type == "high") {
		var stepHeightNumber = parseInt(stepHeight);
		thisheight = thisheight + stepHeightNumber;
	} else if (type == "low") {
		//处理height
		var stepHeightNumber = parseInt(stepHeight);
		thisheight = thisheight - stepHeightNumber;
	}
	//去后台更改尺寸
	updateCwSize(cwId, eachCwWidth, thisheight);
}

 

function updateCwSize(cwId, width, height) {
	var params = {
		id: cwId,
		templateId: templateId,
		width: width,
		height: height
	};
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.xpages_update_cw_size';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			$.simpleAlert("保存成功", "ok");
			getParentCw();
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}


// 加载注册列表
function loadAppList(subCwId) {
    $.simpleAlert("正在加载，请稍候...", "loading", 3000, {model: true});
    var params = {};
    var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.xpages_load_register_apps';
    awsui.ajax.post(url, params, function (responseObject) {
        if (responseObject['result'] == 'ok') {
            $.simpleAlert("close");
            var appList = responseObject["data"]['list'];
            var appTreeList = responseObject["data"]['appList'];
            renderXpagesAppUrlDlg(subCwId,appList,appTreeList);

        } else {
            $.simpleAlert("close");
            $.simpleAlert(responseObject['msg'], responseObject['result']);
        }
    }, 'json');
}


var appTree;
function renderXpagesAppUrlDlg(subCwId,appList,appTreeList){
    $("#cwurl-manage-dlg-content").empty();
    var urlStr = "<div class='cwapp-left'><div class='cwapp-left-tree'></div></div><div class='cwapp-right-wrap'><div name='oldtype1or2' class='cwapp-right' style='display:none;'></div></div>";
    $("#cwurl-manage-dlg-content").append(urlStr);

    var appSettings = { //标准
        dataModel:{
            data:appTreeList
        },event:{
            onClick:selectXpagesAppNode
        }
    };
    appTree = awsui.tree.init($(".cwapp-left-tree"), appSettings);
    $(".cwapp-left-tree").css("height","400px");



    var urlStr ="";
    var contentStr = "";
    for (var i = 0; i < appList.length; i++) {
        var  systemName = appList[i].systemName;
        var  appId = appList[i].appId;
        var  functionPre = appList[i].functionPre;
        var  urlIdentifier = appList[i].urlIdentifier;
        var  id = appList[i].id;
        var  type = appList[i].type;
        var  xpagesContent = appList[i].xpagesContent;

        //contentStr += "<div class='item cwapp-item'  functionpre ='"+functionPre+"'  urlidentifier='"+urlIdentifier+"' rowid='" + id + "' type='" + type + "' appid='" + appId + "'>";
        //contentStr += systemName;
        if (appList[i].type == "3") {
        urlStr += "<div rowid='" + appList[i].id + "' class='cwapp-right-newDiv'  style='display:none;width: 500px;float: left;padding: 5px 10px;'>";
        urlStr += xpagesContent;
        urlStr += "</div>"
        }else{
            //contentStr += "<textarea class='xpagesContent' rowid='" + appList[i].id + "'  style='display:none;'>" + xpagesContent + "</textarea>";

        }

    }

    $(".cwapp-left").append(contentStr);
    $(".cwapp-right-wrap").append(urlStr);



    var cwUrlAppId = $(".nav-config-panel[subcwid='" + subCwId + "']").find("#cwUrlAppId").val();
    var cwUrlId = $(".nav-config-panel[subcwid='" + subCwId + "']").find("#cwUrlId").val();
    if(cwUrlAppId!="" && cwUrlId!=""){
        appTree.selectNode(cwUrlId);
        var defaultNode = appTree.getNodeById(cwUrlId);
        selectXpagesAppNode(defaultNode);

        var type = defaultNode.type;
        if(type !="3"){
            $(".cwapp-right").find(".xpagesContent").val("");
		}
	}else{
        $(".cwapp-right").show();
    	var noDataHtml ="";
    	noDataHtml+='<div class="cwurl-nodata" style="text-align:center;padding-top:100px">';
        //noDataHtml+='<img class="cwurl-no-record-img" src="../apps/com.actionsoft.apps.addons.xpages/img/icon_idea.png" width="100" height="100">';
        noDataHtml+='<img class="cwurl-no-record-img" src="../commons/js/jquery/themes/default/ui/images/messagePage/info.png" width="100" height="100">';

        noDataHtml+='<div class="cwurl-no-record-txt"   >&nbsp;请在左侧选择一个内容来源</div>';
        noDataHtml+='</div>';
    	$(".cwapp-right").append(noDataHtml);
	}



}

var selectAppNode;
function selectXpagesAppNode(treeNode){
	var treeType = treeNode.nodetype;
    selectAppNode = treeNode;
    if(treeType=="2"){
        var rowid = treeNode.id;
        var appId = treeNode.appId;
        var name = treeNode.name;
        var type = treeNode.type;
        var pid = treeNode.pid;
        var pidNode = appTree.getNodeById(pid);
        var pname = pidNode.name;
        var xpagesContent = treeNode.xpagesContent;
        $(".cwapp-right,.cwapp-right-newDiv").hide();
        if (type == "3") {
             $("div[rowid='" + rowid + "']").show();
        } else {
            //var xpagesContent = $(this).find(".xpagescontent").val();
            //旧机制
            var oldtype1or2 = $("div[name='oldtype1or2']");
            if (type == "2") {

                oldtype1or2.empty();
                oldtype1or2.append(xpagesContent);
                var subcwid = $("#cw-manage-dlg-content").find("li.current").attr("subcwid");
                var cwUrlAppId = $("#easy-content-nav-link").find(".nav-config-panel[subcwid='" + subcwid + "']").find("#cwUrlAppId").val();
                var cwUrlId = $("#easy-content-nav-link").find(".nav-config-panel[subcwid='" + subcwid + "']").find("#cwUrlId").val();

                if(cwUrlAppId!="" && cwUrlId!="" && appId == cwUrlAppId){
                    var url = $(".nav-config-panel[subcwid="+subcwid+"]").find("#cwUrl").val();
                    $(".cwapp-right").find(".xpagesContent").val(url);
                    $("#defaultSelectCwUrlContent").val(url);
				}

            }else if(type == "1"){
                oldtype1or2.empty();
                xpagesContent='';
                xpagesContent+='<div class="type1-simple-wrap" style="text-align:center;padding-top:100px">';
                xpagesContent+='<img class="type1-simple-img" src="../commons/js/jquery/themes/default/ui/images/messagePage/ok.png" width="100" height="100">';
                xpagesContent+='<div class="type1-simple-txt" >'+name+'</div>';
                xpagesContent+='<div class="type1-simple-txt" >（'+pname+'）</div>';
                xpagesContent+='</div>';
                oldtype1or2.append(xpagesContent);
            } else {
                var contentStr = "";
                contentStr += "<textarea class='url xpagesContent' readonly rowid='" + rowid +"' >" + xpagesContent + "</textarea>";
                oldtype1or2.empty();
                oldtype1or2.append(contentStr);
            }
            oldtype1or2.show();
        }

	}

}
