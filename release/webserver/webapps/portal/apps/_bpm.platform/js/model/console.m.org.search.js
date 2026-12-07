function openCompany(companyId, tabTitle) {
	var frmMain=document.getElementById("frmMain");
	var url="./w?sid="+encodeURI(frmMain.sid.value)+"&cmd=CONSOLE_M_ORG_COMPANY_OPEN&companyId="+companyId;
	var frameName = "AWS_ORG_Tab_Form_" + companyId;
	var tabId = frameName;
	createOrgTab(tabTitle,companyId,url,frameName);
	return false;
}

function openDepartment(parentId, departmentId, companyId, tabTitle) {
	var frmMain=document.getElementById("frmMain");
	var url="./w?sid="+encodeURI(frmMain.sid.value)+"&cmd=CONSOLE_M_ORG_DEPT_OPEN&parentId="+parentId+"&departmentId="+departmentId+"&companyId="+companyId;
	var frameName = "AWS_ORG_Tab_Form_" + departmentId;
	var tabId = frameName;
	createOrgTab(tabTitle,departmentId,url,frameName);
	return false;
}

function openUser(companyId, departmentId, userId,tabTitle) {
	var frmMain=document.getElementById("frmMain");
	var url="./w?sid="+encodeURI(frmMain.sid.value)+"&cmd=CONSOLE_M_ORG_USER_OPEN&select_company="+companyId+"&select_dept="+departmentId+"&user_id="+userId;
	var frameName = "AWS_ORG_Tab_Form_" + userId;
	var tabId = frameName;
	createOrgTab(tabTitle,userId,url,frameName);
	return false;
}

function openRole(roleId, tabTitle) {
	var frmMain=document.getElementById("frmMain");
	var url="./w?sid="+encodeURI(frmMain.sid.value)+"&cmd=CONSOLE_M_ORG_ROLE_OPEN&role_id="+roleId;
	var frameName = "AWS_ORG_Tab_Form_" + roleId;
	var tabId = frameName;
	createOrgTab(tabTitle,roleId,url,frameName);
	return false;
}
function openTeam(teamId, tabTitle) {
	var frmMain=document.getElementById("frmMain");
	var url="./w?sid="+encodeURI(frmMain.sid.value)+"&cmd=CONSOLE_M_ORG_TEAM_OPEN&team_id="+teamId;
	var frameName = "AWS_ORG_Tab_Form_" + teamId;
	var tabId = frameName;
	createOrgTab(tabTitle,teamId,url,frameName);
	return false;
}
