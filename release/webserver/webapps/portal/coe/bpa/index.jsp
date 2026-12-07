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
<title>欢迎使用AWS BPA大数据流程智能分析平台</title>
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
<link rel="stylesheet" href="../../apps/com.actionsoft.apps.coe.bpa.advanced/js/dropkick/dropkick.css" type="text/css">
<link rel="stylesheet" href="../../apps/com.actionsoft.apps.coe.bpa.advanced/css/bpa.login.css" type="text/css">
<link rel="stylesheet" type="text/css" href="../../commons/css/awsui.css">
<script type="text/javascript" src="../../commons/js/jquery/scripts/jquery.js"></script>
<script type="text/javascript" src="../../commons/js/awsui.js"></script>
<style>
	.bpa-login-wrapper{
		position: relative;
		width: 100%;
		height: 100%;
	}
	.login-left {
		position: absolute;
		width: 42%;
		height: 100%;
	}
	.logo{
		position: absolute;
		left: 35px;
		display: inline-block;
		height: 120px;
	}
	.left-welcome {
		position: absolute;
		left: 45%;
		top: 45%;
		transform: translate(-50%,-50%);
		color: #fff;
		letter-spacing: 3px;
		overflow: hidden;
		white-space: nowrap;
		text-overflow: ellipsis
	}
	.login-right{
		position: absolute;
		width: 58%;
		height: 100%;
		left: 42%
	}
	.bubble {
		position: absolute;
		right: 0;
		width: 25%;
	}
	.form-unit{
		position: absolute;
		top: 46%;
		left: 40%;
		transform: translate(-50%,-50%);
	}
	.right-welcome {
		margin-bottom: 25px;
		color: #333;
		overflow: hidden;
		letter-spacing: 3px;
		white-space: nowrap;
		text-overflow: ellipsis;
	}
	.input-val input{
		padding: 0 20px;
		width: 300px;
		height: 50px;
		font-size: 14px;
		background: #F7F4FB !important;
		color: #333;
		border-radius: 25px;
		border: none;
		margin-bottom: 20px
	}
	.login-btn {
		width: 150px;
		height: 40px;
		font-size: 16px;
		background: #4E7FF8;
		border-radius: 20px;
		border: none;
		color: white;
		cursor: pointer;
	}
</style>
</head>
<body >
  <div class="login-bg" style="background: #fff;z-index: -11;"></div>
  <div class="bpa-login-wrapper" >
  	   <div class="login-left">
			<img src="img/bpa-bg.png" style="width:100%;height:100%">
			<img class="logo" src="img/logo-bpa.png">
		   <div class="left-welcome">
			   <div style="font-size: 43px;margin-bottom: 10px">欢迎登录</div>
			   <div style="font-size: 30px;">BPA后台管理系统</div>
		   </div>
	  </div>
	  <div class="login-right">
		 <img class="bubble" src="img/bubble.png">
	    <div class="form-unit">
			<div class="right-welcome">
				<div style="font-size: 52px;margin-bottom: 10px">你好!</div>
				<div style="font-size: 26px;">欢迎登录</div>
			</div>
	        <form class="login-form"  method="post" name="AWSINAdministrator" id="AWSINAdministrator">
				<span class="input-val "><input type="text"  id="userid" name="userid" value="" placeholder="请输入用户名" maxlength="36"/></span>
				<span class="input-val "><input type="password" id="pwd" name="pwd" value="" placeholder="请输入密码" maxlength="32"/></span>
				<input type=hidden name=cmd>
				<input type=hidden name=sid>
				<input type=hidden name=deviceType>
				<input type=hidden name=_CACHE_LOGIN_TIME_ value="<%=loginTime%>">
				<div class="action-wrapper" style="margin-top: 30px;">
					<button class="login-btn" id='loginCommand' href="#" onclick="return inCOE();"  type="submit">登录</button>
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
	  </div>

  </div>
<!-- js -->
<script src="../../apps/com.actionsoft.apps.coe.bpa.advanced/js/dropkick/jquery.dropkick-1.0.0.js"></script>
<script type="text/javascript" src="../../commons/js/lang.js"></script>
<script type="text/javascript" src="../../apps/com.actionsoft.apps.coe.bpa.advanced/js/coe.bpa.login.js"></script>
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
    		// $("#useridico").attr("src","./img/username.png");
    		// $(this).css({"border":"1px solid #D9D9D9","color":"#D9D9D9"});
    	}
    ).focus( function () { 
    		// $("#useridico").attr("src","./img/username2.png");
    		// $(this).css({"border":"1px solid #4E7FF8"});
	});
    $("#pwd").blur( function () { 
		// $("#pwdico").attr("src","./img/password.png");
		// $(this).css({"border":"1px solid #4E7FF8"});
		}
	).focus( function () { 
			// $("#pwdico").attr("src","./img/password2.png");
			// $(this).css({"border":"1px solid #4E7FF8"});
	});
    $("#userid").focus();
});
//兼容浏览器分辨率
function resizeDiv() {
    var height = $(window).height();
    var width = $(window).width();
    var autoHeight = height-$(".bpa-login-wrapper").height();
    var autoWidth = width - $(".bpa-login-wrapper").width();
    // $(".bpa-login-wrapper").css("margin-left",autoWidth/2+"px");
    // $(".bpa-login-wrapper").css("margin-top",(autoHeight/4 - 20)+"px");
    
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
