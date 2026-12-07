<!DOCTYPE html>
<html>
<head>
<%@ page contentType="text/html; charset=UTF-8"%>
<%@page import="com.actionsoft.webframework.bean.AWSWebServerConfig"%>
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
	<meta name="renderer" content="webkit">
	<title>连接中...</title>
	<script type="text/javascript" src="dd/zepto.min.js"></script>
	<script src="https://g.alicdn.com/dingding/dingtalk-jsapi/2.7.13/dingtalk.open.js"></script>
	<script>

		function isM() {
			var ua = navigator.userAgent.toLowerCase();
			var mb = !!ua.match(/(iphone|ipad|android|ios)/i);
			return mb;
		}

	</script>
	<script type="text/javascript" src="dd/dingAuth.js?v=9"></script>
</head>
<body>
<%
        String path = request.getServletPath();
        String contextpath = request.getContextPath();
        //String basePath = request.getScheme() + "://" + request.getServerName() + ":" + request.getServerPort() + contextpath + "/";
        //String  url  =  request.getScheme()+"://"  +  request.getServerName()  +  ":"  +  request.getServerPort()  +  request.getContextPath()+"/czsssy/r/w";

        String resuestQueryString = "";
        if (request.getQueryString() != null) {
                resuestQueryString = request.getQueryString();
                //url += "?" + request.getQueryString();
        }
        String corpId = request.getParameter("corpId");
        if (corpId == null) {
                corpId = "";
        }
        String dingdingDeviceType = request.getParameter("dingdingDeviceType");
        if (dingdingDeviceType == null) {
                dingdingDeviceType = "";
        }
        String agentId = request.getParameter("agentId");
        if (agentId == null) {
                agentId = "";
        }
%>
<script>var corpId = '<%=corpId%>';
var agentId = '<%=agentId%>';

var dingdingDeviceType = '<%=dingdingDeviceType%>';
var resuestQueryString = '<%=resuestQueryString%>';

var href = window.location.href;
href = href.substr(0,href.indexOf("/dd"))+"/r/w?"+resuestQueryString;
var url = href;
</script>
</body>
</html>
