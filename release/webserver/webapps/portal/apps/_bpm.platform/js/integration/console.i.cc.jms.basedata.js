/**
 * @author zhangmeng
 */
function saveStore() {
	awsui.ajax.request({
		url : './jd',
		method : 'POST',
		data : {
			sid : frmMain.sid.value,
			cmd : 'CONSOLE_I_CC_JMS_BASE_SAVE',
			id : $("#id").val(),
			debug : $("#debug").prop("checked"),
			name : frmMain.name.value
		}
	});
}
