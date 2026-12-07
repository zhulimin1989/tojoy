//key 标记页面元素：_add编辑页签/_iosicon添加ios,_icon下一步/_androidicon添加android,_icon下一步;flag标记操作系统类型并作为fileValue值：_iosicon/_androidicon
function uploadByodIcon(key, uuid) {
	$("#attachment"+key).upfile({
		sid: sid,
	    appId: "_bpm.platform",
	    groupValue: "appicon",
	    fileValue: uuid,
	    numLimit : 3,
	    filesToFilter : [["Images (*.png;)","*.png;"]],
	    repositoryName: "tmp",
	    done : function(e, data) {
	    	$.each(data.files, function(index, file) {
	    		var mask = $(".window-mask");
		    	if (mask.length > 0) {
		    		mask.show();
		    	}else{
		    		mask = $("<div id='window-mask' class='window-mask' style='width: 100%; height: 100%;'></div>").appendTo("body");
		    	}
				if (data['result']['data']['result'] == 'ok') {
		    		$.simpleAlert(上传成功, 'ok', 1000);
		    		var url = data['result']['data']['data']['attrs']['url'];
		    		url += "&t=" + Math.random();
		    		var fileName = data['result']['data']['data']['attrs']['fileName'];
			    	//将图标名称存到隐藏域中，传值给后台，用于移动该应用图标
	    			fileName=decodeURI(fileName);
			    	var width = data['result']['data']['data']['attrs']['width'];
		    		var height = data['result']['data']['data']['attrs']['height'];
			    	if(key=="_add"){//编辑时
			    		 if(width==96&&height==96){
				    		$("#_add_icon96").attr("src",url);
				    		$("#edit_icon96_hidden").val(fileName);
			    		}else if(width==64&&height==64){
				    		$("#_add_icon64").attr("src",url);
				    		$("#edit_icon64_hidden").val(fileName);
			    		}else{
				    		$("#_add_icon16").attr("src",url);
				    		$("#edit_icon16_hidden").val(fileName);
			    		}
			    	}else{
			    		 if(width==96&&height==96){
				    		$("#icon96_wizard").attr("src",url);
				    		$("#icon96name_hidden").val(fileName);
			    		}else if(width==64&&height==64){
				    		$("#icon64_wizard").attr("src",url);
				    		$("#icon64name_hidden").val(fileName);
			    		}else{
				    		$("#icon16_wizard").attr("src",url);
				    		$("#icon16name_hidden").val(fileName);
			    		}
			    	}
		    	}else{
		    		$.simpleAlert(data['result']['data']['msg'],data['result']['data']['result']);
		    	}
			});
	    }
	});
}


//编辑/授权按钮上传功能
function editUploadFile(os, resourceType){
	var filter;
	if(resourceType=="h5plus" || resourceType=="framework"){
		filter = [["Document (*.zip;)", "*.zip;"]]
	}else if(resourceType=="package"){
		if(os=="ios"){
			filter = [["Document (*.ipa;)", "*.ipa;"]]
		}else if(os=="android"){
			filter = [["Document (*.apk;)", "*.apk;"]]
		}
	}
	
	$("#_add_attachment_edit").upfile({
	    sid: sid,
	    appId: "_bpm.platform",
	    groupValue: "mobile",
	    fileValue: uuid,
	    numLimit : 1,
	    filesToFilter : filter,
	    repositoryName: "tmp",
	    add:function(e,data){//操作前回调函数
	    	
		},
	    done : function(e, data) {
	    	var result = data['result']['data']['result'];
	    	if ( result == 'ok') {
		    	var filename = data['result']['files']['name'];
		    	var fileShowName = decodeURI(filename);
//			    $("#_add_appfileupload").text(fileShowName);
			    //上传成功之后　刷新本页信息
			    //１解析apk文件 2　获取apk参数信息　3 回显到页面
			    if(os=="android"){
			   		 editParseFile(fileShowName,"androidfile");
			    }else if(os=="ios"){
			    	 editParseFile(fileShowName,"iosfile");
			    }
			    $.simpleAlert(上传成功, result, 2000);
	    	}else{
	    		var msg = data['result']['data']['msg'];
	    		$.simpleAlert(msg, result, 2000);
	    	}
	    },
	});
}
//编辑时，tab页的解析文件回显
function editParseFile(filename,key){
	var url ='./w?sid=' + sid + '&cmd=CONSOLE_BYOD_MAM_APPLICATION_ADD_PARSERFILE';
	var params={
    	filename:filename,
    	key:uuid
    };
	awsui.ajax.post(url, params, function(responseObject) {
		if(responseObject['result'] == 'ok'){
			if(key=="iosfile"){
				uploadiosfile = responseObject.data;
				nowappid = uploadiosfile.data.CFBundleIdentifier;
				appid = $("#_add_appactualid").text();
				if(nowappid!=appid){
					$.simpleAlert(此应用程序文件已存在请重新上传, "info", 2000);
					return false;
				}
        		$("#_add_appfileupload").text(filename);
		    	$("#_add_appnameofsearch").text(uploadiosfile.data.CFBundleName);
		    	$("#_add_appactualid").text(uploadiosfile.data.CFBundleIdentifier);
		    	$("#_add_appversionofsearch").text(uploadiosfile.data.CFBundleVersion);
		    	$("#_add_apptypeofsearch").text(iOS应用程序文件);
		    	var deviceFamily = uploadiosfile.data.UIDeviceFamily;
		    	if(deviceFamily=="iPhone"){
		    		$('#_add_type').val("phone");
					$("#_add_type").customSelect("phone");
		    	}else if(deviceFamily=="iPad"){
		    		$('#_add_type').val("pad");
					$("#_add_type").customSelect("pad");
		    	}else{
		    		$('#_add_type').val("universal");
					$("#_add_type").customSelect("universal");
		    	}
		    	$("#_add_type").prop("disabled", true);
			}else{
				uploadandroidfile = responseObject.data;
				nowappid = uploadandroidfile.data.packagename;
				appid = $("#_add_appactualid").text();
				if(nowappid!=appid){
					$.simpleAlert(上传的apk文件不正确, "info", 2000);
					return false;
				}
        		$("#_add_appfileupload").text(filename);
		    	$("#_add_appnameofsearch").text(uploadandroidfile.data.label);
		    	$("#_add_appactualid").text(uploadandroidfile.data.packagename);
		    	$("#_add_appversionofsearch").text(uploadandroidfile.data.version);
		    	$("#_add_apptypeofsearch").text(Android应用程序文件);
			}
		}else{
			$.simpleAlert(responseObject['msg'], responseObject['result'], 1000);
		}
	},'json');
}

function getDialogHeight() {
	var dialogHeight = $(window).height()*0.67;
	if (dialogHeight > 300) {
		dialogHeight = 300;
	}
	return dialogHeight;
}
//编辑应用Dialog
function editAppDialog(appName,resourceType,os,deviceType,flag,tabId,isShowParentApp,prex,icon16url){
	$("#editAppDialog .toolbar-items-container").height(getDialogHeight());
	$("#editAppDialog").dialog({
		title:编辑应用,
		buttons:[
				{
					text:保存,
					cls:"blue",
					handler:function(){
						//保存基本信息、扩展信息、部署策略、安装权限
						//转化为app
						//若安装权限未设置，则点击确定按钮时给出提示信息
						var resourceURI;
						var appfileupload;
						var cascadeRemove;
						var trackId = $("#_add_trackId").val();
				   		var appname =	$("#_add_appnameofsearch").text();
				   		var apppaasid =	$("#_add_apppaasid").text();
				   		var appactualid = $("#_add_appactualid").text();
				   		var appversion =	$("#_add_appversionofsearch").text();
				   		var desc = 	$("#_add_desc").val();
				   		var details = $("#_add_details").val();
						var autoDistribute = $("#_add_autoinstall").prop("checked");
						var backable = $("#_add_nobackup").prop("checked");
						var deviceType = $("#_add_type").val();
						if(backable){
							backable = "false";
						}else{
							backable="true";
						}
						cascadeRemove =$("#_add_remove").prop("checked");
						if(!cascadeRemove){
						 	cascadeRemove = "false";
						}else{
						 	cascadeRemove="true";
						}
						if(!autoDistribute){
						 	autoDistribute = "false";
						}else{
						 	autoDistribute="true";
						}
						var osFolderType;//1　iOS,2Android
						if(resourceType=="itunes" || resourceType=="h5url" || resourceType=="weex"){
							 resourceURI = $("#_add_resourceURI").val();
						}else {
							appfileupload = $("#_add_appfileupload").text();
							 resourceURI = "";
						}
						var category = $("#_add_app_category").val();
						var icon96name = $("#edit_icon96_hidden").val();
						var icon64name = $("#edit_icon64_hidden").val();
						var icon16name = $("#edit_icon16_hidden").val();
						
						//if(isShowParentApp==true || isShowParentApp=="true"){
							var parent_app = $("#parent_app").val();
					        if (parent_app == "") {
								$.simpleAlert(请选择父应用, "info", time);
								return false;
							}
							//检查应用是否存在
							var isExist = false;
							for (var i = 0; i < byodComboxData.length; i++) {
								var json = byodComboxData[i];
								if (json.id == parent_app) {
									isExist = true;
								}
							}
						
							if (!isExist) {
								$.simpleAlert(父应用不存在请重新填写, "info", time);
								return false;
							}
						/*
						}else{
							parent_app = "_bpm.platform-6.1";
						}
						*/
						var sso = $("#_add_sso").prop("checked");
						var ssoType ="";
						if(sso){
							ssoType = "sid";
						}
						var params = {};
						var url ='./jd?sid=' + sid + '&cmd=CONSOLE_BYOD_MAM_APPLICATION_EDIT_NEWAPP_SAVE';
						var jsonString = $("#"+prex+"_appproperties").val();
						var appProperties = unescape(jsonString);
						appProperties = JSON.parse(appProperties);
						var ignore = "false";
						if(resourceType=="common"){
							ignore = "true";
						}
						var appPropertyJson={
							webicon_16:typeof(icon16url)=="undefined"?$("#actioniconfont").val():icon16url,
							mobileVisible:"true",
							ignoreResourceURI:ignore,
						    appName:appname,
						    parent_app :parent_app,
						    versionNo :appversion,
						   	categoryVisible :$("#isCategoryVisible").val(),
						   	appId:apppaasid,
						   	developerName:devName,
						   	developerURL:devUrl,
					    	tablePrefix:"ACT",
					    	overview1:BASE64.encoder(desc),
					    	details1:BASE64.encoder(details),
					    	resourceType:resourceType,
					    	ssoType:ssoType,
					    	realAppId:appactualid,
					    	resourceURI:resourceURI,
					    	trackId:trackId,
					    	deviceType:deviceType,
					    	backupable:backable,
					    	cascadeRemove:cascadeRemove,
					    	autoDistribute:autoDistribute,
					    	os:os,
					    	uuid:uuid,
					    	category:category,
					    	productId:appProperties.productId,
					    	modelAdministrator:appProperties.modelAdministrator,
					    	reloadable:appProperties.reloadable,
					    	installListener:appProperties.installListener,
					    	startListener:appProperties.startListener,
					    	stopListener:appProperties.stopListener,
					    	upgradeListener:appProperties.upgradeListener,
					    	uninstallListener:appProperties.uninstallListener,
					    	pluginListener:appProperties.pluginListener,
					    	checkNodes:[],
							isByodEdit:"true"//如果是移动应用编辑，则不保存部署信息Bug #58542
					    };
						params.appId = apppaasid;
						params.elements = jsonToString(appPropertyJson);
						params.appfileupload = appfileupload;
						params.icon96name = icon96name;
						params.icon64name = icon64name;
						params.icon16name = icon16name;
						awsui.ajax.post(url, params, function(responseObject) {
							if(responseObject.result=="ok"){
								$.simpleAlert(保存成功, responseObject.result, 1000);
								if(flag=="true"){
									var appHtml = responseObject.data.appHtml;
									$("#"+apppaasid.replace(/\./g, "_")).html(appHtml);
								//	resetSearch();
								//	ApplicationManagement.loadGridData();
								}else{
									$("#"+prex+"_appdesc").val(desc);
									$("#"+prex+"_appdetails").val(details);
									$("#"+prex+"_appcategory").text(category);
									// if(tabId=="itunesttoolbar-access"){
									// 	$('li[toolbarId=toolbar-access]').trigger('click',[appId]);
									// }else{
									// 	$('li[toolbarId=toolbar-basicinfo]').trigger('click',[appId]);
									// }
									$('li[name=itunesttoolbartab]').each(function(){
										var toolbarid = $(this).attr("toolbarid");
										var tabcls = $(this).attr("class");
										if(tabcls=="tab-active"){
											$("#"+toolbarid).show();
										}else{
											$("#"+toolbarid).hide();
										}
									});
								}
							}else{
								$.simpleAlert(responseObject.msg,responseObject.result, 1000);
							}
						},'json');
					}
				},
				{
					text:关闭,
					handler:function(){
						$("#editAppDialog").dialog("close");
						$('li[toolbarId=toolbar-basicinfo]').trigger('click',[appId]);
					}
				}
			],
			buttonAlign:"right"
		});
	}
//渲染wizard页面中的上传文件后页面刷新信息
function renderEditAppTabInfo(iconurl, icon64url, icon16url, appName, appId, appRealId, version, developerName, developerUrl, desc, details, os, apptype, tabId, uploadfileName, resourceType, resourceURI, isAutoDistribute, isBackupable, isCascadeRemove, trackId, deviceType, ssoType, category,isCategoryVisible, parentId) {
	$("#_add_type").select2({
		width: "100%"
	});
	$("#isCategoryVisible").val(isCategoryVisible);
	$("#_add_app_category").select2(categories);
	var tabs_itunes = $("li[name=itunesttoolbartab]");
	devName = developerName;
	devUrl = developerUrl;
    tabs_itunes.unbind("click").bind("click", function(event) {
        var toolbarId_itunes = jQuery(this).attr("toolbarId");
        tabs_itunes.attr("class", "tab-normal").removeAttr("active");
        $(this).attr({
            "class" : "tab-active",
            "active" : "true"
        });
        $(".itunes-toolbar-items-container").hide();
        $("#" + toolbarId_itunes).show();
        $("#_add_autoinstall").check("option", "checked", isAutoDistribute);
		$("#_add_nobackup").check("option", "checked", !isBackupable);
		$("#_add_remove").check("option", "checked", isCascadeRemove);
		$("#_add_desc").val(desc);
   		$("#_add_details").val(details);
   		$("#_add_sso").check("option", "checked", ssoType=="sid");
   		
   		
   		$("#_add_icon96").attr("src",iconurl+"&t="+Math.random());
		if (typeof (icon64url)!="undefined" && icon64url!="" &&(icon64url.indexOf("&#")==0||icon64url.indexOf("|#")==1)) {

		}else{
			$("#_add_icon64").attr("src",icon64url+"&t="+Math.random());
		}

		if (typeof (icon16url)!="undefined" && icon16url!="" &&(icon16url.indexOf("&#")==0||icon16url.indexOf("|#")==1)) {

		}else{
			$("#_add_icon16").attr("src", icon16url + "&t=" + Math.random());
		}
		$("#actioniconfont").val(icon16url);
   		if(resourceType=="package" || resourceType=="framework" || resourceType=="h5plus"){
   			$("#_add_appfiletr").show();
   			$("#_add_urltr").hide();
	   		$("#_add_appfileupload").text(uploadfileName);
	   		if(resourceType=="h5plus"){
	   			$("#itunesttoolbarDeploy").hide();
	   		}else{
	   			$("#itunesttoolbarDeploy").show();
	   		}
   		}else if(resourceType=="itunes"){
   			$("#itunesttoolbarDeploy").show();
   			$("#_add_urltr").show();
   			$("#_add_appfiletr").hide();
   			$("#_add_resourceURI").attr("disabled",true)
   			$("#_add_resourceURI").val(resourceURI);
   			$("#_add_appurl").attr("href",resourceURI);
   		}else if(resourceType=="h5url" || resourceType=="weex"){
   			$("#itunesttoolbarDeploy").hide();
   			$("#_add_urltr").show();
   			$("#_add_appfiletr").hide();
   			$("#_add_resourceURI").removeAttr("disabled");
   			$("#_add_resourceURI").val(resourceURI);
   			$("#_add_appurl").attr("href",resourceURI);
   		}else if(resourceType=="common" || resourceType=="dolphin"){
   			$("#itunesttoolbarDeploy").hide();
   			$("#_add_urltr").show();
   			$("#_add_appfiletr").hide();
   			$("#_add_resourceURI").removeAttr("disabled");
   			$("#_add_resourceURI").val(resourceURI);
   			$("#_add_appurl").attr("href",resourceURI);
   		}
   		$("#_add_appnameofsearch").text(appName);
   		$("#_add_apppaasid").text(appId);
   		$("#_add_appactualid").text(appRealId);
   		$("#_add_appversionofsearch").text(version);
		$('#_add_type').val(deviceType);
		$("#_add_type").customSelect(deviceType);
   		$("#_add_trackId").val(trackId);
   		$("#_add_app_category").val(category).trigger("change");
   		if(os==1){//ios
       		$("#_add_type").prop("disabled", true);
       		$("#iosonlyshow").show();
       }else{
       		$("#_add_type").prop("disabled", false);
       		$("#iosonlyshow").hide();
       }
       $("#_add_apptypeofsearch").text(apptype);
		
       if(toolbarId_itunes == 'itunesttoolbar-access') {//安装权限
    	   	$("#_securityDiv").empty();
   			$("#toolbar-access").empty();
      		$("#itunesttoolbar-access").empty();
		   var url = './w?sid=' + sid + '&cmd=CONSOLE_M_COMMON_SECURITYGROUP_OPEN&permissionType=mobile&id=' + appId;
		   $("#itunesttoolbar-access").attr("src", url);
		   // setTimeout(function () {
		   //    var body = $("#itunesttoolbar-access").contents().find("body");
		   //    body.css("overflow", "hidden");
		   //    body.find("#secGrid").width(body.find("#secGrid").width() + 1);
		   //    body.find("#secGrid").height(body.find("#secGrid").height() + 1);
		   // }, 1000);
       }else if(toolbarId_itunes == 'itunesttoolbar-deploy'){
			$("#_add_autoinstall").on("ifClicked",function(){
				isAutoDistribute =!$(this).prop("checked");
			});
			$("#_add_nobackup").on("ifClicked",function(){
				isBackupable = $(this).prop("checked");
			});
			$("#_add_remove").on("ifClicked",function(){
				isCascadeRemove = !$(this).prop("checked");
			});
       }else if(toolbarId_itunes == 'itunesttoolbar-expendinfo'){
	   } else if (toolbarId_itunes == 'itunesttoolbar-baseinfo') {
	   }
       event.stopPropagation();
	});
	if(tabId){
		$("#itunesttoolbarAccess").trigger("click",[appId]);
	}else{
		$("#itunesttoolbarOverview").trigger("click",[appId]);
	}
	return false;
}

var ApplicationManagement = {
	init:function(){
		//初始化搜索框 开始
		// ApplicationManagement.searcherLlistener("searchText",function(id,v){
			// if(!(isNouse(id))){
				// ApplicationManagement.showDetail(id,v,true,false);
			// }
			// });
			$("#searchText").buttonedit({
			onLiveSearch: function(e) {
				ApplicationManagement.searchJob();
				var tr= $("#innerTable").children("tbody").children("tr :visible");
				var count = tr.length;
				if (count == 1) {
					var apid = tr.attr("id");
					var apName = tr.children("td").children("div").children("a").html();
					if (!(isNouse(apid))) {
						ApplicationManagement.showDetail(apid, apName, true, false);
					}
				}
				
			}
		});
		ApplicationManagement.searcherLlistener("searchText2",function(id,v){
			//if(!(isNouse(id))){
				ApplicationManagement.showDetail(id,v,false,false);
			//}
	    });
		$("ul[id^=ui-id-]").css("zIndex",9999);
		//初始化搜索框 结束
		//装载grid数据
		ApplicationManagement.loadGridData();
	},

	searcherLlistener:function(id,callback){
		jQuery( "#"+id).combobox({
			listHeight:220,
			source: "./w?sid="+sid+"&cmd=CONSOLE_ADMIN_MAM_APPLIST_APPNAMES",
			//trigger:false,
			multiple:false,
			valueField : "id",
			select: function( event, ui ){
				callback(ui.data.id,ui.data.text);
			},
			response: function( event, ui ) {
				var count=ui.content.length;
				if(count==1){
					var apid=ui.content[0].id;
					var apName=ui.content[0].value;
					callback(apid,apName);
				}
			}
		});
		//注册回车事件
		jQuery("#"+id).bind("keypress",function(event){
			if(event.keyCode==13){
				return false;
			}
			ApplicationManagement.serarchInstalledApp();
		});
	},
    showDetail : function(appId,appName,isAnimate,appStore,isShowDetail,mesCount,tabId) {
        $('#mainDiv').hide();
        $('#detailDiv').show();
        $("#searchText2").val("");
        if(isAnimate){
        	$($('#detailDiv')[0]).effect('slide', {}, 500);
			$($('#mainDiv')[0]).hide();
			$("#_awsui_combobox_display_value_searchText2").val("");
        }
        $("#tit").text(appName);
        $("#appId").val(appId);
        // 默认加载概览tab
        if(tabId){
			$("#" + tabId).trigger('click', [appId]);
        }else{
        	$('li[toolbarId=toolbar-basicinfo]').trigger('click',[appId]);
        }
        $('#detailDiv').css("zIndex",9998);
        setTimeout(function(){
        	$("#searchText_menu").css("display","none");
        },10);
    },
    showList : function() {
        $('#detailDiv').hide();
        $('#mainDiv').show();
        $($('#mainDiv')[0]).effect('slide', {}, 500);
       // $("#searchText").val("");
       // ApplicationManagement.searchJob();
        //return;
	},
    //搜索本地已安装的应用
	serarchInstalledApp:function(mykey){
		var key=jQuery("#searchText").val();
		if(mykey){
			key=mykey;
		}
		jQuery("#tableDiv table tr").each(function(i){
			var tr=jQuery(this);
			var appName=jQuery(this).children(".list.name").text();
			appName=appName.toLocaleLowerCase();
			key=key.toLocaleLowerCase();
			if(appName.indexOf(key)>-1){
				tr.show();
			}else{
				tr.hide();
			}
		});
	},
	//装载grid的数据
	loadGridData:function(){
		var params={};
		params.sid=sid;
		params.cmd="CONSOLE_BYOD_MAM_APPLICATION_LIST_GRIDEDATA";
		BYODUtil.doAjax(params,function(r){
			var data=r.data;
			$("#innerTable").html(data.html);
            if($("#innerTable").find("tr").length>0) {
                $("#innerTable").height(0);
            }else{
                $("#innerTable").css("height","100%");
            }
			try {
				if (actionAppId && action) {
					$("#" + actionAppId.replace(/\./g,'_')).find("." + action).click();
					actionAppId=undefined;
					action = undefined;
				}
			} catch (e) {
			}
			BYODUtil.changeTableColor("innerTable");
		},"json","./jd");
	},
	//刷新grid
	refreshGrid:function(){
		ApplicationManagement.loadGridData();
	},
	//快捷菜单选项
	//排序
	sortGrid:function(str){
		var params={};
		params.sid=sid;
		params.cmd="CONSOLE_ADMIN_AMC_APPLICATION_MANAGEMENT_GRIDESORTORFILTER";
		params.opetype="sort";
		params.str=str;
		BYODUtil.doAjax(params,function(data){
				$("#innerTable").html(data);
		});
	},
	//刷新grid
	refreshDetial:function(appId){
		$('li[toolbarId=toolbar-equptlist]').trigger('click',[appId]);
	},
	//装载消息列表
	loadMessage:function(){
		ApplicationManagement.getMoreRecodes("",1);
	},
	getMessageByLeve:function(level){
		$("#innerTableInfo").html("");
		ApplicationManagement.getMoreRecodes(level,1);
		$("#mlevel").val(level);
	},
	deployNav:function(ppid,type){
		uuid=ppid;
		deployType=type;
	},
	searchJob:function (){
		var appName = $("#searchText").val();
		var apptype = $("#apptype").val();
		var sso =$("#SSO").val();
   		var se=$("#SE").val(); 
   		var selectCategory=$("#selectCategory").val(); 
   		var params={};
		params.sid=sid;
		params.cmd="CONSOLE_BYOD_MAM_APPLICATION_LIST_SEARCH";
		params.appName=appName;
		params.sso=sso;
		params.se=se;
		params.apptype = apptype;
		params.selectCategory = selectCategory;
		BYODUtil.doAjax(params,function(data){
			$("#innerTable").html(data);
            if($("#innerTable").find("tr").length>0) {
                $("#innerTable").height(0);
            }else{
                $("#innerTable").css("height","100%");
                $(".awsui-message-page").height(300);
            }
		});
	},
	edit: function (selectVal, isShowParentApp, iconurl, icon64url, icon16url, appName, appId, appRealId, version, developerName, developerUrl, prex, os, apptype, uploadfileName, resourceType, resourceURI, isAutoDistribute, isBackupable, isCascadeRemove, trackId, deviceType, ssoType, flag, category, desc, details,isCategoryVisible,parentId) {
		uuid = appId;
		if(details=="undefined" || desc==""){
			desc = $("#"+prex+"_appdesc").val();
		}
		if(details == "undefined" || details==""){
			details = $("#"+prex+"_appdetails").val();
		}

		//不限制父应用管是否显示
		/*
    	if(isShowParentApp==false || isShowParentApp=="false"){
			$("#isShowParent").hide();
		}else{
			$("#isShowParent").show();
		}
		*/
		$(function(){
			var options = {
				width: '99.7%',
				arrow: true,
				height: 26,
				selectVal: selectVal,
				valueField: 'id',
				editable: true,
				placeholder: 请选择父应用,
				menuMaxHeight: 200,
				data: byodComboxData
			};
			$("#parent_app").combobox(options);
			$("#parent_app").prev().width(300);
		});
		var ostype="";
		if(os==1){
			ostype = "ios";
		}else if(os==2){
			ostype = "android";
		}
		editUploadFile(ostype, resourceType);
		uploadByodIcon("_add",uuid);
		renderEditAppTabInfo(iconurl, icon64url, icon16url, appName, appId, appRealId, version, developerName, developerUrl, desc, details, os, apptype, "", uploadfileName, resourceType, resourceURI, isAutoDistribute, isBackupable, isCascadeRemove, trackId, deviceType, ssoType, category,isCategoryVisible, parentId);
		editAppDialog(appName,resourceType,os,deviceType,flag,"",isShowParentApp,prex,icon16url);
	},
	navSystemDeploy : function(selectVal,isShowParentApp,iconurl,icon64url,icon16url,appName,appId,appRealId,version,developerName,developerUrl,prex,os,apptype,uploadfileName,resourceType,resourceURI,isAutoDistribute,isBackupable,isCascadeRemove,trackId,deviceType,ssoType,flag, category,desc, details,isCategoryVisible,parentId) {
        uuid = appId;
		var desc = $("#"+prex+"_appdesc").val();
    	var details = $("#"+prex+"_appdetails").val();

		$(function(){
			var options = {
				width: '99.7%',
				arrow: true,
				height: 26,
				selectVal: selectVal,
				valueField: 'id',
				editable: true,
				placeholder: 请选择父应用,
				menuMaxHeight: 200,
				data: byodComboxData
			};
			$("#parent_app").combobox(options);
			$("#parent_app").prev().width(300);
		});
    	var flag_icon ="";
    	var ostype="";
    	if(os==1){
	    	ostype = "ios";
    	}else if(os==2){
    		ostype = "android";
    	}
    	var tabId = "itunesttoolbar-access";
		editUploadFile(ostype, resourceType);
    	uploadByodIcon("_add",appId);
		renderEditAppTabInfo(iconurl,icon64url,icon16url,appName,appId,appRealId,version,developerName,developerUrl,desc,details,os,apptype,tabId,uploadfileName,resourceType,resourceURI,isAutoDistribute,isBackupable,isCascadeRemove,trackId,deviceType,ssoType,category,isCategoryVisible, parentId);
    	editAppDialog(appName,resourceType,os,deviceType,flag,tabId,isShowParentApp,prex,icon16url);
	 },
    unload:function(appUniqueId){
		$("#textMes").html(确定卸载吗);
		$("#confirmDialogForDeviceList").dialog({
			title:提示,
			buttons:[
					{
						text:确定,
						cls:"blue",
						handler:function(){
					    	var params={};
							params.sid=sid;
							params.cmd="CONSOLE_BYOD_MAM_APPLICATION_LIST_UNINSTALL";
							params.appUniqueId=appUniqueId;
							BYODUtil.doAjax(params,function(r){
								if(r.result=="ok"){
									//更新当前数据
									ApplicationManagement.refreshDetial(appId);
								}
								$.simpleAlert(r.msg,r.result,time);
							},"json","./jd");
							$("#confirmDialogForDeviceList").dialog("close");
						}
					},
					{
						text:取消,
						handler:function(){
							$("#confirmDialogForDeviceList").dialog("close");
						}
					}
				],
				buttonAlign:"center"
		});
		
    },
    //监控
    monitoring:function(appId,appName,isAnimate,appStore,isShowDetail,mesCount,tabId) {
    	$('#mainDiv').hide();
        $('#detailDiv').show();
        $("#searchText2").val("");
        if(isAnimate){
        	$($('#detailDiv')[0]).effect('slide', {}, 500);
			$($('#mainDiv')[0]).hide();
        }
        $("#tit").text(appName);
        $("#appId").val(appId);
        // 默认加载概览tab
        if(tabId){
			$("#"+tabId).trigger('click',[appId]);      	
        }else{
        	$('li[toolbarId=toolbar-basicinfo]').trigger('click',[appId]);
        }
        $('#detailDiv').css("zIndex",9998);
        setTimeout(function(){
        	$("#searchText_menu").css("display","none");
        },10);
    },
    //暂停app
	suspendApp : function(appId,appName,flag,src) {
		$("#appIdDiv").html(appName);
		if (typeof (src)!="undefined" && src!="" &&(src.indexOf("&#")==0||src.indexOf("|#")==1)){
			//判断是否"&#"开头，说明是iconFont
			var iconfontcode = src.substr(0,src.lastIndexOf("|"));
			var iconfontcolor = src.substr(src.lastIndexOf("|")+1);

			$("#appImg").hide();
			$("#appIconFont").parent().css("background",iconfontcolor);
			$("#appIconFont").html(iconfontcode);
			$("#appIconFont").show();
		}else{
			$("#appIconFont").parent().css("background","#f8f8f8");
			$("#appImg").attr("src", src);
			$("#appImg").show();
			$("#appIconFont").hide();
		}
		$("#textMes").html(确定暂停吗);
		$("#confirmDialog").dialog({
			title : 提示,
			buttons : [{
				text : 确定,
				cls : "blue",
				handler : function() {
			    	var params={};
					params.sid=sid;
					params.cmd="CONSOLE_BYOD_MAM_APPLICATION_LIST_NEW_SUSPENDAPP";
					params.appId=appId;
					BYODUtil.doAjax(params,function(r){
						var data=r.data;
						var result=r.result;
						var status=data.status;
						if(status=="ok"){
							if(flag=="true"){
								resetSearch();
								//更新当前数据
								ApplicationManagement.loadGridData();
							}else{
								$('li[toolbarId=toolbar-basicinfo]').trigger('click',[appId]);
							}
							$.simpleAlert(暂停成功,result,time);
						}else{
							$.simpleAlert(data.error,result,time);
						}
					},"json","./jd");
					$("#confirmDialog").dialog("close");
				}
			}, {
				text : 取消,
				handler : function() {
					$("#confirmDialog").dialog("close");
				}
			}]
		});
	},
	startApp:function(appId,appName,flag,src){
		$("#appIdDiv").html(appName);
		if (typeof (src)!="undefined" && src!="" &&(src.indexOf("&#")==0||src.indexOf("|#")==1)){
			//判断是否"&#"开头，说明是iconFont
			var iconfontcode = src.substr(0,src.lastIndexOf("|"));
			var iconfontcolor = src.substr(src.lastIndexOf("|")+1);

			$("#appImg").hide();
			$("#appIconFont").parent().css("background",iconfontcolor);
			$("#appIconFont").html(iconfontcode);
			$("#appIconFont").show();
		}else{
			$("#appIconFont").parent().css("background","#f8f8f8");
			$("#appImg").attr("src", src);
			$("#appImg").show();
			$("#appIconFont").hide();
		}
		$("#textMes").html(确定启动吗);
		$("#confirmDialog").dialog({
			title : 提示,
			buttons : [{
				text : 确定,
				cls : "blue",
				handler : function() {
			    	var params={};
					params.sid=sid;
					params.cmd="CONSOLE_BYOD_MAM_APPLICATION_LIST_NEW_STARTAPP";
					params.appId=appId;
					BYODUtil.doAjax(params,function(r){
						var data=r.data;
						var result=r.result;
						var status=data.status;
						if(status=="ok"){
							//ApplicationManagement.refreshDetial(appId);
							if(flag=="true"){
								resetSearch();
								ApplicationManagement.loadGridData();
							}else{
								$('li[toolbarId=toolbar-basicinfo]').trigger('click',[appId]);
							}
							$.simpleAlert(启动成功,result,time);
						}else{
							$.simpleAlert(data.error,result,time);
						}
					},"json","./jd");
					$("#confirmDialog").dialog("close");
				}
			}, {
				text : 取消,
				handler : function() {
					$("#confirmDialog").dialog("close");
				}
			}]
		});
	},
    uninstall:function(appId,appName,flag,src){
    	$("#appIdDiv").html(appName);
		if (typeof (src)!="undefined" && src!="" &&(src.indexOf("&#")==0||src.indexOf("|#")==1)){
			//判断是否"&#"开头，说明是iconFont
			var iconfontcode = src.substr(0,src.lastIndexOf("|"));
			var iconfontcolor = src.substr(src.lastIndexOf("|")+1);

			$("#appImg").hide();
			$("#appIconFont").parent().css("background",iconfontcolor);
			$("#appIconFont").html(iconfontcode);
			$("#appIconFont").show();
		}else{
			$("#appIconFont").parent().css("background","#f8f8f8");
			$("#appImg").attr("src", src);
			$("#appImg").show();
			$("#appIconFont").hide();
		}
    	$("#textMes").html(确定卸载吗);
		$("#confirmDialog").dialog({
			title:提示,
			buttons:[
					{
						text:确定,
						cls:"blue",
						handler:function(){
					    	var params={};
							params.sid=sid;
							params.cmd="CONSOLE_BYOD_MAM_APPLICATION_LIST_NEW_UNINSTALL";
							params.appId=appId;
							BYODUtil.doAjax(params,function(r){
								var data=r.data;
								var result=r.result;
								var status=data.status;
								if(status=="ok"){
									$.simpleAlert(卸载成功,result,time);
									if(flag=="true"){
										resetSearch();
										ApplicationManagement.loadGridData();
										ApplicationManagement.showList();
									}else{
										$('li[toolbarId=toolbar-basicinfo]').trigger('click',[appId]);
									}
								}else{
									$.simpleAlert(data.error,result,time);
								}
							},"json","./jd");
							$("#confirmDialog").dialog("close");
						}
					},
					{
						text:取消,
						handler:function(){
							$("#confirmDialog").dialog("close");
						}
					}
				]
		});
    }
};

function jsonToString(obj) {
	var THIS = this;
	switch (typeof(obj)) {
	case 'string':
		return '"' + obj.replace(/(["\\])/g, '\\$1') + '"';
	case 'array':
		return '[' + obj.map(THIS.jsonToString).join(',') + ']';
	case 'object':
		if (obj instanceof Array) {
			var strArr = [];
			var len = obj.length;
			for (var i = 0; i < len; i++) {
				strArr.push(THIS.jsonToString(obj[i]));
			}
			return '[' + strArr.join(',') + ']';
		} else if (obj == null) {
			return 'null';
		} else {
			var string = [];
			for (var property in obj) string.push(THIS.jsonToString(property) + ':' + THIS.jsonToString(obj[property]));
			return '{' + string.join(',') + '}';
		}
	case 'number':
		return obj;
	case false:
		return obj;
	}
}
