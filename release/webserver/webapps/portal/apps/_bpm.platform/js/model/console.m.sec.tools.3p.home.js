$(document).ready(function(){
	
	$(".awsui-select").customSelect();
	
	$("#btnSave").click(function(){
		save(document.frmMain,'CONSOLE_M_SEC_TOOLS_SEC3P_SAVE');
	});
	
});

function save(form,cmd){
	var v="";
	$("INPUT:checked").each(function(index,item){
			v+=$(item).val()+" ";
	});
	var state = form.state.value;
	var sysadmin = form.sysadmin.value;
	var secadmin = form.secadmin.value;
	var auditor = form.auditor.value;
	var sid = form.sid.value;
	awsui.ajax.request({
	    type : "POST",
	    url : "./w",
	    data : {
	    	sid:sid,
	    	cmd:cmd,
	    	chklist:v,
	    	state:state,
	    	sysadmin:sysadmin,
	    	secadmin:secadmin,
	    	auditor:auditor
	    },
	    dataType:"json",
	    success : function(r) {
	    	if(r.result == 'ok'){
	    		$.simpleAlert("保存成功", "ok", 2000);
	    	}else{
	    		$.simpleAlert("保存失败", "error", 2000);
	    	}
	    }
	});
}

function clickMe(ck){
	if(ck.checked){
		var prevId = $(ck).attr("name");
		$("#"+prevId).check("option", "checked", true);
	}
}

function clickMeDir(ck){
	if(!ck.checked){
		var nextName = $(ck).attr("id");
		var inputEles = document.getElementsByName(nextName);
		$(inputEles).each(function(index,ckbox){
			$(ckbox).check("option", "checked", false);
		});
	}
}

// 打开一个地址簿
function openmailtree(mail_target) {
	FrmDialog.open({
        title : "地址簿",
        width : 700,
        height : 450,
        url : "./w",
        data : {
            sid : frmMain.sid.value,
            cmd : 'CLIENT_UI_ADDRESSBOOK',
            mail_target :  mail_target,//显示到input 例如<input type="text" name="ext_member_user" id="ext_member_user">mail_target为input name
            groupstylevalue:'',
            groupstyle:0
            }
    });
}