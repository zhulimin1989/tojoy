 function changePage(form,pageType){
	form.cmd.value="CONSOLE_I_CC_LOGINBRIDGE_OPEN"; 	
	form.pageType.value=pageType;
 	form.target="_self";
 	disableAll(form);
 	form.submit();
 	return false; 	
 }

 function deployFunction(form,url,config){
	var conf = Ext.isEmpty(Ext.urlEncode(config)) ? "" : ("&" + Ext.urlEncode(config));
	var dUrl = './w?sid='+form.sid.value+'&cmd=CONSOLE_COMMON_NAVIGATION_DESIGN_DEPLOY_OPEN&'+ Ext.urlEncode({url:url});
	window.open(dUrl + conf,'_blank','left=50,top=50,width=860,height=430,location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=no,resizable=no');
	return false; 
}