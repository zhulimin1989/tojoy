$(document).ready(function(){
	changeGroup();
	changeRole();
	loadingPage();
	$("#roleName").focus();
	var selectionEnd = $("#roleName").val().length;
	try{
		$("#roleName")[0].setSelectionRange(selectionEnd, selectionEnd);
	}catch(e){}
});
function assignRole() {
	var secList = selectChecked(frmMain);
	secList = secList.replace("on","");
	if(secList.trim().length == 0){
		parent.enableAll();
		$.simpleAlert("请选择要分配的角色");
		return false;
	}
	//console.log(parent.parent.AWS_Security_Group_Page_8.location.href);
	frmMain.securityList.value = secList;
	awsui.ajax.request({
	    type : "POST",
	    url : "./jd",
	    data : {
			sid : frmMain.sid.value,
			cmd : 'CONSOLE_M_SEC_GROUP_SECURITYROLE_SAVE',
			groupId : frmMain.groupId.value,
			securityList : secList
		},
	    ok : function(r) {
		    //刷新父页面 已分配角色页面
			parent.parent.AWS_Security_Group_Page_8.location.href = "./w?sid="+ frmMain.sid.value + "&cmd=CONSOLE_M_SEC_GROUP_ROLESECURITY_OPEN&groupId=" + frmMain.groupId.value;
	    }
	});
}
function changeRole(){
	 $("#roleName").keyup(function(event){
	 	if (event.keyCode == 13) {
	        searchRole("1", pageLimit);
	 	}
    });
}
function changeGroup(){
	$('#roleGroupName').on("change",function(){
        searchRole("1", pageLimit);
    });
}
function searchRole(pageNum, pageLimit) {
	window.location.href = "./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_M_SEC_GROUP_ROLELIST&groupId=" + frmMain.groupId.value + "&roleName=" + encodeURI(frmMain.roleName.value) + "&roleGroupName=" + encodeURI(frmMain.roleGroupName.value) + "&pageNum=" + pageNum + "&pageLimit=" + pageLimit;
}
function loadingPage() {
	$("#pagination").pagination(countNum, {
		pageLimit: pageLimit,
		showItem: 10,
		currentPage: pageNum,
		ellipseCount: 0,
		linkTo: "#",
		ellipseText: "...",
		prevShowAlways: true,
		nextShowAlways: true,
		showIfSinglePage: true,
		loadFirstPage: false,
		showDisplay: true,
		display: "显示 {0} 到 {1} 条， 共 {2} 条",
		callback: function (pageNum, start, dom) {
			searchRole(pageNum, pageLimit);
		}
	});
}