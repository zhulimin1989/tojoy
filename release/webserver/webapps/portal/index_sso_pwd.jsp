<%@ page contentType="text/html; charset=UTF-8" %>
<!DOCTYPE html>
<html>
<head>
<title>修改密码</title>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge,chrome=1"/>
<script type="text/javascript">
function $(id){
	return document.getElementById(id);
}

function login(){
	if($("pw1").value!=$("pw2").value){
		alert("请确定口令一致");
		return false;
	}
	frmLogin.target="_self";
	frmLogin.submit();
}
</script>
</head>
<body leftmargin="0" topmargin="0" marginwidth="0" marginheight="0">
<form action="./workflow/login.wf" method=post name=frmLogin>
<SPAN style="Z-INDEX: 1099; POSITION: absolute; BACKGROUND-COLOR: #ffffff; WIDTH: 380px; HEIGHT: 180px; TOP: 70px; LEFT: 180px; layer-background-color: #ffffff" id=AWS_AJAX_HTML_DIALOG name="AWS_AJAX_HTML_DIALOG">
<TABLE border=0 cellSpacing=2 cellPadding=0 width="100%" align=center height="100%">
	<TBODY>
		<TR height="100%">
			<TD vAlign=top><BR>
			<DIV style="WIDTH: 100%; HEIGHT: 130px; OVERFLOW: auto">
			<TABLE border=0 cellSpacing=0 cellPadding=0 width="98%" align=center>
				<TBODY>
					<TR>
						<TD><B>修改我的登录口令:</B>[<A onclick="login();return false;" href="">&nbsp;保存</A>]<BR>
						<BR>
						<TABLE border=0 cellSpacing=0 cellPadding=0 width="98%"
							align=center>
							<TBODY>
								<TR>
									<TD width="40%" align=left>新口令:</TD>
									<TD width="80%"><INPUT class=actionsoftInput value=""
										type=password name=pwd1 id=pw1></TD>
								</TR>
								<TR>
									<TD width="40%" align=left>再输入一遍新口令：</TD>
									<TD width="80%"><INPUT class=actionsoftInput value=""
										type=password name=pwd2 id=pw2></TD>
								</TR>
							</TBODY>
						</TABLE>
						</TD>
					</TR>
				</TBODY>
			</TABLE>
			</DIV>
			</TD>
		</TR>
	</TBODY>
</TABLE>
</SPAN> 
<input type=hidden name=userid value="<%=request.getAttribute("userid")%>"/>
<input type=hidden name=domain value="<%=request.getAttribute("domain")%>"/>
<input type=hidden name=NtlmHttpAuth-ResetPwd-Req/>
</form>
</body>
</html>