 function execMyCommand(form,mycmd){
 	form.cmd.value=mycmd;
 	if(mycmd=='CONSOLE_M_ORG_ROLESECURITY_SECURITYGROUP_SAVE'){
    	if ( false==confirm("确认要将当前角色加入到选定的权限组吗？加入权限组后将获得该权限组拥有的各种权限资源。" ) ){
    		return false;
    	} 	
 		form.securityList.value=selectChecked(form);
 	}
 	form.target="_self";
 	form.submit(); 	
 	disableAll(form);
 }
 
  function openSecurityGroup(form,groupId,mycmd){
 	form.cmd.value=mycmd;
 	form.groupId.value=groupId;
 	var newWin="securityGroup"+groupId;
	window.open('../commons/wait.htm',newWin,'width=750,height=380,location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=yes');
 	form.target=newWin;
 	form.submit();
 }
 
 function openRoleSecurityGroup(form,roleId,mycmd){
	 
 	form.cmd.value=mycmd;
 	form.groupId.value=roleId;

 	form.target="RoleSecurityPage";
 	form.submit();
 	//form.cmd.value="CONSOLE_M_ORG_ROLE_MEMBER_LIST";
	/*
 	form.groupId.value=roleId;
 	form.target="RoleUserPage";
 	form.submit(); 	
	*/
 }
 
 