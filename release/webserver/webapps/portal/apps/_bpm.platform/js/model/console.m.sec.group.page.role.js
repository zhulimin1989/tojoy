$(document).ready(function(){
	//初始化toolbar
	initToolBar();
		//授权
		$("#btnSave").click(function() {
			execMyCommand(document.frmMain,'CONSOLE_M_SEC_GROUP_ROLE_SAVE');
		});
		//刷新
		$("#btnRefresh").click(function() {
			execMyCommand(document.frmMain,'CONSOLE_M_SEC_GROUP_ROLE_OPEN');
		});
		//全部选中
		$("#btnSelectAll").click(function() {
			AutoSelectList(document.frmMain,'checked');
		});
		//全部不选
		$("#btnSelectNone").click(function() {
			AutoSelectList(document.frmMain,'');
		});
});

function initToolBar(){
	if (isSuperMaster) {
		$('#toolbar').append("<div class='awsui-toolbar fixed' style='position:fixed;'><a id='btnSave' class='awsui-linkbutton' title='授权当前页面数据'><span class='icon icon-save'></span><span class='title'>授权</span></a>" +
				"<a id='btnRefresh' class='awsui-linkbutton' title='刷新当前页面'><span class='icon icon-refresh'></span><span class='title'>刷新</span></a>" +
				"<a id='btnSelectAll' class='awsui-linkbutton' title='选择全部项'><span class='icon icon-checkok'></span><span class='title'>全部选中</span></a>" +
				"<a id='btnSelectNone' class='awsui-linkbutton' title='取消选择的项'><span class='icon icon-checkno'></span><span class='title'>全部不选</span></a></div>");
	}else{
		$('#toolbar').append("<div class='awsui-toolbar fixed' style='position:fixed;'><a id='btnRefresh' class='awsui-linkbutton' title='刷新当前页面'><span class='icon icon-refresh'></span><span class='title'>刷新</span></a>" +
				"<a id='btnSelectAll' class='awsui-linkbutton' title='选择全部项'><span class='icon icon-checkok'></span><span class='title'>全部选中</span></a>" +
				"<a id='btnSelectNone' class='awsui-linkbutton' title='取消选择的项'><span class='icon icon-checkno'></span><span class='title'>全部不选</span></a></div>");
	}
	
}

function execMyCommand(form, mycmd) {
	form.cmd.value = mycmd;
	if (mycmd == 'CONSOLE_M_SEC_GROUP_ROLE_SAVE') {
		form.securityList.value = selectChecked(form);
	}
	form.target = "_self";
	form.submit();
	disableAll(form);
}