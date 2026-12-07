$(document).ready(function(){
	//初始化toolbar
	initToolBar();
	if (!isSuperMaster) {
		$("input[type='checkbox']").check("disable");
	}
	//授权
	$("#btnSave").click(function() {
		execMyCommand(document.frmMain,'CONSOLE_M_SEC_GROUP_DOCUMENTLAYER_SAVE');
	});
	//刷新
	$("#btnRefresh").click(function() {
		execMyCommand(document.frmMain,'CONSOLE_M_SEC_GROUP_DOCUMENTLAYER_OPEN');
	});
	//全部选中
	$("#btnSelectAll").click(function() {
		selectAll(document.frmMain);
	});
	//全部不选
	$("#btnSelectNone").click(function() {
		selectNone(document.frmMain);
	});
});

function initToolBar(){
	if (isSuperMaster) {
	}else{
		$("#btnSave").hide();
	}
}

function execMyCommand(form, mycmd) {
 	form.cmd.value=mycmd;
 	if(mycmd=='CONSOLE_M_SEC_GROUP_DOCUMENTLAYER_SAVE'){
 		form.securityList.value=selectChecked(form);
 		awsui.ajax.request({
					type : "POST",
					url : "./jd",
					data : {
						sid : frmMain.sid.value,
						cmd : mycmd,
						securityList : form.securityList.value,
						groupId : form.groupId.value
					},
					dataType : "json",
					error : function(r) {
						location.href = encodeURI("./w?sid=" + form.sid.value + "&cmd=CONSOLE_M_SEC_GROUP_DOCUMENTLAYER_OPEN&groupId=" + form.groupId.value);
					}
				});
 	}else{
 		$.simpleAlert('已刷新', "info", 1000, {
			model : true,
			callback : function(){
			 	form.target="_self";
			 	form.submit(); 	
			 	disableAll(form);
			}
		});
 	}
 }