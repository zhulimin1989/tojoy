<%@ page contentType="text/html; charset=utf-8" %>
<!DOCTYPE html>
<html>
	<head>
		<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
        <meta http-equiv="X-UA-Compatible" content="IE=edge,chrome=1"/>
		<meta http-equiv="pragma" content="no-cache" />
		<meta http-equiv="cache-control" content="no-store">
		<title>Explorer Version Check</title>
		<style type="text/css">
			#messageBoxFrame {
				margin: 120px auto;
			    width: 740px;
			    background: white;
			    border: 1px solid #EBC13B;
			    border-radius: 5px;
			}
			.xboxcontent {
				margin: auto;
				padding: 20px 10px 30px 10px;
				text-align: left;
				vertical-align: middle;
				clear: right;
				position: relative;
			}
			h1, p {
				text-align: left;
			}
			.imgPanel {
				text-align: center;
				width: 25%;
				display: inline-block;
				vertical-align: top;
				margin-top: 40px;
				position: absolute;
			}
			.messageContent {
				width: 70%;
				display: inline-block;
				margin-left: 25%;
			}
			body {
				background: #444444;
			}
		</style>
	</head>
<body>
	<div id="messageBoxFrame">
		<div class="xboxcontent">
			<img width="85" height="26" style="position: absolute; right: 25px;" src="./console/images/logo.png">
			<div class="imgPanel">
				<img src="./commons/img/alert1_96.png">
			</div>
			<div class="messageContent">
				<h1 style="color: black; font-family: '微软雅黑'; font-weight: normal; margin: 25px 0 10px 0; ">浏览器版本不支持</h1></td>
				<p style="color: black; font-family: '微软雅黑'; font-size: 16px; margin: 0; padding-right: 10px;">
    对不起，运行AWS客户端环境需要IE8、火狐30、谷歌35或以上版本的浏览器支持!<br/><br/>
    Sorry,AWS web portal requires Microsoft Internet Explorer 8.0、Firefox30、Chrome35 or higher version.<br/><br/>
    <span style='font-weight:bold;'>请确定IE浏览器不要开启兼容模式</span>
				</p>
			</div>
		</div>
	</div>
</body>
</html>
