$(document).ready(function(){
	 $(".txt .awsui-pickatime").pickatime({
		  format: 'HH:i'
	  });
});
//执行键盘操作触发的Ajax字典请求
function openAjaxDictionary(form,obj,xmlFile,dbFilter){

 	return false;  	
} 

 //打开字典
 function openDictionary(form,RTClass,xmlFile,dbFilter){
 	form.cmd.value="CONSOLE_M_XMLDICT_PUBLIC_OPEN";
 	var swapRTClass=form.RTClass.value;
 	var swapXMLFile=form.xmlFile.value;
 	form.RTClass.value=RTClass;
 	form.xmlFile.value=xmlFile; 
 	var newWin=getNewTarget();	
	window.open('../commons/wait.htm',newWin,'location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=no,resizable=no,width=800 height=380');
	form.target =newWin;
	form.submit();
 	form.RTClass.value=swapRTClass;
 	form.xmlFile.value=swapXMLFile; 	
 	return false; 
 }
 //打开部门组织字典，grid
 function openDepartmentTree(form,valueType,idField,nameField,grid,entityName){
 	valueType=valueType==null?"":valueType;
 	idField=idField==null?"":idField;
 	nameField=nameField==null?"":nameField;
 	grid=grid==null?false:grid;
 	entityName=entityName==null?"":entityName;
 	
 	FrmDialog.open({
		title: "部门",
		width: 400,
		height: 320,
	    url: "./w",
	    data: {
	    	sid: form.sid.value,
	    	cmd: "CONSOLE_M_TREEDICT_DEPARTMENT",
	    	groupstyle: 0,
	    	valueType: valueType,
	    	idField: idField,
	    	nameField: nameField,
	    	entityName: entityName,
	    	grid: grid
	    }
	});
 }
 
 function closeDialog(){
 	FrmDialog.close();
 }
 
  //打开一个URL对话框
 function openURL(form,urlAddress){
 	var newWin=getNewTarget();	
	window.open(urlAddress,newWin,'location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=no,width=350,height=400');
	form.target =newWin;
 	return false; 
 }
 
   //执行一个JavaScript
 function openJavaScript(form,javaScriptContext){
	eval(javaScriptContext);
	return false; 
 }
 
 //打开一个地址簿
 function openmailtree(mail_target){
 	var mail_user=eval('frmMain.'+mail_target+'.value');
	window.open('./w?sid='+frmMain.sid.value+'&cmd=CLIENT_UI_ADDRESS_INNER_OPEN&groupstyle=0&mail_target='+mail_target+'&mail_user='+mail_user,'_blank','left=50,top=50,width=660,height=380,location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=no,resizable=no');
	return false; 
 }
 //普通xml字典使用
 function setParameterFlex(ind,fieldValue){
 		var p=0;
		for ( var i=0; i < frmMain.elements.length; i++ ){
			if ((frmMain.elements[i].type == 'radio' )){				
				if(frmMain.elements[i].value==ind){
					frmMain.elements[i].checked=true;
				}else{
					frmMain.elements[i].checked=false;
				}
			}
		}
 			if(fieldValue!=''){
			var fidldValueArray=fieldValue.split('_P_');
			for(var i=1;i<=fidldValueArray.length&&fidldValueArray.length>1;i++){
				var v=fidldValueArray[i];
				try{
				eval('frmMain.p'+i).value=v;
			}catch(e){}
			}
		}
 	return true;
 	}


 function over_change(src,clrOver){
 	if (!src.contains(event.fromElement)){
 		src.bgColor = '#EBF3F6';
 	}
 }
 
 function out_change(src,clrIn){
 	if (!src.contains(event.toElement)){
 		src.bgColor = clrIn;
 	}
 }
 
 function refreshMe(){//刷新
	frmMain.pageNow.value="1";
 	frmMain.target="_self";
	frmMain.cmd.value='CONSOLE_M_XMLDICT_PUBLIC_OPEN';
	if(frmMain.dbFilter.value.indexOf("~~~~")==0 || frmMain.dbFilter.value.indexOf("^^^")==0){
		frmMain.dbFilter.value='';
	}
	frmMain.submit();
	disableAll(frmMain); 	
	return false;
 }
 function refreshMe2(){//分类列出
 	frmMain.cmd.value='CONSOLE_M_XMLDICT_PUBLIC_OPEN';
	frmMain.pageNow.value="1";	
 	frmMain.dbFilter.value="^^^"+frmMain.choiceValue.value;
 	if(frmMain.choiceValue.value==''){
		frmMain.dbFilter.value='';
	}
	frmMain.target="_self";
 	frmMain.submit();
 	disableAll(frmMain); 	
 	return false;
 }
 function refreshMe3(){//自定义条件查询
 	frmMain.cmd.value='CONSOLE_M_XMLDICT_PUBLIC_OPEN';
	frmMain.pageNow.value="1";
	frmMain.target="_self";
 	frmMain.submit();
 	disableAll(frmMain); 	
 	return false;
 } 
  function gotoPage(form,mycmd,gopage){
	form.cmd.value=mycmd;
	form.pageNow.value=gopage;
 	form.target="_self";
 	form.submit();
 	disableAll(form);
 	return false; 	
 }
 
 //新建子表记录窗口
 function insertRowData(form,mycmd,formId,subSheetId,instanceId){
 	form.cmd.value=mycmd;
 	form.subSheetId.value=subSheetId; 
 	form.formModelId.value=formId; 
 	form.id.value=instanceId;	
 	form.openstate.value=0;
 	var newWin=getNewTarget();	
	window.open('../commons/wait.htm',newWin,'location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=yes,width=700,height=500');
	form.target =newWin;
	form.submit();   
 	return false; 
 }
  //修改子表记录
  function openRowData(form,mycmd,formId,rowId,subSheetId,instanceId){
 	form.cmd.value=mycmd;
 	form.subSheetId.value=subSheetId; 
 	form.formModelId.value=formId; 
 	form.id.value=instanceId;	
 	form.openstate.value=0; 	
 	form.selectId.value=rowId;
	window.open('../commons/wait.htm','openSubBindData'+instanceId,'location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=yes,width=700,height=500');
	form.target = "openSubBindData"+instanceId;
	form.submit();
	AWS_DICTIONARY_ALERT.innerHTML="<img src=../apps/_bpm.platform/img/model/nondynamic.gif alt='"+提示+"'>"+数据可以已经发生了改变请点击右上角刷新链接获取最新的数据+"!";	
 	return false; 
 }
 //删除子表记录
  function removeRowData(form,mycmd,formId,rowId,subSheetId,instanceId){
  	form.target='labelFrame';
 	form.cmd.value=mycmd;
 	form.subSheetId.value=subSheetId; 
 	form.formModelId.value=formId; 
 	form.id.value=instanceId;	
 	form.openstate.value=0; 	
 	form.selectId.value=rowId;	
    var options = {
        title : "提示",
        content:"确定要删除吗",
        model:false,
        onConfirm: function(){
            form.submit();
			disableAll(form);
        },
        onCancel : function(){
            return 1;
        }
    };
	$.confirm(options);
 } 