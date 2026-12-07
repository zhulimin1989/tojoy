
var frmMain;
var awsGrid;
var orgGrid;
jQuery(function() {
	initSearchCombobox();
});
//注册搜索业务模型
function searchAwsGridKeyPress(cmd){
    closeGrid("1");
	$("#searchText").keyup(function(event){
		key=event.which;
		if(key=="27"){
			closeGrid("0");
		}else{
			 var val=$(this).val();
			 if($("#liveSearchGrid").is(":hidden")){
				showGrid("0");
			 }
			if(val!=""&&val!="搜索 业务模型"&&val!="搜索 组织模型"){ //val!=""&&
				var top=$("#searchText").offset().top;
				var left=$("#searchText").offset().left;
				$("#liveSearchGrid").css("top",top+26);
				$("#liveSearchGrid").css("left",left-670+158);
				initSearchGrid(val,cmd);
			}
		}
	});
}

function searchOrgGridKeyPress(cmd){
    closeGrid("0");
	$("#searchText").keyup(function(event){
		key=event.which;
		if(key=="27"){
				closeGrid("1");
		}else{
			var val=$(this).val();
			if($("#liveOrgSearchGrid").is(":hidden")){
				showGrid("1");
			}
			if(val!=""&&val!="搜索 业务模型"&&val!="搜索 组织模型"){
				var top=$("#searchText").offset().top;
				var left=$("#searchText").offset().left;
				$("#liveOrgSearchGrid").css("top",top+26);
				$("#liveOrgSearchGrid").css("left",left-590+158);
				initOrgSearchGrid(val,cmd);
			}
		}
	});
}


function initSearchGrid(serchKey,cmd){
	if(awsGrid){
		reloadGrid(awsGrid,cmd,serchKey);
	}else{
		createAwsGrid(serchKey,cmd);
	}
	// setTimeout(function(){
		// $("#searchText").blur();
		// $(".pq-cont").get(0).focus();
		// awsGrid.awsGrid( "setSelection", { rowIndx:0});
	// },50);
	$(document).on("mousedown.initGrid", function(e){
    	closeGrid("0");
    });
    $("#liveSearchGrid").on("mousedown.initGrid_", function(e){
    	e.stopPropagation();
    	return false;
    });

}

function reloadGrid(grid,cmd,serchKey){
	DM = grid.awsGrid("option", "dataModel");
	DM.curPage=1;
	DM.getUrl=function(){
		return {
			url : "./w",
			data: "sid="+encodeURI(getSid())+"&cmd="+cmd+"&currentPage=" + DM.curPage + "&limit=" + DM.rPP+"&query="+serchKey
		};
	};
	grid.awsGrid("refreshDataAndView");
}

function initOrgSearchGrid(serchKey,cmd){
	if(orgGrid){
		reloadGrid(orgGrid,cmd,serchKey);
	}else{
		createAwsOrgGridGrid(serchKey,cmd);
	}
	//setTimeout(function(){
	//	$("#searchText").blur();
	//	$(".pq-cont").get(0).focus();
	//	orgGrid.awsGrid( "setSelection", { rowIndx:0});
	//},50);
	$(document).on("mousedown.initGrid", function(e){
    	closeGrid("1");
    });
    $("#liveOrgSearchGrid").on("mousedown.initGrid_", function(e){
    	e.stopPropagation();
    	return false;
    });
}

function closeGrid(type){
	if(type=="0"){
		$("#liveSearchGrid").hide();
		$("#close").hide();
	}else{
		$("#liveOrgSearchGrid").hide();
		$("#orgclose").hide();
	}
}
function showGrid(type){
	if(type=="0"){
		$("#liveSearchGrid").show();
		$("#close").show();
	}else{
		$("#liveOrgSearchGrid").show();
		$("#orgclose").show();
	}
}
//创建业务模型grid
function createAwsGrid(serchKey,cmd){
	var obj = {
		width : 670,
		numberCellWidth:30,
		title : "搜索业务模型",
		topVisible:false,
		flexHeight : true,
		rowClick: function( event, ui ) {
			setTimeout(function(){
			 //搜索业务模型
			  	var rows = awsGrid.awsGrid("getRows");
				if(rows.length>0){
					var params=rows[0].params;
					var obj = params.split(",")[0];
					var id = params.split(",")[1];
					var title = params.split(",")[2];
					var cls = params.split(",")[3];
					var appId=params.split(",")[4];
					closeGrid("0");
					var isOpenNav=false;
					if(mainFrame.$==undefined){
						isOpenNav=true;
					}else if(mainFrame.$("#bm_navigation").length==0){
						isOpenNav=true;
					}else{
						isOpenNav=false;
					}
					if(obj=='bo'){
						  if (isOpenNav) {
								execSubMenu(document.getElementById('a4'),this,encodeURI('./w?sid='+getSid()+'&cmd=CONSOLE_M_BM_PORTAL'));
								setTimeout(function() {
									openMetaDataCard(id,title,cls);
								}, 1000);
							} else {
								 openMetaDataCard(id,title,cls);
							}
						}else if(obj=='form'){
							 if (isOpenNav) {
								execSubMenu(document.getElementById('a4'),this,encodeURI('./w?sid='+getSid()+'&cmd=CONSOLE_M_BM_PORTAL'));
								setTimeout(function() {
									openFormCard(id,title,cls);
								}, 1000);
							} else {
								 openFormCard(id,title,cls);
							}
						}else if(obj=='field'){
							 if (isOpenNav) {
								execSubMenu(document.getElementById('a4'),this,encodeURI('./w?sid='+getSid()+'&cmd=CONSOLE_M_BM_PORTAL'));
								setTimeout(function() {
									openMetaDataCard(id,title,cls);
								}, 1000);
							} else {
								 openMetaDataCard(id,title,cls);
							}
						}else if(obj=='report'){

						    if (isOpenNav) {
								execSubMenu(document.getElementById('a4'),this,encodeURI('./w?sid='+getSid()+'&cmd=CONSOLE_M_BM_PORTAL'));
								setTimeout(function() {
									var reportType=params.split(",")[5];
									openReportCard(id,title,cls,undefined,reportType);
								}, 1000);
							} else {
								 var reportType=params.split(",")[5];
								 openReportCard(id,title,cls,undefined,reportType);
							}
						}else if(obj=='flow'){
							 if (isOpenNav) {
								execSubMenu(document.getElementById('a4'),this,encodeURI('./w?sid='+getSid()+'&cmd=CONSOLE_M_BM_PORTAL'));
								setTimeout(function() {
									openWorkFlowCard(id,title,cls,"",appId);
								}, 1000);
							} else {
								openWorkFlowCard(id,title,cls,"",appId);
							}
						}else if(obj=='bridge'){
							 if (isOpenNav) {
								execSubMenu(document.getElementById('a4'),this,encodeURI('./w?sid='+getSid()+'&cmd=CONSOLE_M_BM_PORTAL'));
								setTimeout(function() {
									openBridgeCard(id,title,cls);
								}, 1000);
							} else {
								 openBridgeCard(id,title,cls);
							}

						}else if(obj=='view'){
							 if (isOpenNav) {
								execSubMenu(document.getElementById('a4'),this,encodeURI('./w?sid='+getSid()+'&cmd=CONSOLE_M_BM_PORTAL'));
								setTimeout(function() {
									openViewCard(id,title,cls);
								}, 1000);
							} else {
								 openViewCard(id,title,cls);
							}
						}
					}
			},100);
		},
		scrollModel : {
			horizontal : false
		}
	};
	obj.colModel = [
	{
		title : "类型",
		width : 100,
		dataType : "string",
		dataIndx : "type",
		sortable:false
	}, {
		title : "名称",
		width : 250,
		dataType : "string",
		dataIndx : "name",
		sortable:false
	}, {
		title : "参数",
		width : 250,
		dataType : "string",
		hidden:true,
		dataIndx : "params",
		sortable:false

	}, {
		title : "UUID",
		width : 282,
		align:"center",
		dataType : "string",
		dataIndx : "uuid",
		sortable:false,
		render:function(ui){
			var rowData = ui.rowData, dataIndx = ui.dataIndx;
			var val = rowData[dataIndx];
			val=val.replace("style='","style='font-family: \"Courier New\";");
		  return val;
		}
	}];
	obj.dataModel = {
		location : "remote",
		sorting : "remote",
		paging : "remote",
		dataType : "JSON",
		method : "POST",
		curPage : 1, //当前页
		rPP : 10, //页数
		sortDir : "up", //排序规则
		getUrl : function() {
			return {
				url : "./w",
				data : "sid="+encodeURI(getSid())+"&cmd="+cmd+"&currentPage=" + this.curPage + "&limit=" + this.rPP+"&query="+serchKey
			};
		},
		getData : function(dataJSON) {
			return {
				curPage : dataJSON.curPage,
				totalRecords : dataJSON.totalRecords,
				data : dataJSON.data
			};
		}
	};
	 awsGrid=$("#liveSearchGrid").awsGrid(obj);

	 if($("#close")==undefined||$("#close").length==0){
		 $(".pq-pager").append("<input type='button' class='ui-button ui-widget ui-state-default ui-corner-all ui-button-icon-only' onclick='closeGrid(\"0\");' id='close' style='cursor:pointer;width:40px;height: 20px;float:right;' value='关 闭' />");
	 }
}



//创建组织模型 grid
function createAwsOrgGridGrid(serchKey,cmd){
	var obj = {
		width : 590,
		numberCellWidth:30,
		title : "搜索组织模型",
		topVisible:false,
		flexHeight : true,
		rowClick: function( event, ui ) {
			setTimeout(function(){
			var rows = orgGrid.awsGrid("getRows");
				if(rows.length>0){
					var params=rows[0].params;
					var obj = params.split(",")[0];
					closeGrid(1);

					var isOpenNav=false;
					if(mainFrame.$==undefined){
						isOpenNav=true;
					}else if(mainFrame.$("#org_left").length==0){
						isOpenNav=true;
					}else{
						isOpenNav=false;
					}
					if(obj=='company'){
						var id = params.split(",")[1];
						var name= params.split(",")[2];

						if (isOpenNav) {
							execSubMenu(document.getElementById('a3'), this, encodeURI('./w?sid=' + getSid() + '&cmd=CONSOLE_M_ORGANIZATION'));
								setTimeout(function() {
									openCompany(id,"",name);
								}, 1000);
						} else {
							 openCompany(id,"",name);
						}

					}else if(obj=='dept'){
						var parentId = params.split(",")[1];
						var departmentId = params.split(",")[2];
						var companyId = params.split(",")[3];
						var deptName = params.split(",")[5];
						if (isOpenNav) {
							execSubMenu(document.getElementById('a3'), this, encodeURI('./w?sid=' + getSid() + '&cmd=CONSOLE_M_ORGANIZATION'));
								setTimeout(function() {
									openDepartment(parentId,departmentId,companyId,"",deptName);
								}, 1000);
						} else {
							 openDepartment(parentId,departmentId,companyId,"",deptName);
						}
					}else if(obj=='user'){
						var companyId = params.split(",")[1];
						var departmentId = params.split(",")[2];
						var userId = params.split(",")[3];
						var userName = params.split(",")[4];
						if (isOpenNav) {
							execSubMenu(document.getElementById('a3'), this, encodeURI('./w?sid=' + getSid() + '&cmd=CONSOLE_M_ORGANIZATION'));
								setTimeout(function() {
									openUser(companyId,departmentId,userId,"",userName);
								}, 1000);
						} else {
							 openUser(companyId,departmentId,userId,"",userName);
						}
					}else if(obj=='role'){
						var roleId = params.split(",")[1];
						var name = params.split(",")[2];
						//mainFrame.iframeId==undefined?openRole(roleId,"mainFrame"):openRole(roleId);

						if (isOpenNav) {
							execSubMenu(document.getElementById('a3'), this, encodeURI('./w?sid=' + getSid() + '&cmd=CONSOLE_M_ORGANIZATION'));
								setTimeout(function() {
									openRole(roleId,"",name);
								}, 1000);
						} else {
							 openRole(roleId,"",name);
						}

					}
				}
			},100);
		},
		scrollModel : {
			horizontal : false
		}
	};
	obj.colModel = [
	{
		title : "组织模型",
		width : 100,
		dataType : "string",
		dataIndx : "result",
		sortable:false
	}, {
		title : "描述",
		width : 457,
		dataType : "string",
		dataIndx : "desc",
		sortable:false
	}, {
		title : "参数",
		width : 0,
		dataType : "string",
		hidden:true,
		dataIndx : "params",
		sortable:false
	}];
	obj.dataModel = {
		location : "remote",
		sorting : "remote",
		paging : "remote",
		dataType : "JSON",
		method : "POST",
		curPage : 1, //当前页
		rPP : 10, //页数
		sortDir : "up", //排序规则
		getUrl : function() {
			return {
				url : "./w",
				data : "sid="+encodeURI(getSid())+"&cmd="+cmd+"&currentPage=" + this.curPage + "&limit=" + this.rPP+"&query="+serchKey
			};
		},
		getData : function(dataJSON) {
		  //alert(dataJSON.data);
			return {
				curPage : dataJSON.curPage,
				totalRecords : dataJSON.totalRecords,
				data : dataJSON.data
			};
		}
	};
	 orgGrid=$("#liveOrgSearchGrid").awsGrid(obj);


	 if($("#orgclose")==undefined||$("#orgclose").length==0){
		 $(".pq-pager").append("<input type='button' id='orgclose' class='ui-button ui-widget ui-state-default ui-corner-all ui-button-icon-only' onclick='closeGrid(\"1\");' style='cursor:pointer;width:40px;height: 21px;float:right;' value='关 闭' />");
	 }
}

function getSid() {
	return document.getElementsByName('sid')[0].value;
}

function getSearchMethod(searchType){
	return invokeSearchMethod(searchType);
}
//搜索企业模型
function initEnterpriseSearchCombobox(inputId) {
	searchOrgGridKeyPress("CONSOLE_M_ORG_OBJECT_SEARCH");
}

//搜索业务模型
function initOperationSearchCombobox(searchId) {
	searchAwsGridKeyPress("CONSOLE_M_BM_SEARCH_MODEL");
}

//默认搜索业务模型
function initSearchCombobox(field) {
	if (searchDef == "0") {
		initEnterpriseSearchCombobox();
	} else {
		initOperationSearchCombobox();
	}
}

function register(input) {
	if ( typeof (registerFun) == 'function') {
		registerFun(input);
	}
}

/*
 * param:searchType 搜索类型:企业模型搜索、业务模型搜索
 */
function invokeSearchMethod(searchType) {
	if (searchType == 0) {
	        createInput();
			var input = document.getElementById('searchText');
			//$(input).attr("placeholder",defaultText);
			$(input).val(defaultText);
			input.onblur = function() {
				//$(input).removeAttr("placeholder");
				//$(input).attr("placeholder",defaultText);
				$(input).val(defaultText);
			};
			input.onfocus = function() {
				//$(input).attr("placeholder","");
				$(input).val("");
			};
			initEnterpriseSearchCombobox();

	} else {
	         createInput();
			var input = document.getElementById('searchText');
			//input.value = defaultText;
			//$(input).attr("placeholder",defaultText);
			$(input).val(defaultText);
			input.onblur = function() {
				//input.value = defaultText;
				//$(input).attr("placeholder",defaultText);
				$(input).val(defaultText);
			};
			input.onfocus = function() {
				//input.value = '';
				//$(input).attr("placeholder","");
				$(input).val("");
			};
			initOperationSearchCombobox();
	}

}



function openCompany(companyId, target,tabTitle) {
	var frmMain=document.getElementById("frmMain");
	if (target == 'mainFrame') {
		frmMain.target = target;
		document.getElementById('workspace_aws').style.display = '';
		document.getElementById('welcome_aws').style.display = 'none';
	} else {
		var url="./w?sid="+encodeURI(frmMain.sid.value)+"&cmd=CONSOLE_M_ORG_COMPANY_OPEN&companyId="+companyId;
		var frameName = "AWS_ORG_Tab_Form_" + companyId;
		var tabId = frameName;
		mainFrame.createOrgTab(tabTitle,companyId,url,frameName);
	}
	return false;
}

function openDepartment(parentId, departmentId, companyId, target,tabTitle) {
	var frmMain=document.getElementById("frmMain");
	var url="./w?sid="+encodeURI(frmMain.sid.value)+"&cmd=CONSOLE_M_ORG_DEPT_OPEN&parentId="+parentId+"&departmentId="+departmentId+"&companyId="+companyId;
	if (target == 'mainFrame') {
		frmMain.target = target;
		document.getElementById('workspace_aws').style.display = '';
		document.getElementById('welcome_aws').style.display = 'none';
	} else {
		var frameName = "AWS_ORG_Tab_Form_" + departmentId;
		var tabId = frameName;
		mainFrame.createOrgTab(tabTitle,departmentId,url,frameName);
	}
	return false;
}

function openUser(companyId, departmentId, userId, target,tabTitle) {
	var frmMain=document.getElementById("frmMain");
	var url="./w?sid="+encodeURI(frmMain.sid.value)+"&cmd=CONSOLE_M_ORG_USER_OPEN&select_company="+companyId+"&select_dept="+departmentId+"&user_id="+userId;
	if (target == 'mainFrame') {
		frmMain.target = target;
		document.getElementById('workspace_aws').style.display = '';
		document.getElementById('welcome_aws').style.display = 'none';
	} else {
		var frameName = "AWS_ORG_Tab_Form_" + userId;
		var tabId = frameName;
		mainFrame.createOrgTab(tabTitle,userId,url,frameName);
	}
	return false;
}

function openRole(roleId, target,tabTitle) {
	var frmMain=document.getElementById("frmMain");
	var url="./w?sid="+encodeURI(frmMain.sid.value)+"&cmd=CONSOLE_M_ORG_ROLE_OPEN&role_id="+roleId;
	if (target == 'mainFrame') {
		frmMain.target = target;
		document.getElementById('workspace_aws').style.display = '';
		document.getElementById('welcome_aws').style.display = 'none';
	} else {

		var frameName = "AWS_ORG_Tab_Form_" + roleId;
		var tabId = frameName;
		mainFrame.createOrgTab(tabTitle,roleId,url,frameName);
	}
	return false;
}
function openTeam(teamId, target,tabTitle) {
	var frmMain=document.getElementById("frmMain");
	var url="./w?sid="+encodeURI(frmMain.sid.value)+"&cmd=CONSOLE_M_ORG_TEAM_MEMBER_LIST&team_id="+teamId;
	if (target == 'mainFrame') {
		frmMain.target = target;
		document.getElementById('workspace_aws').style.display = '';
		document.getElementById('welcome_aws').style.display = 'none';
	} else {
		var frameName = "AWS_ORG_Tab_Form_" + teamId;
		var tabId = frameName;
		mainFrame.createOrgTab(tabTitle,teamId,url,frameName);
	}
	return false;
}

/**********************************************************************************************/
//open metadata card
function openMetaDataCard(metaDataId, tabTitle, iconClassName, target) {
	var frmMain=document.getElementById("frmMain");
	frmMain.cmd.value = "CONSOLE_M_BO_DESIGN_OPEN";
	frmMain.boDefId.value = metaDataId;
	if (target == 'mainFrame') {
		frmMain.target = target;
		document.getElementById('workspace_aws').style.display = '';
		document.getElementById('welcome_aws').style.display = 'none';
	} else {
		var frameName = "AWS_BM_Tab_BO_" + metaDataId;
		var tabId = frameName;
		var htmlSrc = "../commons/wait.htm";
		mainFrame.createViewTab(tabId, tabTitle, iconClassName, htmlSrc, frameName);
		frmMain.target = frameName;
	}

	setTimeout(function(){
		frmMain.submit();
	},20);
	return false;
}

//open form card
function openFormCard(formId, tabTitle, iconClassName, target) {
	var frmMain=document.getElementById("frmMain");
	frmMain.cmd.value = "CONSOLE_M_FORM_DESIGN_OPEN";
	frmMain.formDefId.value = formId;
	if (target == 'mainFrame') {
		frmMain.target = target;
		document.getElementById('workspace_aws').style.display = '';
		document.getElementById('welcome_aws').style.display = 'none';
	} else {
		var frameName = "AWS_BM_Tab_Form_" + formId;
		var tabId = frameName;
		var htmlSrc = "../commons/wait.htm";
		mainFrame.createViewTab(tabId, tabTitle, iconClassName, htmlSrc, frameName);
		frmMain.target = frameName;
	}
	setTimeout(function(){
		frmMain.submit();
	},20);
	return false;
}

//是否支持cavas
function supports_canvas() {
  return !!document.createElement('canvas').getContext;
}

//open workflow card
function openWorkFlowCard(workFlowId, tabTitle, iconClassName, target,appId) {
  var frmMain=document.getElementById("frmMain");
	frmMain.cmd.value = "CONSOLE_M_PROCESS_DESIGNER_PORTAL";
	frmMain.processDefId.value = workFlowId;
	frmMain.appId.value=appId;
	if (target == 'mainFrame') {
		frmMain.target = target;
		document.getElementById('workspace_aws').style.display = '';
		document.getElementById('welcome_aws').style.display = 'none';
	} else {
		var frameName = "AWS_BM_Tab_WF" + workFlowId;
		var tabId = frameName;
		var htmlSrc = "../commons/wait.htm";
		frmMain.isSupport.value=supports_canvas();
		mainFrame.createViewTab(tabId, tabTitle, iconClassName, htmlSrc, frameName);
		frmMain.target = frameName;
	}
	setTimeout(function(){
		frmMain.submit();
	},20);
	return false;
}

//open viewcard card
function openViewCard(groupName, tabTitle, iconClassName, target) {
	var frmMain=document.getElementById("frmMain");
	frmMain.cmd.value = "CONSOLE_M_DW_DESIGN_PAGE";
	frmMain.processGroupName.value = groupName;
	frmMain.title.value = tabTitle;
	if (target == 'mainFrame') {
		frmMain.target = target;
		document.getElementById('workspace_aws').style.display = '';
		document.getElementById('welcome_aws').style.display = 'none';
	} else {
		var frameName = "AWS_BM_Tab_View_" + groupName;
		var tabId = frameName;
		var htmlSrc = "../commons/wait.htm";
		mainFrame.createViewTab(tabId, tabTitle, "", htmlSrc, frameName);
		frmMain.target = frameName;
	}
	setTimeout(function(){
		frmMain.submit();
	},20);
	return false;
}

//open Report card
function openReportCard(reportDefId, tabTitle, iconClassName, target,reportType) {
	var frmMain=document.getElementById("frmMain");
	frmMain.cmd.value = "CONSOLE_M_REPORT_DESIGN_OPEN";
	frmMain.reportDefId.value = reportDefId;
	frmMain.pageType.value = reportType;

	if (target == 'mainFrame') {
		frmMain.target = target;
		document.getElementById('workspace_aws').style.display = '';
		document.getElementById('welcome_aws').style.display = 'none';
	} else {
		var frameName = "AWS_BM_Tab_RP_" + reportDefId;
		var tabId = frameName;
		var htmlSrc = "../commons/wait.htm";
		mainFrame.createViewTab(tabId, tabTitle, iconClassName, htmlSrc, frameName);
		frmMain.target = frameName;
	}
	setTimeout(function(){
		frmMain.submit();
	},20);
	return false;
}

//open Report connect bridge       ????????socket错误。
function openBridgeCard(bridgeId, tabTitle, iconClassName, target) {
	var frmMain=document.getElementById("frmMain");
	frmMain.cmd.value = "CONSOLE_I_CC_LOGINBRIDGE_OPEN";
	frmMain.bridgeId.value = bridgeId;
	if (target == 'mainFrame') {
		frmMain.target = target;
		document.getElementById('workspace_aws').style.display = '';
		document.getElementById('welcome_aws').style.display = 'none';
	} else {
		var frameName = "AWS_BM_Tab_EIA_" + bridgeId;
		var tabId = frameName;
		var htmlSrc = "../commons/wait.htm";
		mainFrame.createViewTab(tabId, tabTitle, iconClassName, htmlSrc, frameName);
		frmMain.target = frameName;
	}
	setTimeout(function(){
		frmMain.submit();
	},20);
	return false;
}
function createInput(){
		$("#searchText").remove();
		var table = document.getElementById('ModelSearch');
		var tr = table.getElementsByTagName('tr')[0];
		var td = tr.getElementsByTagName('td')[0];
		var input2 = document.createElement('input');
		input2.setAttribute('type','text');
		input2.setAttribute('name','searchText');
		input2.setAttribute('id','searchText');
		input2.style.lineHeight="19px";
		input2.style.height="19px";
		input2.style.width="99%";
		input2.style.background="#4B4B4B";
		input2.style.border="1px solid #333333";
		input2.style.color="#999999";
		input2.style.verticalAlign="middle";
		td.appendChild(input2);
	}
