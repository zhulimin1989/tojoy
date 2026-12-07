function addSecrity() {
	form = document.getElementById('frmMain');
	form.cmd.value = 'CONSOLE_M_PROCESS_START_SECURITY_SAVE';
	form.securityList.value = selectChecked(form);
	form.target = "_self";
	form.submit();
	//disableAll(form);

}

function openSecurityGroup(form, groupId, mycmd) {
	form.cmd.value = mycmd;
	form.groupId.value = groupId;
	var newWin = "securityGroup" + groupId;
	window.open('../commons/wait.htm', newWin, 'width=750,height=380,location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=yes');
	form.target = newWin;
	form.submit();
}

function changeSelect() {
	frmMain.cmd.value = "WorkFlow_Flex_Design_Start_Security_List";
	frmMain.target = "_self";
	frmMain.submit();
	disableAll(frmMain);
}

function reloadhtml() {
	//var sid=document.getElementsByName("sid")[0].value;
	//var wfId=document.getElementsByName("processDefId")[0].value;
	//window.location.href=encodeURI("./w?sid="+sid+"&cmd=WorkFlow_Flex_Design_Start_Security_List&workFlowId="+wfId+"&selectType=0");
	//return false;
	window.location.reload();
}