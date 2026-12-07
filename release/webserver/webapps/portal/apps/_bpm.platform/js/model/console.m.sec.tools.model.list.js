$(document).ready(function(){

	initToolBar();
	
	$("#btnRefresh").click(function(){
		execMyCommand(frmMain, 'CONSOLE_M_ORG_USERMODEL_WEB_LIST');
		return false;
	});
	
	execMyCommand2(frmMain,'CONSOLE_M_ORG_USERMODEL_MODEL_USER','0','');
});

function initToolBar(){
	$("#NorthPanel").append($("<div class='awsui-toolbar fixed' style='position:fixed;'><a id='btnRefresh' class='awsui-linkbutton'><span class='icon icon-refresh'></span><span class='title'>刷新</span></a></div>"));
	var parHeight = window.parent.$("#right")[0].style.height;
	var contentHeight = (parHeight.replace("px","")-56)+"px";
	$("#WestPanel").css("height",contentHeight);
	$("#CenterPanel").css("height",contentHeight).append($("<iframe id=VIEW_SECURITY name=VIEW_SECURITY frameborder=0 width=100% height=100%></iframe>"));
}

function execMyCommand(form, cmd) {
	form.cmd.value = cmd;
	form.target = "_self";
	disableAll(form);
	form.submit();
}
function execMyCommand2(form, cmd, modelid, modelname) {
	form.cmd.value = cmd;
	form.modelid.value = modelid;
	form.modelname.value = modelname;
	form.target = "VIEW_SECURITY";
	disableAll(form);
	form.submit();
	enableAll(form);
}

function enableAll(frm){
	for(i=0;i< frm.elements.length;i++){
		 if(frm.elements[i].type=='button'){
		 	frm.elements[i].disabled=false;
		 }
	}
}

function disableAll(frm){
		for(i=0;i< frm.elements.length;i++){
			 if(frm.elements[i].type=='button'){
			 	frm.elements[i].disabled=true;
			 }
		}
		try{
			parent.topFrame.loadingProcessBar();
		}catch(e){
			try{
				parent.opener.parent.topFrame.loadingProcessBar();
			}catch(e1){
				try{
					parent.parent.parent.topFrame.loadingProcessBar();
				}catch(e2){					
				}			
			}
		}
	try{
		parent.topFrame.resetProcessBar();
	}catch(e){
		try{
			parent.opener.parent.topFrame.resetProcessBar();
		}catch(e1){
			try{
				parent.parent.parent.topFrame.resetProcessBar();
			}catch(e2){
				try{
					parent.parent.parent.parent.topFrame.resetProcessBar();
				}catch(e3){
					
				}			
			}
		}	
	}
  
}