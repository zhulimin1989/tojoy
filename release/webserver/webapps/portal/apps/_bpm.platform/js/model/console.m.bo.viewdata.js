function viewSyntaxCheck() {
	var form = frmMain;
	var mycmd = 'CONSOLE_M_BO_DESIGN_VIEWDATA_SQLSYNTAXCHECK';
	if (form.viewSQL.value == null || form.viewSQL.value == "" || form.viewSQL.value.trim().length == 0) {		
		$.simpleAlert(SQL语句不允许为空, "info", 2000);
		return false;
	}
	$.simpleAlert(正在提交数据请稍候 + "...", "loading", 30000, {model:false});
	awsui.ajax.request({
		url : './jd',
		method : 'POST',
		dataType: 'json',
		data : {
			sid : sessionId,
			cmd : mycmd,
			boDefId : boDefId,
			viewType : form.viewType.value,
			viewSQL : form.viewSQL.value
		},		
		success : function(r) {
			$("#window-mask").hide();
		}
	});
}

function saveViewData(form, mycmd) {
	var form = frmMain;
	var mycmd = 'CONSOLE_M_BO_DESIGN_VIEWDATA_SAVE';
	if (form.viewSQL.value == null || form.viewSQL.value == "" || form.viewSQL.value.trim().length == 0) {
		$.simpleAlert(SQL语句不允许为空, "info", 2000);
		return false;
	}
	awsui.ajax.request({
		url : './jd',
		method : 'POST',
		dataType:'json',
		data : {
			sid : sessionId,
			cmd : mycmd,
			boDefId : boDefId,
			viewType : form.viewType.value,
			viewSQL : BASE64.encoder(form.viewSQL.value)
		},
		success : function(r) {
		}
	});
}
