//  获取36位uuid 例如：e2bfd2a5-3096-4c3a-995d-124d1106c7a5
function getUUID(){
	var uuid=Math.uuidFast().toLowerCase();
	return uuid;
}


function getParamString(url,name) {
    var reg = new RegExp('(^|&)' + name + '=([^&]*)(&|$)', 'i');
    var r = url.match(reg);
    if (r != null) {
        return unescape(r[2]);
    }
    return null;
}


function getStrLength(txtValue){
	if (txtValue!=null) {
		if (txtValue.indexOf('.')!=-1) {
			txtValue = txtValue.substring(1,txtValue.indexOf('.'));
			txtValue = txtValue.split(",").join("");
		}
	}
	var cArr = txtValue.match(/[^\x00-\xff]/ig);
	return txtValue.length + (cArr == null ? 0 : cArr.length);
}

function cutStr(str,len)  
{  
   var str_length = 0;  
   var str_len = 0;  
      str_cut = new String();  
      str_len = str.length;  
      for(var i = 0;i<str_len;i++)  
     {  
        a = str.charAt(i);  
        str_length++;  
        if(escape(a).length > 4)  
        {  
         //中文字符的长度经编码之后大于4  
         str_length++;  
         }  
         str_cut = str_cut.concat(a);  
         if(str_length>=len)  
         {  
         str_cut = str_cut.concat("...");  
         return str_cut;  
         }  
    }  
    //如果给定字符串小于指定长度，则返回源字符串；  
    if(str_length<len){  
     return  str;  
    }  
}  

function myBrowser(){
    var userAgent = navigator.userAgent; //取得浏览器的userAgent字符串
    var isOpera = userAgent.indexOf("Opera") > -1;
    if (isOpera) {
        return "Opera"
    }; //判断是否Opera浏览器
    if (userAgent.indexOf("Firefox") > -1) {
        return "FF";
    } //判断是否Firefox浏览器
    if (userAgent.indexOf("Chrome") > -1){
  return "Chrome";
 }
    if (userAgent.indexOf("Safari") > -1) {
        return "Safari";
    } //判断是否Safari浏览器
    if (userAgent.indexOf("compatible") > -1 && userAgent.indexOf("MSIE") > -1 && !isOpera) {
        return "IE";
    }; //判断是否IE浏览器
}

function needChargeExplorer(){
	var returnFlag=false;
	if(myBrowser()=="FF"){
		returnFlag=true;
		return returnFlag;
	}
	if ($.browser.isIE && $.browser.isIE11) {
		returnFlag=true;
		return returnFlag;
	}
	return returnFlag;
}

/**
 * util js 
 */
//初始化Tab
function  easyTabInit(tabid,contentid) {
	var oLi = document.getElementById(tabid).getElementsByTagName("li");
	//var oUl = document.getElementById(contentid).getElementsByTagName("div");
	var oUl = $("#"+contentid).children("div");
	var oDiv = document.getElementById(tabid).getElementsByTagName("div");
	
	for(var i = 0; i < oLi.length; i++)
	{
		oLi[i].index = i;
		oLi[i].onclick = function ()
		{
			for(var n = 0; n < oLi.length; n++) 
			oLi[n].className="";
			this.className = "current";
			for(var n = 0; n < oUl.length; n++) 
			oUl[n].style.display = "none";
			oUl[this.index].style.display = "block";
			for(var n = 0; n < oDiv.length; n++) {
				if(this.className == "current"){
					oDiv[n].style.display = "none";
						try {
			       			 oDiv[this.index].style.display = "block";
						} catch (e) {
						}
	
				}
			}
			 
		};
	}
}



function myBrowser(){
    var userAgent = navigator.userAgent; //取得浏览器的userAgent字符串
    var isOpera = userAgent.indexOf("Opera") > -1;
    if (isOpera) {
        return "Opera"
    }; //判断是否Opera浏览器
    if (userAgent.indexOf("Firefox") > -1) {
        return "FF";
    } //判断是否Firefox浏览器
    if (userAgent.indexOf("Chrome") > -1){
  return "Chrome";
 }
    if (userAgent.indexOf("Safari") > -1) {
        return "Safari";
    } //判断是否Safari浏览器
    if (userAgent.indexOf("compatible") > -1 && userAgent.indexOf("MSIE") > -1 && !isOpera) {
        return "IE";
    }; //判断是否IE浏览器
}


function returnMainColor(colorStyle){
	var mainColor="16909C";
	if(colorStyle=="moren" || colorStyle=="blackc"){
		mainColor="16909C";
	}else if(colorStyle=="greenc"){
		mainColor="0DA157";
	}else if(colorStyle=="orangerc"){
		mainColor="ef6162";
	}else if(colorStyle=="zic"){
		mainColor="856ED3";
	}else if(colorStyle=="hulan"){
		mainColor="008ED5";
	}else if(colorStyle=="yellow"){
		mainColor="EDA100";
	}else{
		mainColor="16909C";
	}
	return mainColor;
}


function forbidScroll() {
    var initScrollValue=$(window).scrollTop();
    $(window).bind("scroll",function(event){
        $("html,body").scrollTop(initScrollValue);
        var scrollValue=$(window).scrollTop();
        scrollValue > 100 ? $('div[class=return-to-top]').fadeIn():$('div[class=return-to-top]').fadeOut();
    });
}

function restoreScroll(){
    $(window).unbind("scroll");
    //绑定 显示/隐藏 返回顶部层
    $(window).bind("scroll",function(event){
        var scrollValue=$(window).scrollTop();
        scrollValue > 100 ? $('div[class=return-to-top]').fadeIn():$('div[class=return-to-top]').fadeOut();
    });
}
