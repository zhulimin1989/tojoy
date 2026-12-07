<!DOCTYPE html>
<html>
<head>
	<meta http-equiv="X-UA-Compatible" content="IE=edge,chrome=1"/>
	<%@ page contentType="text/html; charset=utf-8" %>
	<%@page import="org.jasig.cas.client.util.AbstractCasFilter" %>
	<%@page import="org.jasig.cas.client.validation.Assertion" %>
	<%@page import="com.actionsoft.webframework.bean.AWSWebServerConfig" %>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
    <meta name="renderer" content="webkit">
    <title></title>
    <script src="js/detect.js" type="text/javascript"></script>
    <link rel="stylesheet" type="text/css" href="../commons/css/awsui.css">
    <script type="text/javascript" src="../commons/js/lang.js"></script>
    <script type="text/javascript" src="../commons/js/public.js"></script>
    <script type="text/javascript" src="../commons/js/jquery/scripts/jquery.js"></script>
    <script type="text/javascript" src="../commons/js/awsui.js"></script>
    <link rel="icon" href="../favicon.ico" type="image/x-icon"/>
    <script type="text/javascript" src="../apps/_bpm.platform/js/user/console.user.inbpm.js?v=20210810"></script>
    <style type="text/css" media="all">
		@import url("css/style.css");
    </style>
</head>
<body>
<%if (AWSWebServerConfig.isDefLogin()) {%>
	<form name="AWSINAdministrator" id="AWSINAdministrator" method="post" preventSubmit="false" autocomplete="nope">
	<div class="logo"><a href="http://www.awspaas.com" target="_blank"><img src="./images/logo.png" width="128px"></a></div>
	<div style="position: relative;top:-20px;float:right;color:#8a8a8a" class="aws-login-font"><a id="tivoliEnterpriseConsole" href="https://console.awspaas.com/" style="color:#8a8a8a;padding-right:10px" target="_blank"></a> | <a id="serviceSupport" href="http://www.awspaas.com/support" style="color:#8a8a8a;padding-left:10px;padding-right:10px" target="_blank"></a> | <a id="documentCenter" href="https://docs.awspaas.com/help/" style="color:#8a8a8a;padding-right:10px;padding-left:10px" target="_blank"></a> | <a id="successfulcommunity" href="https://success.awspaas.com/"
	style="color:#8a8a8a;padding-left:10px;padding-right:10px"
	target="_blank"></a>
	</div>
	<div id="main">
	<div class="text-center aws-login-font" id="simpleDesc" style="padding-left:15px;padding-top:30px;font-size: 36px;height: 98px;"></div>
	<div class="text-center aws-login-font" id="titleName" style="padding-left:15px;padding-top:37px;font-size: 26px;height: 36px;"></div>
	<div class="text-center aws-login-font" style="padding-top:15px;font-size: 12px;">INSTANCE CONSOLE - v6.4</div>
	<div id="uidDiv" class="aws-login-font">
	</div>
	<div class="input1">
	<input id="userid" name="userid" type="text" class="UserCss" size="24" value=''/>
	</div>
	<div id="pwdDiv" class="aws-login-font" style="padding-top:10px;">
	</div>
	<div class="input2">
	<input id="pwd" name="pwd" type="password" class="PwdCss" size="24" value='' autocomplete="nope"/>
	</div>
		<div id="btn1">
			<button class="aws-login-font button blue" style="background-color:#58a3e4;height:30px;font-size:16px" type="submit" onClick="return inBPM();" id="loginCommand"></button>
		</div>
		<div id="select1">
			<select id=lang name=lang onChange="setConsoleLangCookie(this.value);loadLang();">
				<option value=cn selected="selected">中文</option>
				<option value=en>English</option>
				<option value=big5>繁體</option>
			</select>
		</div>
	</div>
	<input type=hidden name=cmd>
	<input type=hidden name=deviceType>
	<input type=hidden name=sid>
</form>
<%} else {%>
<form name="AWSINAdministrator" method="post" action="../jd">
	<%if (AWSWebServerConfig.isNtlmLogin()) {%>
	<input type=hidden name=userid value="<%=request.getRemoteUser()%>">
	<%} else {%>
	<input type=hidden name=userid >
	<%}%>
	<input type=hidden name=cmd value="CONSOLE_ADMIN_LOGIN">
	<input type=hidden name=lang value="cn">
</form>
<script language="javascript">
<%if (AWSWebServerConfig.isCASLogin()) {%>
	$(function() {
		window.location.href = "../r/cas?cmd=console";
	});
<%} else {%>
	doLogin();
	<%}%>
</script>
<%}%>
</body>
</html>
