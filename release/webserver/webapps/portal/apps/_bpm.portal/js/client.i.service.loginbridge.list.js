 function execMyCommand(form,mycmd){
	form.cmd.value=mycmd; 	
	if (mycmd=='CONSOLE_I_CC_LOGINBRIDGE_REMOVE'){
		var selectList=selectChecked(form);
		if (selectList==''){
			alert(请选中您要删除的应用系统连接桥);
			return false;
		}		
		else{
		    	if ( false==confirm(确认要删除选中的应用系统连接桥吗 ) ){
		    		return false;
		    	}
		}
		form.loginBridgeId.value=selectList;
	}else if(mycmd=='CONSOLE_I_CC_LOGINBRIDGE_CREATE'){
	 	form.loginBridgeId.value=0; 	
 		loginBridgeName= prompt(请输入登录连接桥名称,"")
 		if (loginBridgeName=="" ||loginBridgeName ==null){
 			return false;
 		}else{
		 	if (loginBridgeName==""){
		 		alert(请填登录连接桥名称);
		 		return false;
		 	} 		
 			form.loginBridgeName.value=loginBridgeName;
 		}	 	
		var newWin=getNewTarget();
		window.open('../commons/wait.htm',newWin,'width=750,height=380,location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=yes');
	 	form.target=newWin;
	 	form.submit();
	 	return false;	 		
	}  	 	
 	else if(mycmd=='CONSOLE_I_CC_LOGINBRIDGE_OPEN'){
		form.pageType=0;
		var newWin=getNewTarget();
		window.open('../commons/wait.htm',newWin,'width=750,height=380,location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=yes');
	 	form.target=newWin;
	 	form.submit();
	 	return false;			
	}  	
 	form.target="_self";
 	disableAll(form);
 	form.submit();
 	return false; 	
 }
 
 function execMyCommand2(form,loginBridgeId,mycmd){
	form.cmd.value=mycmd; 	
	form.loginBridgeId.value=loginBridgeId;	
	var newWin=getNewTarget();
	window.open('../commons/wait.htm',newWin,'width=750,height=380,location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=yes');
 	form.target=newWin;
 	form.submit();
 	return false;	
 }