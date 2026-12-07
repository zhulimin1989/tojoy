$(document).ready(function(){
	
	initToolBar();
	$(".awsui-select").customSelect();
	$("#btnUserList").click(function(){
		execChangeCompany(frmMain, frmMain.comid.value);
		return false;
		
	});
});

function initToolBar(){
	$("#NorthPanel").append($("<div class='awsui-toolbar fixed' style='position:fixed;' style='border:0px solid #ddd;'><a id='btnUserList' class='awsui-linkbutton'><span class='icon icon-userlist'></span><span class='title'>用户列表</span></a><span class='awsui-toolbar-form'>"+selectcompany+"</span></div>"));
	var parHeight = window.parent.$("#right")[0].style.height;
	var contentHeight = (parHeight.replace("px","")-56)+"px";
	$("#CenterPanel").css("height",contentHeight).append($("<iframe id='UserPowerViewFrame' name='UserPowerViewFrame' frameborder=0 width=100% height=100%></iframe>"));
}

function execChangeCompany(form, companyId) {
	form.cmd.value = "CONSOLE_M_ORG_USERPOWER_USER_LIST";
	form.comid.value = companyId;
	form.target = "UserPowerViewFrame";
	disableAll(form);
	form.submit();
	enableAll(form);
}

function enableAll(frm){
	for(i=0;i< frm.elements.length;i++){
		 if(frm.elements[i].type=='button'){
		 	frm.elements[i].disabled=false;
		 }
	}
}