var sid;
$(function(){
	 sid=$("input[name='sid']").val();
});
function hisOpenSecurityGroup(id,text){
	var htmlSrc = htmlSrc = encodeURI("./w?sid="+sid+"&cmd=CONSOLE_M_SEC_GROUP_OPEN&groupId="+id);
	var iconCls = "iconSecurityGroup";
	if(mainFrame.SecurityView){
		mainFrame.createViewTab(id,text,iconCls,htmlSrc);
	}else{
		mainFrame.location = encodeURI('./w?sid=' + sid + '&cmd=CONSOLE_M_SECURITY');
		document.getElementById('workspace_aws').style.display='';	
		document.getElementById('welcome_aws').style.display='none';
		setTimeout(function(){
			//mainFrame.createViewTab(id,text,iconCls,htmlSrc);
			openSecurityTab(id,text,htmlSrc);
		},1000);
	}
}

function openSecurityTab(id,text,htmlSrc){
	var setting = {
			item:{
				title:text,
				index:id
			},
			close:true
		};	
		if ($("#right").find(".awsui-layout-iframe[index=" +id + "]").length) {
			mainFrame.tabs_.focusTab(id);
			 return;
		}
		var html = $("<iframe index='"+id+"'  name='"+id+"' src='"+htmlSrc+"' class='awsui-layout-iframe' frameborder=0 width=100% height=100%></iframe>").appendTo(mainFrame.tabs_.tabContentPanel);
		mainFrame.tabs_.addTab(setting);
}


function hisOpenDepartment(id,text,companyId,parentId){
	var htmlSrc = "./w?sid="+sid+"&cmd=CONSOLE_M_ORG_DEPT_OPEN&companyId="+companyId+"&parentId="+parentId+"&departmentId="+id;
	var iconCls = "iconDepartment";
	if(mainFrame.orgOpen==undefined){
		mainFrame.location = encodeURI('./w?sid=' + sid + '&cmd=CONSOLE_M_ORGANIZATION');
		document.getElementById('workspace_aws').style.display='';	
		document.getElementById('welcome_aws').style.display='none';
	}
	setTimeout(function(){
		//mainFrame.createViewTab(id,text,iconCls,htmlSrc);
		creaetOrgTab(id,text,htmlSrc);
	},1000);
	
}

function hisOpenRole(id,text,group){
	var htmlSrc = "./w?sid="+sid+"&cmd=CONSOLE_M_ORG_ROLE_OPEN&role_id="+id+"&groupName="+group;
	var iconCls = "iconRoleTab";
	if(mainFrame.orgOpen==undefined){
		mainFrame.location = encodeURI('./w?sid=' + sid + '&cmd=CONSOLE_M_ORGANIZATION');
		document.getElementById('workspace_aws').style.display='';	
		document.getElementById('welcome_aws').style.display='none';
	}
	setTimeout(function(){
		creaetOrgTab(id,text,htmlSrc);
	},1000);
	
}

function hisOpenUser(id,text,iconCls,companyId,deptId){
	var htmlSrc = "./w?sid="+sid+"&cmd=CONSOLE_M_ORG_USER_OPEN&user_id="+id+"&select_company="+companyId+"&select_dept="+deptId;
	//var newtext = "用户-"+text;
	if(mainFrame.orgOpen==undefined){
		mainFrame.location = encodeURI('./w?sid=' + sid + '&cmd=CONSOLE_M_ORGANIZATION');
		document.getElementById('workspace_aws').style.display='';	
		document.getElementById('welcome_aws').style.display='none';
	}
	setTimeout(function(){
		creaetOrgTab(id,text,htmlSrc);
	},1000);
	
}

function hisOpenOrgTeam(id,text,iconCls){
	var htmlSrc = "./w?sid="+sid+"&cmd=CONSOLE_M_ORG_TEAM_OPEN&team_id="+id;
	if(mainFrame.orgOpen==undefined){
		mainFrame.location = encodeURI('./w?sid=' + sid + '&cmd=CONSOLE_M_ORGANIZATION');
		document.getElementById('workspace_aws').style.display='';	
		document.getElementById('welcome_aws').style.display='none';
	}
	 setTimeout(function(){
		 creaetOrgTab(id,text,htmlSrc);
		 var tree=mainFrame.orgTree;
		 var treeItem = tree.treeObj.find("[tbindex='AWS_NODE_RT_ID_Team']");
		 tree.expandNode(treeItem);
	 },1000);
}

//"CONSOLE_M_ORG_V_COMPANY_OPEN","CONSOLE_M_ORG_V_DEPARTMENT_OPEN","CONSOLE_M_ORG_V_USER_OPEN"
function hisOpenCompany(id,text,iconCls){
	var htmlSrc = "./w?sid="+sid+"&cmd=CONSOLE_M_ORG_COMPANY_OPEN&companyId="+id;
	if(mainFrame.orgOpen==undefined){
		mainFrame.location = encodeURI('./w?sid=' + sid + '&cmd=CONSOLE_M_ORGANIZATION');
		document.getElementById('workspace_aws').style.display='';	
		document.getElementById('welcome_aws').style.display='none';
	}
	 setTimeout(function(){
		creaetOrgTab(id,text,htmlSrc);
	 },1000);
}

//打开虚拟单位
function hisOpenVCompany(id,text,g,iconCls){
	var htmlSrc = "./w?sid="+sid+"&cmd=CONSOLE_M_ORG_V_COMPANY_OPEN&companyId="+id;
	if(mainFrame.orgOpen==undefined){
		mainFrame.location = encodeURI('./w?sid=' + sid + '&cmd=CONSOLE_M_ORGANIZATION');
		document.getElementById('workspace_aws').style.display='';	
		document.getElementById('welcome_aws').style.display='none';
	}
	 setTimeout(function(){
		creaetOrgTab(id,text,htmlSrc);
		 treeExpand(g,id);
		 
	 },1000);
}
//打开 数据字典
function hisOpenDictionary(dname,appId,metId,type,iconCls){
	  mainFrame.location=encodeURI('./w?sid='+sid+'&cmd=CONSOLE_M_BM_PORTAL');
	  document.getElementById('workspace_aws').style.display='';	
	  document.getElementById('welcome_aws').style.display='none';
	 setTimeout(function(){
	 	mainFrame.document.getElementById("bm_navigation").contentWindow.processCreateModel("XD","",appId);
	 	setTimeout(function(){
				mainFrame.document.getElementsByName("xmldict")[0].contentWindow.createViewTab('createXD',dname,dname,dname);	 		
	 	},500);
	 },1000);
}


function treeExpand(g,cid,deptid,userid){
	var id = 'AWS_NODE_VRT_ID_VOrg';
	var treeItem = mainFrame.orgTree.treeObj.find("[tbindex='"+id+"']");
	mainFrame.orgTree.expandNode(treeItem);
	treeItem = mainFrame.orgTree.treeObj.find("[tbindex='AWS_NODE_VG_ID_"+g+"']");
	mainFrame.orgTree.expandNode(treeItem);
	if(cid&&deptid){
		 treeItem = mainFrame.orgTree.treeObj.find("[tbindex='AWS_NODE_VC_ID_"+cid+"']");
		 mainFrame.orgTree.expandNode(treeItem);
		
	}
	if(cid&&deptid&&userid){
		// treeItem = mainFrame.orgTree.treeObj.find("[tabindex='AWS_NODE_VU_ID_"+userid+"']");
		// mainFrame.orgTree.expandNode(treeItem);
		treeItem = mainFrame.orgTree.treeObj.find("[tbindex='AWS_NODE_VD_ID_"+deptid+"']");
		mainFrame.orgTree.expandNode(treeItem);
	}
	 
}


//打开虚拟部门
function hisOpenVDept(id,text,cid,parentid,g,iconCls){
	var htmlSrc = "./login.wf?sid="+sid+"&cmd=CONSOLE_M_ORG_V_DEPARTMENT_OPEN&departmentId="+id+"&companyId="+cid+"&parentId="+parentid;
	if(mainFrame.orgOpen==undefined){
		mainFrame.location = encodeURI('./w?sid=' + sid + '&cmd=CONSOLE_M_ORGANIZATION');
		document.getElementById('workspace_aws').style.display='';	
		document.getElementById('welcome_aws').style.display='none';
	}
	 setTimeout(function(){
		creaetOrgTab(id,text,htmlSrc);
		treeExpand(g,cid,id);
	 },1000);
}
//打开虚拟人员
function hisOpenVUser(id,text,cid,deptId,g,iconCls){
	var htmlSrc = "./login.wf?sid="+sid+"&cmd=CONSOLE_M_ORG_V_USER_OPEN&user_id="+id+"&select_company="+cid+"&select_dept="+deptId;
	if(mainFrame.orgOpen==undefined){
		mainFrame.location = encodeURI('./w?sid=' + sid + '&cmd=CONSOLE_M_ORGANIZATION');
		document.getElementById('workspace_aws').style.display='';	
		document.getElementById('welcome_aws').style.display='none';
	}
		 setTimeout(function(){
			creaetOrgTab(id,text,htmlSrc);
			treeExpand(g,cid,deptId,id);
		 },1000);
}


function creaetOrgTab(id,text,htmlSrc){
	var setting = {
		item : {
			title : text,
			index : id
		},
		contextMenu : true,
		contextMenuTarget : "contextMenu1",
		close : true
	};
	var html = $("<iframe index='" + id+ "' frameborder='0' height='100%' width='100%' class='awsui-layout-iframe' src='" + htmlSrc+ "'></iframe>").appendTo(mainFrame.orgTab.tabContentPanel);
	mainFrame.orgTab.addTab(setting);
}

//让团队小组树展开并打开相应teamid的页签
function openTeamById(teamId){
	var tree=mainFrame.orgTree;
	var treeItem = tree.treeObj.find("[tbindex='AWS_NODE_RT_ID_Team']");
	tree.expandNode(treeItem);
	var node=tree.getNodeById("AWS_NODE_OT_ID_"+teamId);
	mainFrame.mouseDown(node);
}


function hisOpenView(processGroupName,title,iconCls){
    // var htmlSrc = "./w?sid="+sid+"&cmd=Sys_DW_Design&wfStyle="+wfStyle+"&title="+title;
	if(mainFrame.bm_navigation){
	}else{
		mainFrame.location=encodeURI('./w?sid='+sid+'&cmd=CONSOLE_M_BM_PORTAL');
		document.getElementById('workspace_aws').style.display='';	
		document.getElementById('welcome_aws').style.display='none';
	}
	setTimeout(function(){
		openViewCard(processGroupName,title,iconCls);
	},1000);
}

function hisOpenWF(id,text,ics,appId){
	if(mainFrame.bm_navigation){
	}else{
		mainFrame.location=encodeURI('./w?sid='+sid+'&cmd=CONSOLE_M_BM_PORTAL');
	}
	try{
		document.getElementById('workspace_aws').style.display='';	
	    document.getElementById('welcome_aws').style.display='none';
	}catch(e){
		
	}
	setTimeout(function(){
			openWorkFlowCard(id,text,ics,null,appId);
	},1000);
}

function hisOpenMetaDataCard(id,text,ics){
	if(mainFrame.bm_navigation==undefined){
		mainFrame.location=encodeURI('./w?sid='+sid+'&cmd=CONSOLE_M_BM_PORTAL');
	}
	document.getElementById('workspace_aws').style.display='';	
	document.getElementById('welcome_aws').style.display='none';
	setTimeout(function(){
			openMetaDataCard(id,text,ics);
	},1000);
}

function hisOpenForm(id,text,ics){
	if(mainFrame.bm_navigation==undefined){
		mainFrame.location=encodeURI('./w?sid='+sid+'&cmd=CONSOLE_M_BM_PORTAL');
	}
	document.getElementById('workspace_aws').style.display='';	
	document.getElementById('welcome_aws').style.display='none';
	setTimeout(function(){
		openFormCard(id,text,ics);
	},1000);
}

function hisOpenDigger(id,text,ics,type){
	if(mainFrame.bm_navigation==undefined){
		mainFrame.location=encodeURI('./w?sid='+sid+'&cmd=CONSOLE_M_BM_PORTAL');
	}
	document.getElementById('workspace_aws').style.display='';	
	document.getElementById('welcome_aws').style.display='none';
	setTimeout(function(){
		openDashboardCard(id, text, ics, undefined, type);
	},1000);
	
}

function openCC(id,type,text,iconCls){
	var url = "./w?sid="+sid+"&cmd=CONSOLE_I_CC_DESIGN_OPEN&type="+type + "&id="+ id;
	if(mainFrame.CCView){
		mainFrame.CCView.openCCTab(id,text,iconCls,url);
	}else{
		mainFrame.location=encodeURI('./w?sid='+sid+'&cmd=CONSOLE_I_CC_MAIN');
	}
	document.getElementById('workspace_aws').style.display='';	
	document.getElementById('welcome_aws').style.display='none';
	setTimeout(function(){
		openBridgeCard(id,text,ics);
	},1000);
}

function openSchedule(id,group,disabled){
	if(typeof(mainFrame.openScheduleWin)=='function'){
		mainFrame.openScheduleWin(id,group,disabled);
	}else{
		mainFrame.location=encodeURI('./w?sid='+sid+'&cmd=CONSOLE_I_JOB_SCHEDULE_LIST');
		document.getElementById('workspace_aws').style.display='';	
		document.getElementById('welcome_aws').style.display='none';
		var interval = setInterval(function(){
			if(typeof(mainFrame.openScheduleWin)=='function'){
				clearInterval(interval);
				mainFrame.openScheduleWin(id,group,disabled);
			}
		},300);
		
		
	}
}

function checkActive(id){
    if($('#'+id+'_panel:hidden').length > 0)
       $('#'+id).removeClass('active');
    else
       window.setTimeout(checkActive, 300, id);
 };
 
 function loadPage(pageNow,system){
   $.ajax({
		  url: './w',
	      type: "POST", 
	      data: ({
		    sid :sid,
			cmd : 'CONSOLE_RECORD_LOAD_CONTENT',
			system:system,
			pageNow:pageNow
		  }), 
	      async:true, 
	      success: function(msg){
	   		 $('#history_block > .page').html('');
			 var div = $('#history_block > .page');
		     div.append(msg);
	      } 
	   }
	);
 }
 
 function loadDiv(pageNow,system){
   $.ajax({
		  url: './w',
	      type: "POST", 
	      data: ({
		    sid :$("input[name=sid]").val(),
			cmd : 'CONSOLE_RECORD_LOAD_DIV',
			system:system,
			pageNow:pageNow
		  }), 
	      async:true, 
	      success: function(msg){
	   		 $('#history_panel > .center').html('');
			 var div = $('#history_panel > .center');
		     div.append(msg);

		     $('#history_panel > .center > .bottom > a:first').addClass('active');
		     $('#history_panel > .center > .bottom > a').click(function(){
		        var block = $('#history_block');
		        $(this).parent().children('a').removeClass('active');
		        $(this).addClass('active');
		     });
	      } 
	   }
	);
 }
 
 function initHistory(){
	$('#history').bind('click', function(){
		   if($('#'+this.id+'_panel:visible').length)
		   {
		      $('#'+this.id+'_panel').animate({top:-$('#'+this.id+'_panel').outerHeight()}, 300, function(){$(this).hide()});
		      return;
		   }
		    loadDiv(0,1);
		    var t = (document.documentElement.clientHeight - 448)/2;
			$('#'+this.id+'_panel').show().animate({top:t}, 300);
			   
		   //面板位置
		   $('#'+this.id+'_panel').css('left', ($(document).width()-$('#'+this.id+'_panel').width())/2);
		   $('#'+this.id+'_panel').css({top: -$('#'+this.id+'_panel').outerHeight()});

		   //常用任务图标设为active状态
		   $(this).addClass('active');
		   window.setTimeout(checkActive, 300, this.id);
		});
	
    //绑定常用任务面板左右翻页hover事件
      $('#history_panel > .left').hover(
         function(){var pageNow = activePage();if(pageNow!=null && pageNow>=1)$(this).addClass('left-active');},
         function(){$(this).removeClass('left-active');}
      );
      
      $('#history_panel > .right').hover(
         function(){var pageNow = activePage();if(pageNow!=null && pageNow < pageAll()){$(this).addClass('right-active');}},
         function(){$(this).removeClass('right-active');}
      );

      //绑定常用任务面板左右翻页click事件
      $('#history_panel > .left').bind('click', function(){
    	  	var pageNow = activePage();
    	 	if(pageNow!=null && pageNow > 0){
    	 		$('#HFScoll'+(pageNow-1)).click();
         	}
      });

      $('#history_panel > .right').bind('click', function(){
    	  var pageNow = activePage();
          if(pageNow!=null && pageNow < pageAll()){
        	 $('#HFScoll'+(pageNow+1)).click();
          }
      });
 }
 
 function pageAll(){
	 var pageAll = parseInt($('#history_panel > .center > .bottom').attr("pageAll"));
	 return pageAll-1;
 }
 
 function activePage(){
	 var id = $('#history_panel > .center > .bottom > .active').attr("id");
	 if(id){
		 var pageNow = parseInt(id.substring("HFScoll".length));
		 return pageNow;
	 }

	 return null;
 }
 
 $(function(){
	//if(Ext.isIE){
	//	Ext.EventManager.removeListener(document,"mousemove", Ext.dd.DragDropMgr.handleMouseMove);
	//}
	
	initHistory();
	
	$('#history_panel').bind('mousedown',f_down);
	$('#history_panel').bind('mouseup',f_up);
	$('#history_panel').bind('mousemove',f_move);
 });
 
//当前拖动对象
 var currentMoveObj = null;
 var relLeft;
 var relTop;
 $(document).bind('keydown',function(k){
	 if($('#history_panel:visible').length){
		 if(k.keyCode==39){
			 $('#history_panel > .right').click();
		 }else if(k.keyCode==37){
			 $('#history_panel > .left').click();
		 }else if(k.keyCode==27){
			 $('#history').click();
		 }
	 }else if(k.keyCode==119){
		 $('#history').click();
	 }
 });
 
 function f_down() {
 	if (document.all) {
 		document.getElementById("history_panel").style.cursor = "move";
 		currentMoveObj = this;
 		// 让对象捕捉鼠标事件，跟随鼠标做出响应
 		currentMoveObj.setCapture();
 		currentMoveObj.style.position = "absolute";

 		relLeft = event.x - currentMoveObj.style.pixelLeft;
 		relTop = event.y - currentMoveObj.style.pixelTop;
 	}
 }

 if (document.all) {
 	window.document.attachEvent('onmouseup', function() {
 		if (currentMoveObj != null) {
 			currentMoveObj.releaseCapture();
 			currentMoveObj = null;
 		} else {
 		}
 	});
 }

 function f_move(obj) { 
 	if (document.all) {
 		if (currentMoveObj != null) {
 			currentMoveObj.style.pixelLeft = event.x - relLeft;
 			currentMoveObj.style.pixelTop = event.y - relTop;
 		}
 	}
 }
 function f_up(obj) { 
 	if (document.all) {
 		document.getElementById("history_panel").style.cursor = "auto";
 	}
 }