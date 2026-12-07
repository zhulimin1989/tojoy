$(document).ready(function(){
  
   //风格列表li点击时添加样式
   $("li").on({        
        click: function(){  		       
            $(this).addClass("liOnClick");
        }
    });
    
});

//Tab选项卡
var bmtabs;

/**
 * @description 打开配置窗口
 * @param {} appId
 * @param {} appName
 * @param {} isPortletContainer
 */
function openConfigDialog(appId,appName,isPortletContainer){
	
	//去掉点击的样式
	$("li").each(function(i,obj){
		  var liappId =  $(this).attr("appId");
		  if(liappId != appId){
		  	 $(this).removeClass("liOnClick");		  	
		  }
	});
	
	//运维权限的校验
	awsui.ajax.request({
          type : "post",
          url : "../r/jd",
          data:{
				sid : sessionId,
				cmd : 'CONSOLE_P_LF_STYLE_VALIDATE_APP',
				appId : appId				
		   },
          dataType:"json",
          alert:false,
          success : function(r) {
              if(r.result == 'warning'){                                   
                  var options = {
			           title : "提示",
			           content:r.msg,
			           type:"alert"			          
		          };
		         $.confirm(options);
		
              }else if(r.result == 'error'){
                 $.simpleAlert(r.msg, r.result,"no");
              }else{
                 openDialog(appId,appName,isPortletContainer);
              }             
           }
   });
}
/**
 * @description 打开对话框
 * @param {} appId
 * @param {} appName
 * @param {} isPortletContainer
 */
function openDialog(appId,appName,isPortletContainer){  
	//对话框
	$("#dialog-normal").dialog({
		    title: appName,
			buttons:[
						{text:'确定',cls:"blue",handler:okHandler},
						{text:'取消',handler:cancelHandler}
				    ],
		    onClose:function(){
    	       $("#awsui-tabs").html("");
            }
	});		
	
    //选项卡
	bmtabs = awsui.tabs.init($("#awsui-tabs"),{contentPanel:$("#awsui-tabs-content")});
	
	var appIframeSrc = "../r/w?sid="+sessionId+"&cmd=CONSOLE_P_LF_STYLE_EDIT&editType=AppStrategy&appId="+appId+"&tempTime="+new Date().toString();

	addTab($("#appIframe"),'应用策略','appIframe',encodeURI(appIframeSrc));
	
	if(isPortletContainer == "true"){
	   var deskIframeSrc = "../r/w?sid="+sessionId+"&cmd=CONSOLE_P_LF_STYLE_EDIT&editType=PortalDeskLayout&appId="+appId+"&tempTime="+new Date().toString();
	   addTab($("#deskIframe"),'桌面布局','deskIframe',encodeURI(deskIframeSrc));
	}
	
	bmtabs.focusTab("appIframe");	
}


/**
 * @description 添加一个选项卡
 * @param {} obj  iframe对象
 * @param {} title 选项卡标题
 * @param {} index 选项卡index
 * @param {} url iframe的URL
 */
function addTab(obj,title,index,url){
		obj.attr("src",url);
		
		var setting = {
			item:{
				title:title,
				index:index,
				type:'iframe'
			},
			close:false
		};
		
		obj.appendTo(bmtabs.tabContentPanel);
		
		bmtabs.addTab(setting);
};	

//点击确定按钮
function okHandler(){	
	$("#dialog-normal").dialog("close");
	saveAll();
}

//点击取消按钮
function cancelHandler(){	
	$("#dialog-normal").dialog("close");	
}


function getCheckList(elName){
	var checkList= $("#appIframe")[0].contentWindow.document.getElementsByName(elName);
	var checkValue='';
	for(var i=0;i<checkList.length;i++){
		console.log($(checkBut).attr("name"));
		var checkBut=checkList[i];
		if($(checkBut).prop("checked")){
			checkValue=checkValue+checkBut.value+' ';
		}
	}
	checkValue = checkValue.trim();
	return checkValue;
}

function getNavSubSystemlayoutOpt(){ 
	
	var navSubSystemParams = "";
	$(".navSubSystem-items",window.frames['deskIframe'].document).each(function(i,tempObj){
		
		var navSubSystemId = tempObj.getAttribute("id");
		
		var checkBoxId = "isShowPortalDesk_" + navSubSystemId;
		
		//是否提供独立的Portal桌面
	    var isShowPortalDeskBut = window.frames['deskIframe'].document.getElementById(checkBoxId);	    
	    var isShowPortalDesk = isShowPortalDeskBut.checked;	    
	    if(isShowPortalDeskBut.checked == true){
	    	//桌面风格
	    	var elName = "layoutOpt_"+navSubSystemId;
	    	var radioObjs = window.frames['deskIframe'].document.getElementsByName(elName);	    	
	    	var portalLayout = "{";	    	
	    	for(var j=0;j<radioObjs.length;j++){
	    		var radioBut = radioObjs[j];
	    		if(radioBut.checked == true){
	    			portalLayout = portalLayout +  radioBut.value;
	    			break;
	    		}
	    	}
	    	portalLayout = portalLayout + "}";
	    	
	    	//桌面内容
	    	var iframeId = "deskContent_"+navSubSystemId;
	    	var deskContentGrid = window.frames['deskIframe'].frames[iframeId].$grid; 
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
	    }
	    
	    //数据的结构[obj_00093403df6a17ed729913d64f48f930 true {portal-layout_6.tpl} {4030:admin:1}{4031:admin:2}]
		var tempData = "[" + navSubSystemId + " " + isShowPortalDesk + " " + portalLayout + " " + portalLocked + "]";
	    
	    navSubSystemParams = navSubSystemParams + tempData;
    });
  
   return navSubSystemParams;
}

//保存风格的配置
function saveAll(){
	//应用策略
	//第一优先级(角色)
	var roleList = awsui.encode($("#appIframe")[0].contentWindow.checkChangedRole);
	//第二优先级(组织单元)
	var comList = getCheckList('companyListCheckBut');
	//第三优先级(默认)
	var defCheck = getCheckList('defaultCkeked');
	
	var appId =  $("#appIframe")[0].contentWindow.appId;
	
	//是否提供标准的Portal布局和Portlet
	var isPortletContainer = window.frames['appIframe'].isPortletContainer;
	
	var navSubSystemParams = "";
	
	if(isPortletContainer == "true"){	 
	    navSubSystemParams = getNavSubSystemlayoutOpt();
	}
	
	awsui.ajax.request({
          type : "post",
          url : "../r/jd",
          data:{
				sid : sessionId,
				cmd : 'CONSOLE_P_LF_STYLE_SAVE',
				appId : appId,
				roleList : roleList,
				companyList : comList,
				defCheck : defCheck,
				navSubSystemParams : navSubSystemParams
		  },
          dataType:"json",
          alert : false,
          success : function(r) {
              if(r.result == 'warning'){
                  $.simpleAlert(r.msg, r.result, 2000);
              }else if(r.result == 'error'){
                  $.simpleAlert(r.msg, r.result, 2000);
              } else{
                  var cb = function() {
					window.location="../r/w?sid="+sessionId+"&cmd=CONSOLE_P_LF_STYLE_MAIN";
				  };
				  $.simpleAlert(r.msg,r.result,500,{model:true,callback:cb});
              }             
           }
   });
		
}

