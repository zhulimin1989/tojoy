var categoryNameJson;
var isDistWithAppSB;
$(document).ready(function(){
	//initRegister();
	
});

function initRegister(){
	//布局
	$("#xpages_layout").layout({
		left: {
			target: "#xpages_layout_left",
			title: ""
		},
		separater: {target: "#xpages_layout_separater", width: 2},
		right: {target: "#xpages_layout_right"}
	});
	
	//隐藏
	$(".awsui-layout-left-op").hide();
	$("#xpages_layout_separater").css("width", "-1px");
	
	$("#template-tab-title").click(function(){
		$(this).siblings().removeClass('current');
		$(this).addClass('current');
		$("#template-tab-content").show();
		$("#resource-tab-content").hide();
		//左侧导航处
		$('.template-nav-panel').show();
		$('.resource-nav-panel').hide();
		//搜索框
		$("#tempate-search-panel").show();
		$("#resource-search-panel").hide();
	});
	
    $("#resource-tab-title").click(function(){
		 $(this).siblings().removeClass('current');
		 $(this).addClass('current');
		 $("#template-tab-content").hide();
		 $("#resource-tab-content").show();
		 //左侧导航处
		 $('.template-nav-panel').hide();
		 $('.resource-nav-panel').show();
		 //搜索框
		$("#tempate-search-panel").hide();
		$("#resource-search-panel").show();
	});
	
	
	$(".create-template-btn").off("click").on("click",function(){
		var vtype=$(".switch-xpages-tr-panel-item.current").attr("vtype");
		if(vtype=="0"){
			showAddTemplateDlg();
		}else{
			showAddResDlg();
		}
	});
	
	$(".return-list").off("click").on("click",function(){
		getTemplateCategoryData("3");
	});
	
	$(".skins-show").find(".bg").off("click").on("click",function(){
		 $(this).siblings().removeClass("active");
		 $(this).addClass("active");
		  /*
		  var color=$(this).css("background-color");
		  $(this).css("border-color",color);
		  $(this).css("background-color","#ffffff");
		  */
	});
	
	/**
	 *加载模板分类 
	 */
	//getTemplateCategoryData("2");
	renderLeftNavEvent();
	$("#categoryCenter").find(".tabitem").first().addClass("active");
	var categoryName=$("#categoryCenter").find(".tabitem").first().attr("name");
	getTemplateData(categoryName);
	$(".return-list").hide();
	
	var h=$(window).height() - $(".resource-bottom-wrap").offset().top;
	$(".resource-bottom-wrap").height(h);
	var w=$(window).width() - 180 -350;
	$(".resource-manage-panel").width(w);
	
	//模板随应用分发
	isDistWithAppSB = $("#isDistWithApp").switchButton(
		{
			swwidth: 60,
			ontext: 是,
			offtext: 否,
			change: function () {
				if ($("#isDistWithApp").prop("checked")) {
					$("#relationAppRequired").show();
				} else {
					$("#relationAppRequired").hide();
				}
			}
		}
	);
	$("#relationApp").select2({data: apps});
}

function changeBgFlag(){
	    var bgFlag = $('#templateBgFlag option:selected').val();
	    if (bgFlag == "1") {
	    	  // 背景色
			  $(".backgroundcolor").show();
			  $(".backgroundimage").hide();
		} else if (bgFlag == "2") {
			//背景图
			  $(".backgroundcolor").hide();
			  $(".backgroundimage").show();
		}else{
			 $(".backgroundcolor").hide();
			 $(".backgroundimage").hide();
		}
}

function registerTemplateCommonEvent(){
	$("#templateBgFlag").change(function(){
		changeBgFlag();
	 });
	 
	 
	$(".templateSetAdminBtn").off("click").on("click",function(){
		var templateId=$("#templateId").val();
	   openTemplateSelectUserScope(templateId);
	});
}

function registerTemplateFormEvent(templateId){
	//公共的事件
	registerTemplateCommonEvent();
	
	renderSelect2Event($("#paddingTop"),{id:"0",text:"上"});
	renderSelect2Event($("#paddingBottom"),{id:"0",text:"下"});
	renderSelect2Event($("#paddingLeft"),{id:"0",text:"左"});
	renderSelect2Event($("#paddingRight"),{id:"0",text:"右"});
	
	renderSelect2Event($("#marginTop"),{id:"0",text:"上"});
	renderSelect2Event($("#marginBottom"),{id:"0",text:"下"});
	renderSelect2Event($("#marginLeft"),{id:"0",text:"左"});
	renderSelect2Event($("#marginRight"),{id:"0",text:"右"});
	
	getTemplateCategoryData("1");
	
	var appId="com.actionsoft.apps.addons.xpages";
	var repositoryName="!myfile";
	var groupValue=templateId;
	var fileValue=templateId;
	 $(".templateimpbtn").upfile({
			        sid: sid,
			        appId: appId,
			        repositoryName : repositoryName,     
			        groupValue: groupValue,             
			        fileValue: fileValue, 
			        filesToFilter : [["JSON (*.json)","*.json"]],
			        numLimit : 1,
			        sizeLimit: 5 * 1024 * 1024,   
			        done: function(e, data) {
			        	if(data.result.data.result=="error"){
			        		$.simpleAlert(data.result.data.msg, data.result.data.result);
			        	}else{
							$.each(data.result, function(index, dom) {
								if (index == "data") {
									$("#importFlag").val("1");//导入的文件
									var templateInfo=dom["data"]["attrs"]["templateInfo"];
									var contentWindow=templateInfo["contentWindow"];
									var categoryName=templateInfo["categoryName"];
									$("#contentWindowForImport").val(contentWindow);
									renderUpdateTemplateInfoForImport(templateInfo,categoryName);
									renderUpdateTemplateInfo(templateInfo);
								}
							});
			        	}
			        }
	 });
}



//模板管理权限
function openTemplateSelectUserScope(templateId) {
	openACDlg(templateId, 'xpages.tplmanagetype');
}


//打开AC授权窗口
function openACDlg(resourceId,resourceType){
		var dlg = FrmDialog.open({
			title: 选择用户, width: 700, height: 380, url: "./w", id: "moduleacid",
		data : {
			sid : sid,
			cmd : "CLIENT_COMMON_AC_ACTION_OPEN",
			resourceId : resourceId,
			resourceType : resourceType
		},
		buttons : [{
			text: 添加,
			cls : "blue",
			handler : function() {
				dlg.win().saveAC();
				getTemplateScopeAcData(resourceId);
				
			}
		}, {
			text: 关闭,
			handler : function() {
				dlg.close();
				getTemplateScopeAcData(resourceId);
			}
		}]

	});
}


function getTemplateScopeAcData(templateId,showFlag){
    var params={
    	id:templateId
    };
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.xpages_get_template_aclist';
	awsui.ajax.post(url, params, function(responseObject) {
		if(responseObject['result'] == 'ok'){
			var userModelList = responseObject["data"]['userModelList'];
			renderTemplateScopeAcData(userModelList,showFlag);
	}else{
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}


function renderTemplateScopeAcData(userModelList,showFlag){
	var obj=$("#ac-panel");
	if(showFlag!=undefined && showFlag=="1"){
		$("#ac-panel-show").empty();
	   obj = $("#ac-panel-show");
	}else{
		$("#ac-panel").empty();
	   obj = $("#ac-panel");
	}
	obj.empty();
    var tablestr="";
    if(userModelList.length!=0){
	    obj.append("<ul class='acdata-list-header'></ul><div class='acdata-list'></div>");
		var headerstr = "<li class='w10'>" + 序号 + "</li><li  class='w20'>" + 类型 + "</li><li class='w70'>" + 名称 + "</li>";
		$(".acdata-list-header").append(headerstr);
		for(var i = 0;i< userModelList.length;i++){
			var messageinfo = userModelList[i];
			
			tablestr += '<ul  class="acdata-list-row">';
			tablestr += '<li  class="w10">'+(i+1)+'</li>';
			tablestr += '<li  class="w20 middlealign">'+messageinfo["type"]+'</li>';
			tablestr += '<li  class="w70 leftalign" title="'+messageinfo["name"]+'">'+messageinfo["name"]+'</li>';
			tablestr += '</ul>';		
		}
		if(showFlag!=undefined && showFlag=="1"){
		    obj.append(tablestr);
		}else{
			obj.append(tablestr);
		}
	
	  
	}
}



function renderSelect2Event(obj,placeholder,newData){
	var data= [
			{id:"0px",text:"0px"},
			{id:"5px",text:"5px"},
			{id:"10px",text:"10px"},
			{id:"15px",text:"15px"},
			{id:"20px",text:"20px"}
	];
	
	if(newData!=null  && newData!=undefined){
		var addFlag=true;
		for (var i=0; i < data.length; i++) {
		    if(data[i].text==newData){
		    	addFlag=false;
		    	break;
		    }
		};	
		if(addFlag){
			var eachj = {id: newData, text: newData};
			data.push(eachj);
		}
	}
	var opt2 = {
			width : 84,
			multiple : false,
			tags:true,
			data:data
	}
	/*
	var opt2 = {
		width : 84,
		multiple : false,
		placeholder:placeholder,
		tags:true,
		data:[],
		query: function (query) {
			var dataExt = {results:data};
			dataExt.results.push({id: query.term, text: query.term});
			query.callback(dataExt);
		}
	};
	*/
	$(obj).select2(opt2);
}

function getTemplateData(categoryName){
	var params = {
		categoryName: categoryName
	};
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.xpages_get_template_by_category';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			var templateList = responseObject["data"]["templateList"];
			renderTemplateListElement(templateList);
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}


function renderTemplateListElement(templateList){
	$("#tempate-manage-panel").empty();
	var tableStr = "";
	$("#tempate-manage-panel").append("<ul class='templatemsg-list-header'></ul><div class='templatemsg-list'></div>");
	var headerstr = "<li class='w20'>" + 名称 + "</li><li  class='w20'>" + 创建日期 + "</li><li  class='w20'>" + 修改日期 + "</li><li  class='w20'>" + 备注 + "</li><li  class='w20'>" + 操作 + "</li>";
	$(".templatemsg-list-header").append(headerstr);
	var tablestr = "";
	if (templateList.length != 0) {
		for (var i = 0; i < templateList.length; i++) {
			var messageinfo = templateList[i];
			var nameI18N = messageinfo["nameI18N"];
			tablestr += '<ul  class="templatemsg-list-row" rowid="' + messageinfo["id"] + '">';
			tablestr += '<li  class="w20 leftalign"  awsui-qtip=" ' + messageinfo["name"] + '"><div style="padding-left:10px;cursor:pointer;" class="designtmpbtn" rowid="' + messageinfo["id"] + '">' + nameI18N + '</div></li>';
			tablestr += '<li  class="w20 middlealign">' + messageinfo["createTime"] + '</li>';
			tablestr += '<li  class="w20 middlealign">' + messageinfo["updateTime"] + '</li>';
			tablestr += '<li  class="w20 leftalign">' + messageinfo["desc"] + '</li>';
			tablestr += '<li  class="w20 middlealign">';
			//tablestr += '<a class="edittmpbtn config-add-btn" rowid="' + messageinfo["id"] + '">'+编辑+'</a> &nbsp;&nbsp;';
			tablestr += '<a class="designtmpbtn config-add-btn" rowid="' + messageinfo["id"] + '">' + 设计 + '</a> &nbsp;&nbsp;';
			//tablestr += '<a class="viewtmpbtn config-add-btn" rowid="' + messageinfo["id"] + '">'+查看+'</a> &nbsp;&nbsp;';
			tablestr += '<a class="deletetmpbtn config-add-btn" rowid="' + messageinfo["id"] + '"  categoryname="' + messageinfo["categoryName"] + '" >' + 删除 + '</a></li>';
			tablestr += '</li>';
			tablestr += '</ul>';
		}
	} else {
		//tablestr += '<div class="apps-no-record"><span>暂无模板</span></div>';
		tablestr+='<div class="cwshow-content-iframe-panel" style="text-align:center;">';
		tablestr+='<img class="apps-no-record-img" src="../apps/com.actionsoft.apps.addons.xpages/img/xpages-no-config.png" width="100" height="100">';
		tablestr += '<div class="apps-no-record-txt">' + 暂无模板 + '</div>';
		tablestr+='</div>';
	}
	$(".templatemsg-list").append(tablestr);
	
    //设置高度
	try {
		var heightF = $(window).height() - $(".templatemsg-list").offset().top;
		$(".templatemsg-list").css("height",heightF+"px");
	} catch (e) {
	}
	//模板 搜索
	$("#templateSearchValue").buttonedit({
		onLiveSearch : function(e) {
			var searchValue=$("#templateSearchValue").val();
			if(searchValue!=""){
               searchTemplate(searchValue);
			}else{
				$.simpleAlert(请输入搜索条件);
			}
		}
	});
	
	  //给一下元素注册监听回车搜索
	 $("#templateSearchValue").keypress(function(event){
		 if(event.keyCode==13){
			var searchValue=$("#templateSearchValue").val();
			if(searchValue!=""){
               searchTemplate(searchValue);
			}else{
				$.simpleAlert(请输入搜索条件);
			}
		 }
	 });
	 
	$("#templateSearchValue").css("width","270px");
	$(".awsui-buttonedit-wrap").css("width","270px");
	
	$(".edittmpbtn").off("click").on("click",function(){
		var rowid=$(this).attr("rowid");
		showEditTemplateDlg(rowid);
	});
	
	$(".designtmpbtn").off("click").on("click",function(){
		var rowid=$(this).attr("rowid");
		showDesignTemplateDlg(rowid);
	});
	
	$(".viewtmpbtn").off("click").on("click",function(){
		var rowid=$(this).attr("rowid");
		showViewTemplateDlg(rowid);
	});
	
	$(".deletetmpbtn").off("click").on("click",function(){
		var rowid=$(this).attr("rowid");
		var categoryName=$(this).attr("categoryname");;
		var options = {
			title: 提示, content: 您确定要删除该模板吗 + "？<br/>" + 该操作无法撤销,
			onConfirm: function () {
				deleteTemplate(rowid,categoryName);
			}
		};
		$.confirm(options);
		
	});
	
}


function showAddTemplateDlg() {
	var templateId=getUUID();
	$("#importFlag").val("0");
	$("#templateId").val(templateId);
	$(".skins-show").find(".bg").removeClass("active");//先移除所有选中的
	$(".skins-show").find(".bg").first().addClass("active");
	$("#ac-panel").empty();
	 // 背景色 默认处理
	$("#templateBgValue1").css("background","#f5f5f5");
	$(".backgroundcolor").show();
	$(".backgroundimage").hide();
	
	$("#templateForm")[0].reset();
	var templateWidth = 500;
	var templateFirstTdWidth = 70;
	if (language == "en") {
		templateFirstTdWidth = 160;
		templateWidth = 600;
	}
	$(".template-first-td").attr("width", templateFirstTdWidth);
	$("#template-manage-dlg").dialog({
		title: 新建模板, model: true, draggable: true, width: templateWidth, height: 400,
		buttons: [{
			text: 导入,
					cls:"red btnleftalign templateimpbtn",
					handler:function(){
					  
				   }
		},{
			text: 保存, cls: "blue", handler: function () {
				 var importFlag=$("#importFlag").val();
			     if(importFlag=="1"){
			    	 templateId=$("#templateId").val();
			     }
				saveTemplateInfo(templateId,"1");
			}
		}, {
			text: 关闭, handler: function () {
				   $("#template-manage-dlg").dialog("close");
			   }
		}
		]
	});
	$(".awsui-dialog .dlg-content").css("margin", "0px");
	$(".awsui-dialog .dlg-content").css("border", "none");
	$(".awsui-dialog .dlg-title").css("margin-bottom", "5px");
	
	registerTemplateFormEvent(templateId);
	
	$("#paddingLeft").val("15px").trigger("change");
	$("#paddingRight").val("15px").trigger("change");
	$("#paddingTop").val("15px").trigger("change");
	$("#paddingBottom").val("15px").trigger("change");
	$("#marginTop").val("5px").trigger("change");;
	$("#marginBottom").val("5px").trigger("change");
	$("#marginLeft").val("5px").trigger("change");;
	$("#marginRight").val("5px").trigger("change");
	
}
/**
 * type  1新建 导入
 * type  2 另存为
 */
function saveTemplateInfo(templateId,type){
	if(type=="2"){
		templateId=$("#templateId").val();
	}
   var name=$("#templateName").val();
   if(!name){
	   $.simpleAlert('[' + 页面名称 + ']' + 不允许为空, "info", 2000);
		return false;
   }
   var categoryName=$("#categoryName").val();
   if(!categoryName){
	   $.simpleAlert('[' + 页面分类 + ']' + 不允许为空, "info", 2000);
		return false;
   }
	if ($("#isDistWithApp").prop("checked") && $("#relationApp").val() == '') {
		$("#relationAppRequired").focus();
		$.simpleAlert(关联应用不允许为空, "info");
		return false;
	}
   var desc=$("#templateDesc").val();
   var colorStyle=$(".skins-show").find(".active").attr("cid");
   var backgroundFlag=$('#templateBgFlag option:selected').val();
   var background="";
   var bgFlag = $('#templateBgFlag option:selected').val();
    if (bgFlag == "1") {
    	  // 背景色
		  background=$("#templateBgValue1").val();
	} else if (bgFlag == "2") {
		  //背景图
		  background=$("#templateBgValue2").val();
	}else{
		  background="";
	}
   var loadingIcon=$("#loadingIcon").val();
   var paddingTop=$("#paddingTop").val();
   var paddingBottom=$("#paddingBottom").val();
   var paddingLeft=$("#paddingLeft").val();
   var paddingRight=$("#paddingRight").val();
   var marginTop=$("#marginTop").val();
   var marginBottom=$("#marginBottom").val();
   var marginLeft=$("#marginLeft").val();
   var marginRight=$("#marginRight").val();
   var templateJs=$("#templateJs").val();
   var sort="1";
   var contentWindow="";
   var importFlag=$("#importFlag").val();
   if(importFlag=="1"){
   	contentWindow=$("#contentWindowForImport").val();
   }
   
   var borderRadius=$("#borderRadius").val();
   var transparent=$("#transparent").val();
   var boxShadow=$("#boxShadow").val();
	
	var isDistWithApp = $("#isDistWithApp").is(":checked");
	var relationApp = $("#relationApp").val();
   var params = {
		id: templateId,
		name: name,
		categoryName: categoryName,
		desc: desc,
		colorStyle: colorStyle,
		backgroundFlag: backgroundFlag,
		background: background,
		loadingIcon: loadingIcon,
		paddingTop: paddingTop,
		paddingBottom: paddingBottom,
		paddingLeft: paddingLeft,
		paddingRight: paddingRight,
		marginTop: marginTop,
		marginBottom: marginBottom,
		marginLeft: marginLeft,
		marginRight: marginRight,
		templateJs: templateJs,
		borderRadius: borderRadius,
		transparent:transparent,
		boxShadow: boxShadow,
		sort: sort,
		contentWindow:contentWindow,
	    isDistWithApp:isDistWithApp,
	    relationApp:relationApp
	};
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.xpages_create_and_import_template';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			var templateList = responseObject["data"]["templateList"];
			renderTemplateListElement(templateList);
			$("#template-manage-dlg").dialog("close");
			
			//重新渲染左侧分类 防止新建或修改模板的时候 有新分类出现
			getTemplateCategoryData("2",categoryName);
			if(type=="2"){
				$.simpleAlert(保存成功 + "，" + 请返回模板列表页查看, "ok");
			}else{
				$.simpleAlert(保存成功, "ok");
			}
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
	
	
}
/**
 * type 1 修改时读取详情
 * type 2 查看时读取详情
 * type 3 另存为
 * @param {Object} type
 */
function getTemplateInfo(type,id){
	var params = {
		id: id
	};
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.xpages_get_template_info';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			var templateInfo = responseObject["data"]["templateInfo"];
			if(type=="1"){
				//修改时
				renderUpdateTemplateInfoForImport(templateInfo);
			    renderUpdateTemplateInfo(templateInfo);
			}else if(type=="2"){
				//详情
				renderViewTemplateInfo(templateInfo);
			}else if(type=="3"){
				$("#importFlag").val("1");
				var contentWindow=templateInfo["contentWindow"];
				$("#contentWindowForImport").val(contentWindow);
				renderUpdateTemplateInfoForImport(templateInfo);
				renderUpdateTemplateInfo(templateInfo);
				//另存为的话  需要使用一个新的id
				var newId=getUUID();
				$("#templateId").val(newId);
			}
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}


function renderUpdateTemplateInfoForImport(templateInfo){
	var paddingLeft=templateInfo["paddingLeft"];
	var paddingRight=templateInfo["paddingRight"];
	var paddingTop=templateInfo["paddingTop"];
	var paddingBottom=templateInfo["paddingBottom"];
	var marginTop=templateInfo["marginTop"];
	var marginBottom=templateInfo["marginBottom"];
	var marginLeft=templateInfo["marginLeft"];
	var marginRight=templateInfo["marginRight"];
	var categoryName=templateInfo["categoryName"];
	
	renderSelect2Event($("#paddingTop"),{id:paddingTop,text:paddingTop},paddingTop);
	renderSelect2Event($("#paddingBottom"),{id:paddingBottom,text:paddingBottom},paddingBottom);
	renderSelect2Event($("#paddingLeft"),{id:paddingLeft,text:paddingLeft},paddingLeft);
	renderSelect2Event($("#paddingRight"),{id:paddingRight,text:paddingRight},paddingRight);
	
	renderSelect2Event($("#marginTop"),{id:marginTop,text:marginTop},marginTop);
	renderSelect2Event($("#marginBottom"),{id:marginBottom,text:marginBottom},marginBottom);
	renderSelect2Event($("#marginLeft"),{id:marginLeft,text:marginLeft},marginLeft);
	renderSelect2Event($("#marginRight"),{id:marginLeft,text:marginLeft},marginRight);
	getTemplateCategoryData("1",categoryName);
	
	
}
function renderUpdateTemplateInfo(templateInfo){
	var id=templateInfo["id"];
	var templateName=templateInfo["name"];
	var categoryName=templateInfo["categoryName"];
	var paddingLeft=templateInfo["paddingLeft"];
	var paddingRight=templateInfo["paddingRight"];
	var paddingTop=templateInfo["paddingTop"];
	var paddingBottom=templateInfo["paddingBottom"];
	var marginTop=templateInfo["marginTop"];
	var marginBottom=templateInfo["marginBottom"];
	var marginLeft=templateInfo["marginLeft"];
	var marginRight=templateInfo["marginRight"];
	var colorStyle=templateInfo["colorStyle"];
	var backgroundFlag=templateInfo["backgroundFlag"];
	var background=templateInfo["background"];
	var loadingIcon=templateInfo["loadingIcon"];
	var desc=templateInfo["desc"];
	var createTime=templateInfo["createTime"];
	var createUser=templateInfo["createUser"];
	var updateTime=templateInfo["updateTime"];
	var updateUser=templateInfo["updateUser"];
	var templateJs=templateInfo["templateJs"];
	var boxShadow=templateInfo["boxShadow"];
	var borderRadius=templateInfo["borderRadius"];
	var transparent=templateInfo["transparent"];
	var sort=templateInfo["sort"];
	
	$("#templateId").val(id);
	$("#templateName").val(templateName);
	//$("#categoryName").val(categoryName).trigger("change");
	$("#paddingLeft").val(paddingLeft).trigger("change");
	$("#paddingRight").val(paddingRight).trigger("change");
	$("#paddingTop").val(paddingTop).trigger("change");
	$("#paddingBottom").val(paddingBottom).trigger("change");
	$("#marginTop").val(marginTop).trigger("change");;
	$("#marginBottom").val(marginBottom).trigger("change");
	$("#marginLeft").val(marginLeft).trigger("change");;
	$("#marginRight").val(marginRight).trigger("change");
	$("#colorStyle").val(colorStyle);
	if(colorStyle!=""){
	   $(".skins-show").find("span[cid='"+colorStyle+"']").addClass("active");
	}else{
		$(".skins-show").find("span[cid='blackc']").addClass("active");
	}
	//var colorStyle=$(".skins-show").find(".active").attr("cid");
	$("#templateBgFlag").val(backgroundFlag);
	changeBgFlag();
	
	if(backgroundFlag=="1"){
		//使用背景色
		if(background!=""){
	       $("#templateBgValue1").val(background);
	       $("#templateBgValue1").css("background","#"+background);
		}else{
			$("#templateBgValue1").val("");
		}
	}else if(backgroundFlag=="2"){
		//使用背景图
		if(background!=""){
		  $("#templateBgValue2").val(background);
		} else{
		  $("#templateBgValue2").val("");
		}
	}
	
	$("#templateBgFlag").val(backgroundFlag);
	$("#loadingIcon").val(loadingIcon);
	$("#templateJs").val(templateJs);
	$("#boxShadow").val(boxShadow);
	$("#borderRadius").val(borderRadius);
	$("#transparent").val(transparent);
	$("#templateDesc").val(desc);
	
	if (templateInfo.isDistWithApp == 1) {
		isDistWithAppSB.changeStatus(true);
		$("#relationAppRequired").show();
	}
	$("#relationApp").val(templateInfo.relationApp).trigger("change");
	
}



function renderViewTemplateInfo(templateInfo){
	var id=templateInfo["id"];
	var templateName=templateInfo["name"];
	var categoryName=templateInfo["categoryName"];
	var paddingLeft=templateInfo["paddingLeft"];
	var paddingRight=templateInfo["paddingRight"];
	var paddingTop=templateInfo["paddingTop"];
	var paddingBottom=templateInfo["paddingBottom"];
	var marginTop=templateInfo["marginTop"];
	var marginBottom=templateInfo["marginBottom"];
	var marginLeft=templateInfo["marginLeft"];
	var marginRight=templateInfo["marginRight"];
	var colorStyle=templateInfo["colorStyle"];
	var backgroundFlag=templateInfo["backgroundFlag"];
	var background=templateInfo["background"];
	var loadingIcon=templateInfo["loadingIcon"];
	var desc=templateInfo["desc"];
	var createTime=templateInfo["createTime"];
	var createUser=templateInfo["createUser"];
	var updateTime=templateInfo["updateTime"];
	var updateUser=templateInfo["updateUser"];
	var templateJs=templateInfo["templateJs"];
	var sort=templateInfo["sort"];
	
	$(".templateNameShowCls").html(templateName);
	$(".categoryNameShowCls").html(categoryName);
	$(".paddingShowCls").html("上："+paddingTop+" 下："+paddingBottom+" 左："+paddingLeft+" 右："+paddingRight);
	$(".marginShowCls").html("上："+marginTop+" 下："+marginBottom+" 左："+marginLeft+" 右："+marginRight);
	$(".colorStyleShowCls").html(colorStyle);
	$(".templateBgValueShowCls").html(background);
	$(".loadingIconShowCls").html(loadingIcon);
	$(".templateJsShowCls").html(templateJs);
}



function showEditTemplateDlg(id) {
	$("#templateForm")[0].reset();
	$(".skins-show").find(".bg").removeClass("active");//先移除所有选中的
	$("#ac-panel").empty();
	var templateWidth = 500;
	var templateFirstTdWidth = 70;
	if (language == "en") {
		templateFirstTdWidth = 160;
		templateWidth = 600;
	}
	$(".template-first-td").attr("width", templateFirstTdWidth);
	
	$("#template-manage-dlg").dialog({
		title: 全局设置, model: true, draggable: true, width: templateWidth, height: 400,
		buttons: [{
			text: 保存, cls: "blue", handler: function () {
				updateTemplateInfo(id);
			}
		},
			{
				text: 关闭, handler: function () {
				$("#template-manage-dlg").dialog("close");
			}
			}
		]
	});
	$(".awsui-dialog .dlg-content").css("margin", "0px");
	$(".awsui-dialog .dlg-content").css("border", "none");
	$(".awsui-dialog .dlg-title").css("margin-bottom", "5px");
	
	getTemplateInfo("1",id);
	//ac的数据
	getTemplateScopeAcData(id);
	changeBgFlag();
	//公共的事件
	registerTemplateCommonEvent();
	
}



function showOtherSaveTemplateDlg(id) {
	$("#templateForm")[0].reset();
	var templateWidth = 500;
	var templateFirstTdWidth = 70;
	if (language == "en") {
		templateFirstTdWidth = 160;
		templateWidth = 600;
	}
	$(".template-first-td").attr("width", templateFirstTdWidth);
	$("#template-manage-dlg").dialog({
		title: 模板另存为, model: true, draggable: true, width: 500, height: 400,
		buttons: [{
			text: 保存, cls: "blue", handler: function () {
				saveTemplateInfo(id,"2");
			}
		},
			{
				text: 关闭, handler: function () {
				$("#template-manage-dlg").dialog("close");
			}
			}
		]
	});
	$(".awsui-dialog .dlg-content").css("margin", "0px");
	$(".awsui-dialog .dlg-content").css("border", "none");
	$(".awsui-dialog .dlg-title").css("margin-bottom", "5px");
	
	getTemplateInfo("3",id);
	
	//ac的数据
	getTemplateScopeAcData(id);
	
	changeBgFlag();
	//公共的事件
	registerTemplateCommonEvent();
	
	
}

function updateTemplateInfo(templateId){
	 var name=$("#templateName").val();
   if(!name){
	   $.simpleAlert('[' + 页面名称 + ']' + 不允许为空, "info", 2000);
		return false;
   }
   var categoryName=$("#categoryName").val();
   if(!categoryName){
	   $.simpleAlert('[' + 页面分类 + ']' + 不允许为空, "info", 2000);
		return false;
   }
	if ($("#isDistWithApp").prop("checked") && $("#relationApp").val() == '') {
		$("#relationAppRequired").focus();
		$.simpleAlert(关联应用不允许为空, "info");
		return false;
	}
   var desc=$("#templateDesc").val();
   //var colorStyle=$("#colorStyle").val();
   var colorStyle=$(".skins-show").find(".active").attr("cid");
   var backgroundFlag=$('#templateBgFlag option:selected').val();
    var bgFlag = $('#templateBgFlag option:selected').val();
    if (bgFlag == "1") {
    	  // 背景色
		  background=$("#templateBgValue1").val();
	} else if (bgFlag == "2") {
		  //背景图
		  background=$("#templateBgValue2").val();
	}else{
		  background="";
	}
	
   var loadingIcon=$("#loadingIcon").val();
   var paddingTop=$("#paddingTop").val();
   var paddingBottom=$("#paddingBottom").val();
   var paddingLeft=$("#paddingLeft").val();
   var paddingRight=$("#paddingRight").val();
   var marginTop=$("#marginTop").val();
   var marginBottom=$("#marginBottom").val();
   var marginLeft=$("#marginLeft").val();
   var marginRight=$("#marginRight").val();
   var templateJs=$("#templateJs").val();
   var borderRadius=$("#borderRadius").val();
   var transparent=$("#transparent").val();
   var boxShadow=$("#boxShadow").val();
   var sort="1";
	var isDistWithApp = $("#isDistWithApp").is(":checked");
	var relationApp = $("#relationApp").val();
   var params = {
		id: templateId,
		name: name,
		categoryName: categoryName,
		desc: desc,
		colorStyle: colorStyle,
		backgroundFlag: backgroundFlag,
		background: background,
		loadingIcon: loadingIcon,
		paddingTop: paddingTop,
		paddingBottom: paddingBottom,
		paddingLeft: paddingLeft,
		paddingRight: paddingRight,
		marginTop: marginTop,
		marginBottom: marginBottom,
		marginLeft: marginLeft,
		marginRight: marginRight,
		templateJs: templateJs,
		borderRadius: borderRadius,
		transparent:transparent,
		boxShadow: boxShadow,
		sort: sort,
	    isDistWithApp:isDistWithApp,
	    relationApp:relationApp
	};
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.xpages_update_template';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			var templateList = responseObject["data"]["templateList"];
			renderTemplateListElement(templateList);
		    //重新渲染左侧分类 防止新建或修改模板的时候 有新分类出现
			getTemplateCategoryData("2");
			$("#template-manage-dlg").dialog("close");
			$.simpleAlert(保存成功, "ok");
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
	
}

function showDesignTemplateDlg(id) {
	var showDesignType="1";
	if(showDesignType="1"){
		var designUrl="./w?sid=" + sid + "&cmd=com.actionsoft.apps.addons.xpages_template_design_page&id="+id;
		window.open(designUrl);
	}else{
		var width = $(document).width() - 100;
		var height = $(document).height() - 100;
		var url = encodeURI("./w?sid=" + sid + "&cmd=com.actionsoft.apps.addons.xpages_template_design_page&id="+id);
		var dlg=FrmDialog.open({
			width: width, height: height, title: 模板设计,
			url:url,id:"templatedesignid",
			buttons:[
				{
					text: 确定, cls: "blue", handler: function () {
					}
				}, {
					text: 关闭, handler: function () {
						dlg.close();
						restoreScroll();
					}
				}
			],
			data:{},
			onClose:function(){
				restoreScroll();//关闭窗口执行
			}
	  
		});
		
		$("#id-awsui-win-frm-2013templatedesignid").css("z-index","151");
	}
	
}



function showViewTemplateDlg(id) {
	$("#template-view-dlg").dialog({
		title: "模板详情", model: true, draggable: true, width: 500, height: 400,
		buttons: [ {
			text: 关闭, handler: function () {
				$("#template-view-dlg").dialog("close");
			}
			}
		]
	});
	$(".awsui-dialog .dlg-content").css("margin", "0px");
	$(".awsui-dialog .dlg-content").css("border", "none");
	$(".awsui-dialog .dlg-title").css("margin-bottom", "5px");
	
	getTemplateInfo("2",id);
	getTemplateScopeAcData(id,"1");
	
}


function saveDesignTemplate(){

}



function searchTemplate(searchValue){
	var params = {
		searchValue: searchValue
	};
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.xpages_search_template';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			var templateList = responseObject["data"]["templateList"];
			renderTemplateListElement(templateList);
			    $("#categoryCenter").empty();
				var htmlStr = "";
			htmlStr += '<div class="xpages-navigate-group-header tabitem active"  name="' + 搜索结果 + '" rowid="">';
			htmlStr += '				<span class="navcolor-cls label">' + 搜索结果 + '</span>';
				htmlStr += '</div>';
				$("#categoryCenter").append(htmlStr);
				$(".return-list").show();
				
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}


function getTemplateCategoryData(type,defaultCategoryName){
	var params = {
	};
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.xpages_get_template_category';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			 if(type=="1"){
				 	//给新建模板的select2使用
				    categoryNameJson=responseObject["data"]["categoryList"];
				    //当默认传过来的分类名为不为空时，判断默认的分类在已经获取的分类中是否存在 如果不存在则push进去一个对象
					if(defaultCategoryName!=undefined && defaultCategoryName!=null && defaultCategoryName!=""){
						   var containFlag=false;
						   for (var i = 0; i < categoryNameJson.length; i++) {
							  if( categoryNameJson[i].id==defaultCategoryName){
								  containFlag=true;
								  break;
							  }
						   }
						   if(!containFlag){
							   var eachj = {id: defaultCategoryName, text: defaultCategoryName};
							   categoryNameJson.push(eachj);
						   }
					}
					   
				    var opt2 = {
						width : 347,
						multiple : false,
						placeholder:"选择或输入",
						tags:true,
						data :categoryNameJson
					};
					$("#categoryName").select2(opt2);
					if(defaultCategoryName!=undefined && defaultCategoryName!=null && defaultCategoryName!=""){
						$("#categoryName").val(defaultCategoryName).trigger("change");
					}
					
			 }else if(type=="2"){
			 	//渲染左侧导航
			    var categoryList = responseObject["data"]["categoryList"];
			    renderTemplateCategory(categoryList);
			 }else if(type=="3"){
				//返回列表
				//渲染左侧导航
				var categoryList = responseObject["data"]["categoryList"];
			    renderTemplateCategory(categoryList);
			    renderLeftNavEvent();
				$("#categoryCenter").find(".tabitem").first().addClass("active");
				var categoryName=$("#categoryCenter").find(".tabitem").first().attr("name");
				getTemplateData(categoryName);
				$(".return-list").hide();
				$("#templateSearchValue").val("");
			 }
			 if(defaultCategoryName!=undefined && defaultCategoryName!=null){
			 	setActiveNav($(".xpages-navigate-group").find(".tabitem[name='"+defaultCategoryName+"']"));
			 }
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}

function renderTemplateCategory(categoryList){
	if(categoryList.length>0){
	    $("#categoryCenter").empty();
		var htmlStr = "";
		for (var i = 0; i < categoryList.length; i++) {
			var data = categoryList[i];
			var id = data["id"];
			var categoryName = data["categoryName"];
			var categoryNameI18N = data["categoryNameI18N"];
			var sort = data["sort"];
			var activeCls="";
			if(i==0){
				activeCls="active";
			}
			htmlStr += '<div class="xpages-navigate-group-header tabitem ' + activeCls + '"  name="' + categoryName + '" rowid="">';
			htmlStr += '				<span class="navcolor-cls label">' + categoryNameI18N + '</span>';
			htmlStr += '				<span class="icon iconfont icon-edit xpages-cat-editcat"></span>';
			htmlStr += '</div>';
		}
		$("#categoryCenter").append(htmlStr);
	}
	
	renderLeftNavEvent();
	
}

function renderLeftNavEvent(){
	$(".template-nav-panel").find(".tabitem").off("click").on("click", function () {
		var name=$(this).attr("name");
		getTemplateData(name);
		setActiveNav($(this));
	});
	
	
	   $(".template-nav-panel").find(".tabitem").mouseenter(function(){
		     $(this).find(".xpages-cat-edit").css("display","inline-block");
		}).mouseleave(function(){
			 $(this).find(".xpages-cat-edit").css("display","none");
		});

	   $(".xpages-cat-edit").off("click").on("click", function () {
		   //var categoryName=$(this).prev().html();
		   var categoryName = $(this).parent().attr("name");
			 showEditCategoryNameDlg(categoryName);
		});
}


function showEditCategoryNameDlg(categoryName) {
	$("#categoryNameForm")[0].reset();
	$("#newCategoryName").val(categoryName);
	$("#mail-categoryName-dlg").dialog({
		title: 模板分类, model: true, draggable: true, width: 350, height: 200,
		buttons: [{
			text: 保存, cls: "blue", handler: function () {
				var newCategoryName=$("#newCategoryName").val();
				if(!newCategoryName){
					$.simpleAlert('[' + 分类名 + ']' + 不允许为空, "info", 2000);
						return false;
				}
				updateCategoryName(categoryName,newCategoryName);
			}
		},
			{
				text: 关闭, handler: function () {
				$("#mail-categoryName-dlg").dialog("close");
			}
			}
		]
	});
	$(".awsui-dialog .dlg-content").css("margin", "0px");
	$(".awsui-dialog .dlg-content").css("border", "none");
	$(".awsui-dialog .dlg-title").css("margin-bottom", "5px");
}


function updateCategoryName(categoryName,newCategoryName) {
	var params = {
		categoryName: categoryName,
		newCategoryName:newCategoryName
	};
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.xpages_update_categoryname';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			$("#mail-categoryName-dlg").dialog("close");
			$.simpleAlert("保存成功", 'ok', 2000, {model: true});
			var categoryList = responseObject["data"]["categoryList"];
		    renderTemplateCategory(categoryList);
		    renderLeftNavEvent();
		    
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}


function setActiveNav(obj) {
	//渲染左侧导航样式
	$(".xpages-navigate-group-header").removeClass("active");
	$(obj).addClass("active");
}


function deleteTemplate(id,oldCategoryName){
	var params = {
		id: id
	};
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.xpages_delete_template';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			$.simpleAlert(删除成功, 'ok', 2000, {model: true});
			 var templateList = responseObject["data"]["templateList"];
			 renderTemplateListElement(templateList);
			 
			 if(templateList.length>0){
			 	//如果删除模板后该分类下有还有其他模板 则定位到该分类
			    setActiveNav($(".xpages-navigate-group").find(".tabitem[name='"+oldCategoryName+"']"));
			 }else{
			 	//如果删除模板后该分类下无数据 则定位到第一个分类
			 	$(".xpages-navigate-group").find(".tabitem[name='"+oldCategoryName+"']").remove();
			 	$("#categoryCenter").find(".tabitem").first().addClass("active");
				var categoryName=$("#categoryCenter").find(".tabitem").first().attr("name");
				getTemplateData(categoryName);
			 }
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}
