 function saveForm(form,mycmd,htmlName)
 { 
	
	if(form.modelName.value==''){
		if(saveAsForm(form,mycmd)==false){
			return false;	
		}
	}else{
		form.htmlName.value=form.modelName.value;
	}	
	form.htmlContext.value=formContentHtmlEdit.getData();		
	form.htmlContext.value=replaceAll(form.htmlContext.value,'<!--','<!!--');
 	form.target="_self";
	form.cmd.value=mycmd; 
 	form.submit();
 	disableAll(form);	
 	return false;
 }	
 
 function saveAsForm(form,mycmd){
	htmlName= prompt(将表单模型保存为 + ":",form.htmlName.value);
	if (htmlName=="" ||htmlName ==null){
		return false;
	} 
	form.htmlName.value=htmlName;
	return true;
	//saveForm(form,mycmd,htmlName);	
 } 
 
 function replaceStyle(form,mycmd,htmlName)
 {
	form.target="_self";
	form.cmd.value=mycmd;
	form.htmlName.value=htmlName;
 	form.submit();
 	disableAll(form);	
 	return false;
 }
 
 function replaceAll (streng, soeg, erstat){
     var st = streng;
     if (soeg.length == 0)
      return st;
     var idx = st.indexOf(soeg);
     while (idx >= 0)        
     {  
      st = st.substring(0,idx) + erstat + st.substr(idx+soeg.length);
      idx = st.indexOf(soeg);
     }
     return st;
} 
