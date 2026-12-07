//下来提供桌面门户选择的值(用户列表) 
var userList;

$(document).ready(function(){
	initUserList();
});

//初始化提供桌面门户的用户列表
function initUserList(){	
	awsui.ajax.request({
          type : "post",
          url : "../r/jd",
          data:{
				sid : sessionId,
				cmd : 'CONSOLE_P_LF_STYLE_GET_USERS'								
		   },
          dataType:"JSON",
          success : function(r) {          	  
              if(r.result == 'warning'){
                  $.simpleAlert(r.msg, r.result, 2000);
              }else if(r.result == 'error'){
                  $.simpleAlert(r.msg, r.result, 2000);
              }
              else{ 
              	  userList = r.data;
              }             
           }
   });
}



//选择一个子系统
function selectNavSubSystem(obj){
	//样式的切换
	$(".navSubSystem-items").removeClass("current");	
	$(obj).addClass("current");	
	
	currentNavSubSystemId = obj.getAttribute("id");
	
	//内容的切换
	$(".navSubSystem-items").each(function(i,tempObj){		
		var tdId = "portalDeskLayout_" + tempObj.getAttribute("id");		
		if(tempObj.getAttribute("id") == obj.getAttribute("id")){
		   document.getElementById(tdId).style.display='';
		}else{
		   document.getElementById(tdId).style.display='none';
		}            
    });
}

 
//改变现实Portal桌面
function changeShowPortalDesk(obj){	
     var divId = "portalDeskDiv_" + obj.getAttribute("value");     		
     if(obj.checked){     	
     	document.getElementById(divId).style.display='';	
     }else{
		document.getElementById(divId).style.display='none';		
	 }
}



//打开AC授权对话框
function openACDialog(key){		
	FrmDialog.open({
    title:"继承者范围",
    width:750,
    height:270,
    url:"../r/w",
    data:{
        sid:sessionId,
        cmd:"CLIENT_COMMON_AC_ACTION_OPEN",
        resourceId:key,
        resourceType:'platform.portalExtend'
    },
    onClose:function(){
    	 saveNavSystem(); 	
    },
	buttons : [{
		text : '添加',
		cls : "blue",
		handler : function() {
			FrmDialog.win().saveAC();
		}
	}, {
		text : '关闭',
		handler : function() {
			FrmDialog.close();
		}
	}]
   });
}

//保存子系统
function saveNavSystem(){	
	
	var iframeId = "deskContent_"+currentNavSubSystemId;
	var deskContentGrid = window.frames[iframeId].$grid; 
	var options = deskContentGrid.awsGrid("option");
    var data = options.dataModel.data; 
    var portalLocked = "";
    if(data.length > 0){              
       for(var k=0;k<data.length;k++){
           var json = data[k];
           var tempPortalLocked = "{" + json.key+":"+json.offer+":"+json.orderIndex+"}";
               portalLocked = portalLocked + tempPortalLocked;
       }
    }	  
	
	awsui.ajax.request({
          type : "post",
          url : "../r/jd",
          data:{          	
				sid : sessionId,
				cmd : 'CONSOLE_P_LF_STYLE_NAVSYSTEM_EXTENDS_SAVE',	
				navSubSystemId:currentNavSubSystemId,				
				isExtendAdmin:portalLocked						
		   },
          dataType:"JSON",
          success : function(r) { 
              if(r.result == 'warning'){
                 $.simpleAlert(r.msg, r.result, 2000);
              }
              else if(r.result == 'error'){
                  $.simpleAlert(r.msg, r.result, 2000);
              }else{ 
              	  var iframeId = "deskContent_" + currentNavSubSystemId;
    	          window.frames[iframeId].$grid.awsGrid("refreshDataAndView");  
              }             
           }
   });

}



