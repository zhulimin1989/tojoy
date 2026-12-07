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
<!DOCTYPE html>
<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
<title></title>
<link rel="shortcut icon" type="image/ico" href="../favicon.ico">
<link rel="stylesheet" type="text/css" href="../commons/css/awsui.css"></link>
<link rel="stylesheet" type="text/css" href="../index/theme1/theme.css"></link>
<script type="text/javascript" src="../commons/js/jquery/scripts/jquery.js"></script>
<script type="text/javascript" src="../commons/js/awsui.js"></script>
<script type="text/javascript" src="../commons/js/public.js"></script>
<script type="text/javascript" src="../commons/js/lang.js"></script>
<script type="text/javascript" src="../apps/_bpm.portal/js/emm.login.js"></script>
<style>
	*:focus {
		outline: none;
	} 
	html {
		height: 100%;
	}
	body {
		width: 100%;
		height: 100%;
	}
	.container {
		width: 100%;
		height: 100%;
		background: url('../emm/img/bg2.jpg') no-repeat center;
		background-size: cover; 
	}
	.left_block {
		position: absolute;
    	top: 0px;
	    right: 50%;
	    text-align: center;
	    padding-right: 100px;
	}
	.login_block {
		width: 220px;
		height: 437px;
		background-color: rgb(255,255,255);
		position: absolute;
    	top: 0px;
	    left: 50%;
	    border-radius: 0 0 4px 4px;
	    box-shadow: 0 0 2px 2px rgba(0, 0, 0, 0.3);
	    padding: 70px;
	    text-align: center;
	}
	.bottom_block {
		height: 35px;
		width: 100%;
		position: absolute;
		bottom: 0px;
		color: rgb(130, 130, 130);
 	}
	.login_button {
		width: 126px;
		height: 38px;
		margin: 30px auto;
		background: url(../emm/img/button.png);
		color: rgb(255, 255, 255);
	    font-size: 15px;
	    letter-spacing: 2px;
        border-radius: 4px;
	}
	.input_div {
		line-height: 30px;
		vertial-align: middle;
		margin-top: 24px;
	}
	.input_div input {
		width: 180px;
		height: 20px;
		padding: 4px;
		border-top: solid 1px #FFF;
		border-left: solid 1px #FFF;
		border-right: solid 1px #FFF;
   		border-bottom: solid 1px rgb(216, 216, 216);
   		outline: none;
   		color: rgb(130, 130, 130);
	}
	input:-webkit-autofill { 
		-webkit-box-shadow: 0 0 0px 1000px white inset; 
	} 
	.input_div input:hover {
		border-top: solid 1px #FFF;
		border-left: solid 1px #FFF;
		border-right: solid 1px #FFF;
   		border-bottom: solid 1px rgb(216, 216, 216);
   		outline: none;
	}
	.input_div input.blue_line {
		border-bottom: solid 1px #3AAFEF;
		color: #3AAFEF;
	}
	.input_div img {
		width: 17px;
		margin-right: 5px;
	}
</style>

<script type="text/javascript">
$(document).ready(function(){
	if($.browser.isIE6 || $.browser.isIE7){
	    window.location.href = "./version.jsp";
	}
});

</script>
</head>
<body>
<div class="container"></div>
<form name="frmLogin" id="frmLogin" method="post">
	<div class="left_block"><img src="../emm/img/text.png" style="margin-top: 200px;" /></div>
	<div class="login_block">
		<img src="../emm/img/logo.png" />
		<div style="margin-top: 14px; font-size: 16px; letter-spacing: 2px;">欢迎登录</div>
		<div tit="username" class="input_div" style="margin-top: 136px;">
			<img src="../emm/img/username_white.png" />
			<input id="userid" name="userid" maxlength="32" placeholder="用户名" />
		</div>
		<div tit="pwd" class="input_div">
			<img src="../emm/img/pwd_white.png" />
			<input id="pwd" name="pwd" maxlength="32" placeholder="密码" type="password" />
		</div>
		<button onclick="return login(0);" class="button login_button" type="button" id="loginBtn" style="">登录</button>
		<div style="margin-top: 50px; color: rgb(165, 165, 165);"><a target="_blank" href="https://docs.awspaas.com/emm/aws-pass-portal-user-manual-emm/index.html">帮助</a> - <img src="../emm/img/help_icon.png"/> 400-609-6909</div>
	</div>
	<div class="bottom_block">
		<a target="_blank" href="http://www.awsemm.com"><img src="../emm/img/logo_white.png" style="position: absolute; left: 50px; cursor: pointer;" /></a>
		<div style="display: inline-block; position: absolute; right: 50px; color: rgb(255,255,255); font-size: 12px;">Copyright (C) 2015 AWSPaaS Team - 炎黄盈动</div>
	</div>
	
	<input type="hidden" name="lang" value="cn" />
	<input type="hidden" name="cmd" value="" />
	<input type="hidden" name="sid" value="" />
	<input type="hidden" name="deviceType" value="" />
	<input type="hidden" name="_CACHE_LOGIN_TIME_" value="<%=loginTime%>" />
</form>				
</body>

<script>
	$(document).ready(function() {
		$(".input_div").off("focusin").on("focusin", function(){
			var $this = $(this);
			var tit = $this.attr("tit");
			$this.find("img").attr("src", "../emm/img/" + tit + ".png");
			$this.find("input").addClass("blue_line");
		});
		$(".input_div").off("focusout").on("focusout", function(){
			var $this = $(this);
			var tit = $this.attr("tit");
			$this.find("img").attr("src", "../emm/img/" + tit + "_white.png");
			$this.find("input").removeClass("blue_line");
		});
		
		$("#userid, #pwd").on("keyup", function(e){
			if(e.keyCode == 13){
				login(0);
			}
		});
		$("#userid").focus();
	})
	
</script>

</html>