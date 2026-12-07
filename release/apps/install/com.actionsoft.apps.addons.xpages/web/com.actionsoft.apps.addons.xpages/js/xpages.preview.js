var loadIconUrl="";
var colorStyleMain="blackc";
var boxShadow;
var borderRadius;
var transparent="1";
var cwListGlobal;
var hasScroll=false;
$(document).ready(function(){
	//滚动条占padding的空间， 当padding没有设置或者已经设置但是宽度小于滚动条， 那么多余的宽度就会占content内容宽度
 	//setTimeout(function(){
		renderMyXpages();
	//},50);

	 
	//if(window.parent.$("#main-frm").length==0){
	$(window).off("resize.renderMyXpages").on("resize.renderMyXpages", function () {
			var resizeFlag="";
			if(hasScrollbar()){
				resizeFlag="resize";
			}
			resizeMyXpages(cwListGlobal,resizeFlag);
			//renderMyXpages();
		 });
    // } 
	
	 
});

function resizeMyXpages(cwList,resizeFlag){
	 var clientWidth = document.documentElement.clientWidth || document.body.clientWidth;
	 for (var i=0; i < cwList.length; i++) {
		    var allWidth=returnAllWidth(resizeFlag);
		    allWidth=allWidth-parseInt(templateInfo[0].paddingLeft.replace("px",""))-parseInt(templateInfo[0].paddingRight.replace("px",""));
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
			//width=windowWidthCw(eachCwWidth,width);
			width=width+"px";
			var height=parseInt(height)+"px";
			
			var eachobj=$(".each-cwshow-item[rowid='" + cwList[i].id + "']");
			if($(eachobj).length>0){
				$(eachobj).css("width",width);
				
				$(eachobj).attr("divwidth",width);
				$(eachobj).attr("divheight",height);
			}
	};
	
	/*
	for (var i=0; i < cwList.length; i++) {
		  var subList=cwList[i]["subList"];
		  var cwId=cwList[i].id;
		  var cwInfo=cwList[i];
		  var cwHeight=cwInfo["height"];
		  if(subList.length>1){
				for (var j=0; j < subList.length; j++) {
		  		    var subCwId =subList[j].id;
		  		    var url=$("#"+subCwId).attr("src");
		  		    $("#"+subCwId).attr("src",url);
			    };
			
		  }else{
			  var cwSubInfo=subList[0];
			  var subCwId=cwSubInfo.id;
			  var url=$("#"+subCwId).attr("src");
		      $("#"+subCwId).attr("src",url);
		  }
				
	};
	*/
	
	
	
}

function renderMyXpages(){
	getParentCwForPreview();
	renderTemplateInfo();
}

function returnMportal3(pcolor){
	     var mainColor="blackc";
		 if(pcolor=="mskin_color1"){
		 	mainColor="blackc";
		 }else  if(pcolor=="mskin_color2"){
		 	mainColor="greenc";
		 }else  if(pcolor=="mskin_color3"){
		 	mainColor="orangerc";
		 }else  if(pcolor=="mskin_color4"){
		 	mainColor="zic";
		 }else  if(pcolor=="mskin_color5"){
		 	mainColor="hulan";
		 }else  if(pcolor=="mskin_color6"){
		 	mainColor="yellow";
		 }
		 return mainColor;
}

function renderTemplateInfo(){
	var tempate=templateInfo[0];
	var backgroundFlag=tempate.backgroundFlag;
	var background=tempate.background;
	var templateJs=tempate.templateJs;
	var paddingTop=tempate.paddingTop;
	var paddingBottom=tempate.paddingBottom;
	var paddingLeft=tempate.paddingLeft;
	var paddingRight=tempate.paddingRight;
	var colorStyle=tempate.colorStyle;
	boxShadow=tempate.boxShadow;
	borderRadius=tempate.borderRadius;
	transparent=tempate.transparent;
	
	if(colorStyle!=undefined && colorStyle!=null && colorStyle!=""){
		if (typeof window.parent.$ === 'function') {
			if (window.parent.$("#main-frm").length != 0) {
				var pcolor = window.parent.$("#main-frm").attr("mcolor");
				if(pcolor!=undefined  && pcolor!=null  && pcolor!=""){
					colorStyleMain = returnMportal3(pcolor);
				}else{
					colorStyleMain = colorStyle;
				}
			} else {
				colorStyleMain = colorStyle;
			}
		}else{
			colorStyleMain = colorStyle;
		}
		
	}
	
	loadIconUrl=tempate.loadingIcon;
	if(backgroundFlag=="1"){
		//使用背景色
		if(background==""){
			background="FFFFFF";
		} 
	    $("body").css("background","#"+background);
	}else if(backgroundFlag=="2"){
		//使用背景图
		if(background!=""){
		  $("body").css("background-image","url("+background+")");
		} 
	}
	//页面加载js
	if(templateJs!=""){
		 $("body").append("<script>"+ templateJs +"</script>");
		
	}
	
	$("body").css("padding-top",paddingTop);
	$("body").css("padding-bottom",paddingBottom);
	$("body").css("padding-left",paddingLeft);
	$("body").css("padding-right",paddingRight);
	
}

function renderCwFormElement(cwId,cwSubId){
	var htmlStr=$(".cw-default-element").html();
	$("#easy-tab-nav-link").find("li").first().attr("subcwid",cwSubId);
	
	$("#easy-content-nav-link").find(".nav-config-panel").first().append(htmlStr);
	$("#easy-content-nav-link").find(".nav-config-panel").attr("subcwid",cwSubId);
}

function renderNewCwFormElement(cwId,cwSubId){
    var htmlStr=$(".cw-default-element").html();
    $("#easy-content-nav-link").append("<div class='nav-config-panel' subcwid='"+cwSubId+"'>"+htmlStr+"</div>");
    $("#easy-tab-nav-link").append("<li class='nav-config-li' subcwid='"+cwSubId+"'>新窗体</li>");
    $("#easy-content-nav-link").find(".nav-config-panel[subcwid='"+cwSubId+"']").find("#cwName").val("新窗体");
    easyTabInit("easy-tab-nav-link","easy-content-nav-link");
     
    $("#easy-tab-nav-link").find("li").removeClass("current");
    $("#easy-tab-nav-link").find("li[subcwid='"+cwSubId+"']").addClass("current");

    $("#easy-content-nav-link").find(".nav-config-panel").css("display","none");
    $("#easy-content-nav-link").find(".nav-config-panel[subcwid='"+cwSubId+"']").css("display","block");
	
	registerCwFormEvent(cwId,cwSubId);
}


function getParentCwForPreview(id){
   var params = {
		templateId: templateId
	};
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.xpages_get_parent_cw';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			var cwList = responseObject["data"]["cwList"];
			if(cwList.length==0){
				//空白页面如果是管理员 可以有设计的快捷入口
					var html = "";
					html += '<div class="cwshow-content-iframe-panel" style="text-align:center;">';
					html += '<img class="apps-no-record-img" src="../apps/com.actionsoft.apps.addons.xpages/img/xpages-no-config.png" width="100" height="100">';
					html += '<div class="apps-no-record-txt" >&nbsp;XPages空页面</div>';
					if(canManageTemplate == "1"){
						var templateDesignUrl = "./w?sid="+sid+"&cmd=com.actionsoft.apps.addons.xpages_template_design_page&id="+templateId;
					    html += '<div class="apps-no-record-txt" >&nbsp;<a href="'+templateDesignUrl+'" target="_blank" style="color:#005CFF;">点击设计</a></div>';
					}
					html += '</div>';
					$("body").append(html);
			}else{
				cwListGlobal=cwList;
				renderParentCwElementForPreview(cwList); 
			}
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
	

}

function renderParentCwElementForPreview(cwList){
	$("body").empty();
	
	var htmlStr="";
	for (var i=0; i < cwList.length; i++) {
		    var line=cwList[i].line;
		    var lineindex=cwList[i].lineindex;
		    var linecount=cwList[i].linecount;
		    var allWidth=returnAllWidth();
		    allWidth=allWidth-parseInt(templateInfo[0].paddingLeft.replace("px",""))-parseInt(templateInfo[0].paddingRight.replace("px",""));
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
			//width=windowWidthCw(eachCwWidth,width);
			width=width+"px";
			var height=parseInt(height)+"px";
			
		if($(".each-cwshow-item[rowid='" + cwList[i].id + "']").length==0){
			if(borderRadius==""){
				borderRadius="0px";
			}
			 
			if(lineindex=="0"){
				htmlStr="";
				//htmlStr+='<div class="cwrow">';
			}
			 
		  	htmlStr+='<div  class="each-cwshow-item '+colorStyleMain+'_tab" rowid="'+cwList[i].id+'" style="width:'+width+';height:'+height+';border-radius:'+borderRadius+';box-shadow:'+boxShadow+';margin-top:'+marginTop+';margin-bottom:'+marginBottom+';margin-left:'+templateInfo[0].marginLeft+';margin-right:'+templateInfo[0].marginRight+';"  divwidth="'+width+'" divheight="'+height+'" eachcwwidth="'+eachCwWidth+'" line="'+line+'" lineindex="'+lineindex+'" linecount="'+linecount+'" >';
 		  	htmlStr+='     <div id="easy-outer-nav-cwshowwrap_'+cwList[i].id+'" rowid="'+cwList[i].id+'" class="easy-outer-nav-cwshowwrap"></div>';
		  	htmlStr+='</div>';
			
		  	if((parseInt(lineindex)+1)==parseInt(linecount)){
		  		//htmlStr+='</div>';
		  		$("body").append(htmlStr);
		  	}

	
		}
	};
	
	for (var i=0; i < cwList.length; i++) {
		  var subList=cwList[i]["subList"];
		  var cwId=cwList[i].id;
		  var cwInfo=cwList[i];
		  var cwHeight=cwInfo["height"];
		  if(subList.length>1){
		  	var tabStr="";
		  	tabStr+='       <div id="easy-outer-nav-cwshow_'+cwId+'" class="easy-outer-nav-cwshow">';
			tabStr+='		         <ul id="easy-tab-nav-cwshow_'+cwId+'" class="easy-tab-nav-cwshow cwshow-title-bar" rowid="'+cwId+'">';
			tabStr+='		         </ul>';
			tabStr+='		         <div id="easy-content-nav-cwshow_'+cwId+'" class="easy-content-nav-cwshow cwshow-content-panel">';
			tabStr+='		         </div>';
			tabStr+='		 </div>';
		  	$("#easy-outer-nav-cwshowwrap_"+cwId).append(tabStr);
		  	//渲染tab
		  	var cwStyle="0";
		  	for (var j=0; j < subList.length; j++) {
		  		    cwStyle=subList[j].cwStyle;//0 无标题 1简约  2竖线 3横线 4方块 5梯形
				    renderNewCwShowElementForPreview(cwId,subList[j].id,subList[j],cwInfo,j);
			};
			
			
			$("#easy-tab-nav-cwshow_"+cwId).find("li").off("click").on("click",function(){
				 var mainColor=returnMainColor(colorStyleMain);
				 var cwStyle=$(this).attr("cwstyle");
				 var subCwId=$(this).attr("subcwid");
				 var cwId=$(this).parent().attr("rowid");
				 
				 var index=$(this).attr("index");
				 var url=$(this).attr("url");
		    	 if(index!=0 && $("#"+subCwId).attr("src")!=url){
		    		 //$("#"+subCwId).attr("src",url);
                     $("#"+subCwId).attr("src",encodeURI(url));
		    	 }
		    	 
		    	 
				$(this).siblings("li").removeClass("current");
				$(this).addClass("current");
				
				$("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find(".tab-tit-02").hide();
				$("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find(".tx-panelext").hide();
				if(cwStyle=="1"){
					//简约
					$("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find("li").css("background","none");
					$("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find("li").css("color","#adadad");//adadad to 000000
                    $("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find(".current").css("color","#000000");
				}else if(cwStyle=="2"){
					//竖线
					$("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find("li").css("background","none");
					$("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find("li").css("color","#adadad");//adadad to 000000
					$("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find("li").css("border-left","none");
					$("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find("li").css("height","35px");
					$("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find("li").css("line-height","35px");
					$("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find("li").css("margin","0px");
					$("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find(".current").css("border-left","3px solid #"+mainColor);
					$("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find(".current").css("height","20px");
					$("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find(".current").css("line-height","20px");
					$("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find(".current").css("margin","7px 0px 7px 10px");
                    $("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find(".current").css("color","#000000");

                }else if(cwStyle=="3"){
					//横线
					$("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find("li").css("background","none");
					$("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find("li").css("color","#adadad");//adadad to 000000
					
					$("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find("li").css("border-left","none");
					$("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find("li").css("height","35px");
					$("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find("li").css("line-height","35px");
					$("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find("li").css("border-bottom","none");
					$("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find(".current").css("border-bottom","3px solid #"+mainColor);
					$("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find(".current").css("height","33px");
                    $("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find(".current").css("color","#000000");

                }else if(cwStyle=="4"){
					//方块
					
					
				}else if(cwStyle=="5"){
					//梯形
					$("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find("li").each(function(index,ele){
						$(ele).next(".tab-tit-02").css("display","none");
					});
					$("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find(".tx-panelext[subcwid='"+subCwId+"']").show();
					$("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find("li[subcwid='"+subCwId+"']").css("margin-right","0px");
					$("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-bar").find(".tx-panelext[subcwid='"+subCwId+"']").css("border-bottom","35px solid #"+mainColor);
				}else{
					
				}
				
			});
			
			//默认定位到第一个
			$("#easy-tab-nav-cwshow_"+cwId).find("li").first().click();

			
		  }else{
		  	//渲染单个 无TAB
			  if (subList.length <= 0) {
				  wrongConfigEvent(cwId);
				  continue;
			  }
		  	var cwSubInfo=subList[0];
		  	var activeSub = cwSubInfo["isActive"];
		  	var subCwId = cwSubInfo["id"];
		  	if(activeSub=="" || activeSub=="true" || activeSub=="TRUE"){
                if(cwSubInfo==undefined){
					wrongConfigEvent(cwId);
                }else{
                    var cwScroll=cwSubInfo.cwScroll;
                    var cwStyle=cwSubInfo.cwStyle;//0 无标题 1简约  2竖线 3横线 4方块 5梯形
                    var cwUrl=cwSubInfo["cwUrl"];
                    var fontSize=cwSubInfo["fontSize"];
                    var fontFamily=cwSubInfo["fontFamily"];
                    var isBold=cwSubInfo["isBold"];
                    var isItalic=cwSubInfo["isItalic"];
                    var paddingLeft=cwSubInfo["paddingLeft"];
                    var paddingRight=cwSubInfo["paddingRight"];
                    var paddingTop=cwSubInfo["paddingTop"];
                    var paddingBottom=cwSubInfo["paddingBottom"];
                    var isActive=cwSubInfo["isActive"];
                    var paddingTopH=paddingTop.replace("px","");
                    var paddingBottomH=paddingBottom.replace("px","");

                    var cwTitleBarHeight=35;
                    var frameH=(parseInt(cwHeight)-cwTitleBarHeight)+"px";
                    if(cwStyle=="0"){
                        //无标题风格
                        //frameH= (parseInt(cwHeight)-10)+"px";
                        frameH= parseInt(cwHeight)+"px";
                    }
                    frameH=frameH.replace("px","");
                    frameH=parseInt(frameH)-parseInt(paddingTopH)-parseInt(paddingBottomH);
                    frameH=frameH+"px";

                    var str="<div class='content-wrap'>";
                    if(cwStyle=="0"){
                        //无标题风格
                    }else{
                        str+="<div class='cwshow-title-bar' rowid='"+cwId+"'>";//标题栏
						str += "	<div class='cwshow-title-text' subcwid='" + subCwId + "'>" + subList[0].cwNameI18N + "<span class='xpages-bubble' subcwid='" + subCwId + "'></span></div>";//标题栏
                        str+='	<div style="display:block;" class="tab-tit-01" subcwid="'+subCwId+'"></div>';
                        str+='</div>';

                    }
                    str+="<div class='cwshow-content-iframe-wrap' >";
                    if(subList[0].cwUrl!=null && subList[0].cwUrl!=undefined && subList[0].cwUrl!=""){
                        if(isActive=="" || isActive=="true" || isActive=="TRUE"){
                            var loadingIcon="../commons/img/waiting.gif";
                            var loadingUrl="./w?sid="+sid+"&cmd=com.actionsoft.apps.addons.xpages_loading_page&templateId="+templateId;
                            if(loadIconUrl!=""){
                                nowLoadIconUrl=loadIconUrl;
                            }
                            str+="<div class='cwshow-content-iframe-panel' style='padding-left:"+paddingLeft+";padding-right:"+paddingRight+";padding-top:"+paddingTop+";padding-bottom:"+paddingBottom+";height:"+frameH+";'>";
                            str+="<iframe src='"+loadingUrl+"' id='"+subCwId+"' pid='"+cwId+"' cwistab='2' fontsize='"+fontSize+"'  scrolling='"+cwScroll+"' mcolor='"+colorStyleMain+"' transparent='"+transparent+"' frameborder='0' allowfullscreen='true' webkitallowfullscreen='true' style='height:"+frameH+";width:100%;'></iframe>";
                            str+="</div>";
                        }
					} else {
                        if(cwStyle=="0"){
                            cwTitleBarHeight = 0;
                        }
                        var messageheight=(parseInt(cwHeight)-cwTitleBarHeight)+"px";
                        str+='<div class="awsui-message-page-wrap" style="height:'+messageheight+'">';
                        str+='<div class="awsui-message-page">';
                        str+='<div class="content">';
                        str+='<span class="icon" message-type="no_content"></span>';
						str += '<span class="title">' + 暂未配置内容 + '</span>';
                        str+='</div>';
                        str+='</div>';
                        str+='</div>';

                    }
                    str+="</div>";

                    str+="</div>";
                    $("#easy-outer-nav-cwshowwrap_"+cwId).append(str);
                    awsuiMessagePage();

                    //---- 标题字体样式设置----------
                    //倾斜
                    if(isItalic=="2"){
                        $("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-text").css("font-style","italic");
                    }
                    //加粗
                    if(isBold=="2"){
                        $("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-text").css("font-weight","bold");
                    }
                    //字体
                    if(fontFamily){
                        $("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-text").css("font-family",fontFamily);
                    }
                    //字号
                    if(fontSize){
                        $("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-text").css("font-size",fontSize);
                    }
                    //---- 标题字体样式设置----------

                    var mainColor=returnMainColor(colorStyleMain);
                    if(cwStyle=="1"){
                        //简约
                    }else if(cwStyle=="2"){
                        //竖线
                        $("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-text").css("border-left","3px solid #"+mainColor);
                        $("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-text").css("height","17px");
                        $("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-text").css("line-height","17px");
                        $("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-text").css("margin","10px 0px 0px 10px");
                    }else if(cwStyle=="3"){
                        //横线
                        $("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-text").css("border-bottom","3px solid #"+mainColor);
                        $("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-text").css("height","28px");
                        $("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-text").css("line-height","25px");
                        $("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-text").css("margin","5px 0px 0px 5px");
                    }else if(cwStyle=="4"){
                        //方块
                        $("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-text").addClass(colorStyleMain);
                        $("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-text").css("color","#ffffff");
                        $("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-text").css("padding","0px 10px");

                    }else if(cwStyle=="5"){
                        //梯形
                        $("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-text").addClass(colorStyleMain);
                        $("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-text").css("color","#ffffff");
                        $("#easy-outer-nav-cwshowwrap_"+cwId).find(".cwshow-title-text").after("<div class='tx-panel '></div>");
                        $("#easy-outer-nav-cwshowwrap_"+cwId).find(".tx-panel").css("border-bottom","35px solid #"+mainColor);
                    }else{

                    }


                    if($.browser.isFirefox || $.browser.isIE){
                    	var urltemp = encodeURI(subList[0].cwUrl);
                    	setUnTabUrl(subCwId,urltemp);
                    }else{
                        $('#'+subCwId).attr("src",encodeURI(subList[0].cwUrl));
                    }

                    renderCwOpInPreview($("#easy-outer-nav-cwshowwrap_"+cwId).find(".tab-tit-01[subcwid="+subList[0].id+"]"),cwSubInfo);
                }


			}else{
                $("#easy-outer-nav-cwshowwrap_"+cwId).parent().hide();
			}

		  }
		  	
		  	    var tempate=templateInfo[0];
				var backgroundFlag=tempate.backgroundFlag;
				var background=tempate.background;
		  		if(backgroundFlag=="1"){
					//使用背景色
					if(background==""){
						background="FFFFFF";
					}
				    $("#easy-outer-nav-cwshowwrap_"+cwId).css("background","#"+background);
				}else if(backgroundFlag=="2"){
					//使用背景图
					if(background!=""){
				 	//  $("#easy-outer-nav-cwshowwrap_"+cwId).css("background-image","url("+background+")");
					}
				}
		  		
		  		//透明度
		  		if(0< parseFloat(transparent) && parseFloat(transparent)<1){
		  			/*
		  			$(".each-cwshow-item").css("background","rgba(255, 255, 255, "+transparent+")");
		  			$(".content-wrap").css("background","rgba(255, 255, 255, "+transparent+")");
		  			$(".cwshow-title-bar").css("background","rgba(255, 255, 255, "+transparent+")");
		  			$(".easy-outer-nav-cwshow").css("background","rgba(255, 255, 255, "+transparent+")");
		  			*/
		  			$(".each-cwshow-item").css("background","rgba(255, 255, 255, "+transparent+")");
		  			$(".content-wrap").css("background","none");
		  			$(".cwshow-title-bar").css("background","none");
		  			$(".easy-outer-nav-cwshow").css("background","none");
		  			
		  		}
		  		
				
	};
	
	
	//if(hasScrollbarForDesign() || hasScroll){
		//如果有滚动条 重新resize
	resizeMyXpages(cwListGlobal, "resize");
	$("body").append("<div class='bottom-target'></div>");
	var h = $(".bottom-target").offset().top - $(window).scrollTop();
	$("body").css("height", h + "px");
	
	//}
	
}

function wrongConfigEvent(cwId) {
	var singleHtml = "";
	var messageheight = $("#easy-outer-nav-cwshowwrap_" + cwId).height();
	singleHtml += "<div class='single-content-panel' style='height:" + messageheight + "px;'>";
	singleHtml += '<div class="awsui-message-page">';
	singleHtml += '<div class="content">';
	singleHtml += '<span class="icon" message-type="error"></span>';
	singleHtml += '<span class="title">&nbsp;' + 配置有误 + '</span>';
	singleHtml += '</div>';
	singleHtml += '</div>';
	singleHtml += '</div>';
	$("#easy-outer-nav-cwshowwrap_" + cwId).append(singleHtml);
	awsuiMessagePage();
}

function setUnTabUrl(subCwId,url){
	var url = url+"&timestamp=" + new Date().getTime();
    setTimeout(function() {
        $('#'+subCwId).attr("src",url);
    },200);
};



function renderCwOpInPreview(obj,cwSubInfo){
	var operationArea=cwSubInfo["operationAreaDesc"];
	var cwSubId=cwSubInfo["id"];
	var turnFlag="1";
	if(operationArea.length>0){
		for (var k=0; k < operationArea.length; k++) {
			var str="";
			var eachOpInfo=operationArea[k];
			var id=eachOpInfo.id;
			var name=eachOpInfo.name;
			var nameI18N = eachOpInfo.nameI18N;
			var type=eachOpInfo.type;
			var content=eachOpInfo.content;
			var contentI18N = eachOpInfo.contentI18N;
			var ext1=eachOpInfo.ext1;
			var opContent = nameI18N;
			
			if(type=="html"){
			      opContent=content;
		    }
	        if(type=="turn"){
				content = contentI18N;
	        	turnFlag = ext1;
	        	if(content!=null && content!=undefined && content!=""){
					var showText = opContent = content.split("|")[0];
					var hideText = opContent = content.split("|")[1];
	        	   if(turnFlag=="1"){
	        		     opContent=showText;//默认显示隐藏的text
		    	   	 }else{
		    	   		 opContent=hideText;//默认显示隐藏的text
		    	   	 }
	        	   
	        	}
	        }
	        str+='<span class="eachcw-op" opid="'+id+'" subcwid="'+cwSubId+'" name="'+name+'"  type="'+type+'"  ext1="'+ext1+'" >';
	        str+= opContent;
	        str+='<span class="eachcw-op-hiddencontent" subcwid="'+cwSubId+'" name="'+name+'"  type="'+type+'"  style="display:none;">'+content+'</span>';
	        str+='</span>';
	        $(obj).append(str);
	        
	        if(type=="turn"){
	        	 if(turnFlag=="1"){
	        		 //默认展开  先设置成不显示 再处理展示
	    	   		 var opHtml = $(".eachcw-op[opid='"+id+"']").html();
	    	   		 var pid=$('#'+cwSubId).attr("pid");
	    	   		 $('#'+cwSubId).parents().find(".cwshow-title-bar[rowid='"+pid+"']").next().find(".cwshow-content-iframe-panel").hide();
	    	   		 turnEvent($(".eachcw-op[opid='"+id+"']"),content,cwSubId,pid,opHtml);
	    	   	 }else{
	    	   		 var opHtml = $(".eachcw-op[opid='"+id+"']").html();
	    	   		 var pid=$('#'+cwSubId).attr("pid");
	    	   		 $('#'+cwSubId).parents().find(".cwshow-title-bar[rowid='"+pid+"']").next().find(".cwshow-content-iframe-panel").show();
	    	   		 turnEvent($(".eachcw-op[opid='"+id+"']"),content,cwSubId,pid,opHtml);
	    	   	 }
	        }
	        
		};
	}
	
	
	//处理按钮问题
	$(".eachcw-op").off("click").on("click",function(){
		var content=$(this).attr("content");
		var type=$(this).attr("type");
		var cwSubId=$(this).attr("subcwid");
		var ext1=$(this).attr("ext1");
		var content=$(this).find(".eachcw-op-hiddencontent").text();
		var opHtml = $(this).html();
		var pid=$('#'+cwSubId).attr("pid");
		if(type=="turn"){
			//展示隐藏 处理整个父窗体的
			turnEvent($(this),content,cwSubId,pid,opHtml);
		} 
	});
	
	$(obj).find(".eachcw-op").each(function(i,ele){
		var type=$(ele).attr("type");
		var content=$(ele).find(".eachcw-op-hiddencontent").text();
		var cwSubId=$(this).attr("subcwid");
		var ext1=$(this).attr("ext1");
		var opHtml = $(this).html();
		var pid=$('#'+cwSubId).attr("pid");
		if(type=="refresh" && content!=""){
			//定时刷新
			
			var qrTimeStr=parseInt(content)*1000;
		    //开启定时器  定时刷新
			qrTimer=setInterval(function(){
			$('#'+cwSubId).attr('src', $('#'+cwSubId).attr('src'));
			},qrTimeStr);
		
		}else if(type=="js"){
			//JS 调用
			 eval(content);
		}
		
	});
	
	
	//处理按钮问题
	$(".eachcw-op").off("click").on("click",function(){
		var content=$(this).attr("content");
		var type=$(this).attr("type");
		var cwSubId=$(this).attr("subcwid");
		var ext1=$(this).attr("ext1");
		var content=$(this).find(".eachcw-op-hiddencontent").text();
		var opHtml = $(this).html();
		var pid=$('#'+cwSubId).attr("pid");
		
		if(type=="refresh"){
			//刷新
			$('#'+cwSubId).attr('src', $('#'+cwSubId).attr('src'));
		}else if(type=="space"){
			//间隔不处理
			
		}else if(type=="turn"){
			//展示隐藏 处理整个父窗体的
			if(ext1=="1"){
				 
				 
			}else if(ext1=="2"){
				 
			}
			turnEvent($(this),content,cwSubId,pid,opHtml);
			
		}else if(type=="url"){
			if(ext1=="1"){
				//当前页面
				window.location.href=content;
			}else if(ext1=="2"){
				//新窗口
				 window.open(content);
			}else if(ext1=="3"){
				    //侧边栏
					var width="70%";
					if($(window).width()*0.7<800){
						width="800px";
					}
					$.openSidebar({
						url: content,
						title:"" ,
						closeText: "收起",
						width: width,
						isMode: false,
						duration: "slow",
						iframeId: "xpagestargeturl"
					});
				
			}else{
			  window.open(content);
			}
		}else if(type=="js"){
			//JS 调用
			 //eval(content);
		}else if(type=="html"){
			//html代码
			
		}
	});
}

function turnEvent(obj,content,cwSubId,pid,opHtml){
	if(content!=null && content!=undefined && content!=""){
	    var showText=content.split("|")[0];
	    var hideText=content.split("|")[1];
    	if( $('#'+cwSubId).parents().find(".cwshow-title-bar[rowid='"+pid+"']").next().find(".cwshow-content-iframe-panel").is(":visible") == true){
	         opHtml=opHtml.replace(hideText,"");
    		 //显示状态 点击隐藏
	        // $('#'+cwSubId).hide();
	         $('#'+cwSubId).parents().find(".cwshow-title-bar[rowid='"+pid+"']").next().find(".cwshow-content-iframe-panel").css("display","none");
			 var height=$('#'+cwSubId).parents().find(".cwshow-title-bar").height();
			 $('#'+cwSubId).parents().find(".each-cwshow-item[rowid='"+pid+"']").css("height", height+"px");
			 $(obj).html(showText+opHtml);
		}else{
			 opHtml=opHtml.replace(showText,"");
			// $('#'+cwSubId).show();
			 $('#'+cwSubId).parents().find(".cwshow-title-bar[rowid='"+pid+"']").next().find(".cwshow-content-iframe-panel").css("display","block");
			 var height=$('#'+cwSubId).parents().find(".each-cwshow-item[rowid='"+pid+"']").attr("divheight");
			 $('#'+cwSubId).parents().find(".each-cwshow-item[rowid='"+pid+"']").css("height", height);
			 $(obj).html(hideText+opHtml);
		}
	}
}

function renderNewCwShowElementForPreview(cwId,cwSubId,cwSubInfo,cwInfo,index){
	var cwHeight=cwInfo["height"];
	var cwScroll=cwSubInfo["cwScroll"];
	var cwName=cwSubInfo["cwName"];
	var cwNameI18N = cwSubInfo["cwNameI18N"];
	var cwUrl=cwSubInfo["cwUrl"];
	var fontSize=cwSubInfo["fontSize"];
	var fontFamily=cwSubInfo["fontFamily"];
	var isBold=cwSubInfo["isBold"];
	var isItalic=cwSubInfo["isItalic"];
	var isActive=cwSubInfo["isActive"];
	var cwStyle=cwSubInfo["cwStyle"];
	
	var paddingLeft=cwSubInfo["paddingLeft"];
	var paddingRight=cwSubInfo["paddingRight"];
	var paddingTop=cwSubInfo["paddingTop"];
	var paddingBottom=cwSubInfo["paddingBottom"];
	var paddingTopH=paddingTop.replace("px","");
	var paddingBottomH=paddingBottom.replace("px","");
			
			
	var cwTitleBarHeight=35;
  	var frameH=(parseInt(cwHeight)-cwTitleBarHeight)+"px";
  	
	frameH=frameH.replace("px","");
  	frameH=parseInt(frameH)-parseInt(paddingTopH)-parseInt(paddingBottomH);
  	frameH=frameH+"px";


    if(isActive=="" || isActive=="true" || isActive=="TRUE") {
        var headerStr = "";
		headerStr += '	<li class="nav-config-li" subcwid=' + cwSubId + ' index=' + index + ' cwstyle=' + cwStyle + ' url=' + cwUrl + '>' + cwNameI18N + '<span class="xpages-bubble"  subcwid=' + cwSubId + ' ></span></li>';
        headerStr += '    <span style="display:none;" class="tab-tit-02 tx-panelext" subcwid=' + cwSubId + '></span>';
        headerStr += '    <div style="display:block;" class="tab-tit-01" subcwid=' + cwSubId + '></div>';
        $("#easy-tab-nav-cwshow_" + cwId).append(headerStr);
    }

    var contentStr="";
    //contentStr+='<div class="nav-config-panel" subcwid='+cwSubId+'>';
    if(cwUrl!=null && cwUrl!=undefined && cwUrl!=""){
    	    if(isActive=="" || isActive=="true" || isActive=="TRUE"){
                contentStr+='<div class="nav-config-panel" subcwid='+cwSubId+'>';
                    //页面加载图标
                    var loadingIcon="../commons/img/waiting.gif";
                    var loadingUrl="./w?sid="+sid+"&cmd=com.actionsoft.apps.addons.xpages_loading_page&templateId="+templateId;
                    if(loadIconUrl!=""){
                        nowLoadIconUrl=loadIconUrl;
                    }
                    contentStr+="<div class='cwshow-content-iframe-panel' style='padding-left:"+paddingLeft+";padding-right:"+paddingRight+";padding-top:"+paddingTop+";padding-bottom:"+paddingBottom+";height:"+frameH+";'>";
                    contentStr+='  <iframe src='+loadingUrl+' id='+cwSubId+'  pid='+cwId+'  cwistab="1"  fontsize='+fontSize+'  scrolling='+cwScroll+' mcolor='+colorStyleMain+'  transparent="'+transparent+'"  frameborder="0" allowfullscreen="true" webkitallowfullscreen="true" style="width:100%;height:'+frameH+';"></iframe>';
                    contentStr+="</div>";

                contentStr+='</div>';

            }

		  	else if(isActive==undefined){
    	    	/*
 				  		contentStr+='<div class="cwshow-content-iframe-panel" style="text-align:center;">';
				  		contentStr+='<img class="apps-no-record-img" src="../apps/com.actionsoft.apps.addons.xpages/img/xpages-no-config.png" width="100" height="100">';
				  		contentStr+='<div class="apps-no-record-txt"  id='+cwSubId+'  pid='+cwId+'  cwistab="1"  >&nbsp;应用不可用</div>';
				  		contentStr+='</div>';
				 */
			}else{
    	    	/*
						contentStr+='<div class="cwshow-content-iframe-panel" style="text-align:center;">';
				  		contentStr+='<img class="apps-no-record-img" src="../apps/com.actionsoft.apps.addons.xpages/img/xpages-no-config.png" width="100" height="100">';
				  		contentStr+='<div class="apps-no-record-txt"  id='+cwSubId+'  pid='+cwId+'  cwistab="1" >&nbsp;应用不可用</div>';
				  		contentStr+='</div>';
				  */
		  	}

    	
    }else{
        contentStr+='<div class="nav-config-panel" subcwid='+cwSubId+'>';

        var messageheight=(parseInt(cwHeight)-cwTitleBarHeight)+"px";

        contentStr+='<div class="awsui-message-page-wrap" style="height:'+messageheight+'">';
        contentStr+='<div class="awsui-message-page">';
        contentStr+='<div class="content">';
        contentStr+='<span class="icon" message-type="no_content"></span>';
		contentStr += '<span class="title">' + 暂未配置内容 + '</span>';
        contentStr+='</div>';
        contentStr+='</div>';
        contentStr+='</div>';

        contentStr+='</div>';
    }
    //contentStr+='</div>';
    $("#easy-content-nav-cwshow_"+cwId).append(contentStr);

    awsuiMessagePage();
    
    //默认只有第一个tab加载出来 其他的通过点击的时候加载
    if(index==0){
        if($.browser.isFirefox || $.browser.isIE){
        	/*
            var iframe = document.getElementById(cwSubId);
            if (iframe.attachEvent) {
                iframe.attachEvent("onload", function () {
                    $("#"+cwSubId).attr("src",encodeURI(cwSubInfo["cwUrl"]));
                });
            } else {
                iframe.onload = function () {
                    $("#"+cwSubId).attr("src",encodeURI(cwSubInfo["cwUrl"]));
                };
            }
            */
        	var urltemp= encodeURI(cwSubInfo["cwUrl"])+"&timestamp=" + new Date().getTime();
        	setTimeout(function(){
                $("#"+cwSubId).attr("src",urltemp);
			},200);
        }else{
            $("#"+cwSubId).attr("src",encodeURI(cwSubInfo["cwUrl"]));
		}

     }
    
    renderCwOpInPreview($("#easy-outer-nav-cwshow_"+cwId).find(".tab-tit-01[subcwid="+cwSubId+"]"),cwSubInfo);

    $(".nav-li-panel[subcwid='"+cwSubId+"']").html(cwSubInfo["cwName"]);
    
    //---- 标题字体样式设置----------
    //倾斜
    if(isItalic=="2"){
    	$("#easy-tab-nav-cwshow_"+cwId).find("li[subcwid='"+cwSubId+"']").css("font-style","italic");
    }
    //加粗
    if(isBold=="2"){
    	$("#easy-tab-nav-cwshow_"+cwId).find("li[subcwid='"+cwSubId+"']").css("font-weight","bold");
    }
    //字体
    if(fontFamily){
    	$("#easy-tab-nav-cwshow_"+cwId).find("li[subcwid='"+cwSubId+"']").css("font-family",fontFamily);
    }
    //字号
    if(fontSize){
    	$("#easy-tab-nav-cwshow_"+cwId).find("li[subcwid='"+cwSubId+"']").css("font-size",fontSize);
    }
    //---- 标题字体样式设置----------
    
    easyTabInit("easy-tab-nav-cwshow_"+cwId,"easy-content-nav-cwshow_"+cwId);
    
    $("#easy-tab-nav-cwshow_"+cwId).find("li").removeClass("current");
    $("#easy-tab-nav-cwshow_"+cwId).find("li[subcwid='"+cwSubId+"']").addClass("current");

    $("#easy-content-nav-cwshow_"+cwId).find(".nav-config-panel").css("display","none");
    $("#easy-content-nav-cwshow_"+cwId).find(".nav-config-panel[subcwid='"+cwSubId+"']").css("display","block");
    
}

