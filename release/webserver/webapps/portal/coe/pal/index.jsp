<!Doctype html>
<html>
<%@ page contentType="text/html; charset=UTF-8" %>
<%
 response.setHeader("Expires", "Sat, 6 May 1995 12:00:00 GMT");
 response.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
 response.addHeader("Cache-Control", "post-check=0, pre-check=0");
 response.setHeader("Pragma", "no-cache");
%>
<%
  String loginTime=Long.toString(System.currentTimeMillis());
%>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<title>欢迎使用AWS PAL流程资产库</title>
<script>
window["MzBrowser"]={};(function()
{
if(MzBrowser.platform) return;
var ua = window.navigator.userAgent;
MzBrowser.platform = window.navigator.platform;
MzBrowser.firefox = ua.indexOf("Firefox")>0;
MzBrowser.opera = typeof(window.opera)=="object";
MzBrowser.ie = !MzBrowser.opera && ua.indexOf("MSIE")>0;
MzBrowser.mozilla = window.navigator.product == "Gecko";
MzBrowser.netscape= window.navigator.vendor=="Netscape";
MzBrowser.safari= ua.indexOf("Safari")>-1;
if(MzBrowser.firefox) var re = /Firefox(\s|\/)(\d+(\.\d+)?)/;
else if(MzBrowser.ie) var re = /MSIE( )(\d+(\.\d+)?)/;
else if(MzBrowser.opera) var re = /Opera(\s|\/)(\d+(\.\d+)?)/;
else if(MzBrowser.netscape) var re = /Netscape(\s|\/)(\d+(\.\d+)?)/;
else if(MzBrowser.safari) var re = /Version(\/)(\d+(\.\d+)?)/;
else if(MzBrowser.mozilla) var re = /rv(\:)(\d+(\.\d+)?)/;

if("undefined"!=typeof(re)&&re.test(ua))
MzBrowser.version = parseFloat(RegExp.$2);
})(); 

function aa()
{
if(MzBrowser.ie&&MzBrowser.version==8)
{
 window.location.href = "./error/coe_not_support.htm";
}
}
aa();
</script>
<link rel="shortcut icon" type="image/ico" href="../../favicon.ico">
<link rel="stylesheet" href="../../apps/com.actionsoft.apps.coe.pal/js/dropkick/dropkick.css" type="text/css">
<link rel="stylesheet" href="../../apps/com.actionsoft.apps.coe.pal/css/pal.login.css" type="text/css">
<link rel="stylesheet" type="text/css" href="../../commons/css/awsui.css">
<script type="text/javascript" src="../../commons/js/jquery/scripts/jquery.js"></script>
<script type="text/javascript" src="../../commons/js/awsui.js"></script>
<style>
	.login-content{
		width: 893px;
		height: 481px;
		position: absolute;
		left: 10%;
		top: 10%;
		border-radius: 5px;
		background: #ffffff;
		border:0;
	}
	.login-logo{
		width: 490px;
		height: 481px;
		display: block;
		z-index: 111;
		position: relative;
		left: 0;
		border: 0;
		border-radius: 3px;
	}
	.login-span{
		position:absolute;
		width: 400px;
		height:481px;
		top: 0;
		left:490px;
		right: 0;
		border: 0;
		background: #ffffff;
	}
	.form-unit{
		position: relative;
		top: 20px;
		left: 40px;
	}
	.text-color{
		width: 200px;
		height: 40px;
		font-size: 32px;
		border: 0;
		position: relative;
		top: 50px;
		left: 85px;
		text-align: center;
		color: rgb(103, 103, 103);
	}
	.call-phone{
		display: inline-block;
		height: 30px;
		width: 285px;
		font-size: 16px;
		position: relative;
		top: 10px;
		left: 20px;
		text-align: center;
	}
	.input-img{
		display: inline-block;
		height: 20px;
		width: 20px;
		position: relative;
		top: 35px;
		left: 5px;
		border: 0;
	}
	.publisher-logo{
		display: inline-block;
		height: 53px;
		width: 216px;
		position: absolute;
		top: 50px;
		right: 30px;
	}
	.publisher-content{
		display: inline-block;
		height: 18px;
		width: 140px;
		position: absolute;
		top: 125px;
		right: 30px;
	}
	.bottom-content{
		display: inline-block;
		width: 100%;
		font-size: 15px;
		position: relative;
		text-align: center;
		color: rgba(166, 165, 165, 0.62);
		top: 30px;
	}
	.bg-color{
		display: inline-block;
		height: 50px;
		width: 10px;
		position: absolute;
		top: 45px;
		left: 0;
	}
	.logo-pal{
		display: block;
		width: 146px;
		height: 24px;
		position: absolute;
		top: 65px;
		left: 110px;
	}
	h6{
		font-weight: normal;
	}
	a:hover {
		color: rgb(213, 122, 56);
	}
</style>
</head>
<body >
  <div class="login-bg" style="background: #41595B;z-index: -11;"></div>
  <div class="login-content" style="left: 0px;">
  	   <div class="login-logo">
	  	   	<img src="img/logo.png">
	  	   	<img class="publisher-logo" src="img/publisher.png">
	  	   	<img class="publisher-content" src="img/font.png">
	  </div>
	  <div class="login-container login-span">
	  	<span class="logo-pal"><img src="img/logo-pal.png"></span>
	    <div class="brand text-color" onselectstart="return false;"><h6>登录管理端</h6></div>
	    <div class="form-unit">
	        <h2></h2>
	        <form class="login-form"  method="post" name="AWSINAdministrator" id="AWSINAdministrator">
	         <img class="input-img" id="useridico" src="img/username.png"> <input type="text" class="input" id="userid" name="userid" value="" placeholder="您的个人账号">
	          <img class="input-img" id="pwdico" src="img/password.png"><input type="password" class="input" id="pwd" name="pwd" value="" placeholder="您的密码">
	          <input type=hidden name=cmd>
			  <input type=hidden name=sid>
			  <input type=hidden name=deviceType>
	          <input type=hidden name=_CACHE_LOGIN_TIME_ value="<%=loginTime%>">
	           <div class="action-wrapper" style="margin-top: 60px;">
	            <button class="btn-primary" id='loginCommand' href="#" onclick="return inCOE();"  type="submit">登录</button>
	            <span class="call-phone"><img src="img/help.png"></span>
	            <div class="select-i18n" style = "display:none;">
	              <select class="default"  name="lang" id="lang" >
	                <option value="cn" >中文</option>
	                <option value="en">English</option>
	                <option value="big5">繁體</option>
	              </select>
	            </div>
	            <div style="clear: both;"></div>
	          </div>
	        </form>
	      </div>
	      <img class="bg-color" src="img/bg-color.png">
	  </div>
	   <div class="bottom-content"><a style="color: rgba(255, 255, 255, 0.4);" target="_blank" href="http://www.actionsoft.com.cn">Copyright ©2017 炎黄盈动, PAL是AWS CoE平台的核心服务</a></div>
  </div>
<!-- js -->
<script src="../../apps/com.actionsoft.apps.coe.pal/js/dropkick/jquery.dropkick-1.0.0.js"></script>
<script type="text/javascript" src="../../commons/js/lang.js"></script>
<script type="text/javascript" src="../../apps/com.actionsoft.apps.coe.pal/js/coe.pal.login.js"></script>
<script>
function keypress(e){
 	var ev = e || window.event;//获取event对象

	if (ev.keyCode == 13){
	    inCOE();
	}
}
document.onkeypress=keypress;  
document.onkeydown=keypress;  
jQuery(function(){
    loadLang();
    setDefaultUser();
    jQuery('.default').dropkick({
      change: function (value, label) {
        setCoeLangCookie(value);
        loadLang();
      }
    });
  //设置主要内容高度
	$(window).resize(function() {
	    resizeDiv();
	});
	$(window).trigger('resize');
    $("#userid").blur( function () { 
    		$("#useridico").attr("src","./img/username.png");
    		$(this).css({"border":"1px solid #D9D9D9","color":"#D9D9D9"});
    	}
    ).focus( function () { 
    		$("#useridico").attr("src","./img/username2.png");
    		$(this).css({"border":"1px solid #18A075","color":"#18A075"});
	});
    $("#pwd").blur( function () { 
		$("#pwdico").attr("src","./img/password.png");
		$(this).css({"border":"1px solid #D9D9D9","color":"#D9D9D9"});
		}
	).focus( function () { 
			$("#pwdico").attr("src","./img/password2.png");
			$(this).css({"border":"1px solid #18A075"});
	});
    $("#userid").focus();
});
//兼容浏览器分辨率
function resizeDiv() {
    var height = $(window).height();
    var width = $(window).width();
    var autoHeight = height-$(".login-content").height();
    var autoWidth = width - $(".login-content").width();
    $(".login-content").css("margin-left",autoWidth/2+"px");
    $(".login-content").css("margin-top",(autoHeight/4 - 20)+"px");
    
}
function setCoeLangCookie(lang){
	var st =  $(".dk_toggle").text();
	var temp = "cn";
	if (st=="English"){
		temp = "en";
	}else if(st=="繁體"){
		temp = "big5";
	}
    pathname = location.pathname;
    myDomain = pathname.substring(0,pathname.lastIndexOf('/')) +'/';
    var largeExpDate = new Date ();
    largeExpDate.setTime(largeExpDate.getTime() + (365 * 24 * 3600 * 1000));
	SetCookie('portal_lang',temp,largeExpDate,myDomain);	
	try{
		document.title=getLanguage('fee70b6d6d61ff4754f85afc6c63eb11'); 
		document.getElementById("awsCopyRight").innerHTML=getLanguage('fee70b6d6d61ff47139f7ef41dda7711'); 
		document.getElementById("showProcessTitle").innerText=getLanguage('fee70b6d6d61ff476bbc297df77c8371');
	}catch(e){}
} 
</script>
</body>
</html>
