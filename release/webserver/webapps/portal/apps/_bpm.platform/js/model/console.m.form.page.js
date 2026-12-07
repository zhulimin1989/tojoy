var tabs_;
var addNewTab = false;
$(document).ready(function(){
	if ($.browser.isIE && !$.browser.isIE11) {
		document.write("<div style='position: absolute;width:95%;top:50%;text-align: center;'>" +   表单设计器浏览器版本说明 + "</div>");
		return;
	}

	var isCrea=false;
	if((tabArray==undefined||tabArray.length==0)){
		if(boJson.masteBoName){ //检查时删除数据源主表弹出向导还是 删除所有页签后弹出向导
			isCrea=false;
		}else{
			isCrea=true;
		}
		addClientFormTab();
	}
	initLayout();
	//初始化Tab
	tabs_ = awsui.tabs.init($("#tabs"),{contentPanel:$("#tabs-panel"),tabPosition:"bottom"});
	initTabs();
});

function initLayout(){
	options = {
		head:{
			target:"#head",
			height:"28px"
		},
		right:{
			target:"#tabContent"
		}
	};
	$(window).layout(options);
}

function initTabs(){
	for(var i=0;i<tabArray.length;i++){
		var tabNameAndType = tabArray[i].split("|");
		var tabName = tabNameAndType[0] ;
		var pageType = tabNameAndType[1] ;
		var cmd = tabNameAndType[2] ;
		var clientType=tabNameAndType[3];
		var targetAppId=tabNameAndType[4];

		var isShowClos=true;
		 if(clientType=="tablet"){
		 	isShowClos=false;
		 }
		var url ="../commons/wait.htm";
		if(i==0){
			 url= "./w?sid="+ sessionId+ "&cmd="+ cmd + "&formDefId="+ document.frmMain.formDefId.value+"&clientType="+clientType+"&targetAppId="+targetAppId+"&categoryName="+encodeURI(categoryName)+"&isgrid=false";
		}
		var isSupport=false;// !supports_canvas();
		if(isSupport){
			url="../commons/browser_not_support.htm";
		}
		var setting = {
			close:isShowClos,
			item:{
				title:tabName,
				index:"AWS_FormModel_Page_"+pageType
			},
			onClick: function (obj) {
				formTabClickEvent(obj);
			},
			onCloseTab: function (obj) {
				return removeClientFormTab(obj);
			}
		};
		var html = $("<iframe allowfullscreen='true' webkitallowfullscreen='true'  name='AWS_FormModel_Page_" + pageType + "' index='AWS_FormModel_Page_" + pageType + "' id='AWS_FormModel_Page_" + pageType + "' cmd='" + cmd + "' class='awsui-layout-iframe' frameborder=0 width=100% height=100% src='" + url + "'></iframe>").appendTo(tabs_.tabContentPanel);

		tabs_.addTab(setting);
		if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
			$(".awsui-tabs-icon.close").remove();
		}
		//点击tab时刷新iframe
		/*
		$(".awsui-tabs-items[index=AWS_FormModel_Page_"+pageType+"]").on("click",function(){
			clientFormTabClickEvent();
		});
		*/
	}
	var length = $("div[index^='AWS_FormModel_Page_']").length;
	if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
	} else {
		//$(".awsui-tabs-items[index]:last").after("<span id='addTab' class='addTabCls' style='cursor:pointer;'><img id='addTabImg' title='" + 添加表单终端 + "' src='../apps/_bpm.platform/img/model/form_designer/tabadd.png'>"+添加表单终端+"</span>");
		//renderClientFormTab();
		if (length == 2) {
		} else {
			renderClientFormTab();
		}
	}
	registerFormPrintEvent();
	//tab初始化定位
	var obj = $(".awsui-tabs-items[index]").eq(0);
	tabs_.focusTab(obj);
}

function clientFormTabClickEvent(obj) {
	//var id = $(this).attr("index");
	var id = obj.index;
	var cmd = $("#" + obj.index).attr("cmd");
	var client = "pc";
	if (id.indexOf("10") > -1) { //手机
		client = "mobile";
	} else if (id.indexOf("11") > -1) { //平板
		client = "tablet";
	}
	clientTy = client;
	var themeAppId = getThemeAppIdByClient(id);
	var clickUrl = "./w?sid=" + sessionId + "&cmd=" + cmd + "&formDefId=" + document.frmMain.formDefId.value + "&clientType=" + client + "&targetAppId=" + themeAppId + "&isgrid=false";
	if (id.indexOf("11") > -1) { //平板
		clickUrl = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_FORM_DESIGN_TABLET_PREVIEW&formDefId=" + document.frmMain.formDefId.value + "&client=" + client;
	}
	var isSupport = !supports_canvas();
	if (isSupport) {
		clickUrl = "../commons/browser_not_support.htm";
	}
	$("#" + id).attr("src", clickUrl);
	tabs_.focusTab(id);
}

function formTabClickEvent(obj) {
	var clickIndex = obj.index;
	var index = $("#tabContent").find(".current").attr("index");
	if (index.indexOf("formprint") != -1) {
		var isSave = true;
		var iframescw = document.getElementById(index).contentWindow;
		if (iframescw) {
			try {
				if (iframescw.oldTplContent == JSON.stringify(iframescw.xss.getData())) {
					isSave = true;
				} else {
					isSave = false;
				}
			} catch (e) {
			}
		}
		if (isSave) {
			var url = $("#" + obj.index).attr("url");
			$("#" + obj.index).attr("src", url);
			tabs_.focusTab(obj.index);
		} else {
			var r = confirm("打印模板修改尚未保存，是否确定离开？");
			if (r == true) {
				var url = $("#" + obj.index).attr("url");
				$("#" + obj.index).attr("src", url);
				tabs_.focusTab(obj.index);
			} else {
				return false;
			}
		}
	} else {
		if (clickIndex.indexOf("formprint") != -1) {
			var url = $("#" + obj.index).attr("url");
			$("#" + obj.index).attr("src", url);
			tabs_.focusTab(obj.index);
		}
		/*
		else {
			return true;
		}
		*/
	}
	if (clickIndex == "AWS_ADD_BTN_FORMPRINT") {
		addFormPrintTab();
	} else if (clickIndex == "AWS_ADD_BTN_CLIENTFORM") {
		addClientFormTab();
	} else if (clickIndex.indexOf("AWS_FormModel_Page_") != -1) {
		clientFormTabClickEvent(obj);
	}
}

function renderClientFormTab() {
	var title = "<span id='addTab' class='addTabCls' style='cursor:pointer;padding-top:0px;'><i class='awsui-iconfont' style='font-size: 13px;padding-right: 2px;'>&#xe623;</i>" + 添加表单终端 + "</span>";
	var setting = {
		close: false,
		item: {
			title: title,
			index: "AWS_ADD_BTN_CLIENTFORM"
		}, onClick: function (obj) {
			formTabClickEvent(obj);
		}
	};
	tabs_.addTab(setting);
}
function supports_canvas() {
  return !!document.createElement('canvas').getContext;
}

//获取当前设备下的主题Id
function getThemeAppIdByClient(iframeName){
	for(var i=0;i<tabArray.length;i++){
		var tabNameAndType = tabArray[i].split("|");
		var pageType = tabNameAndType[1] ;
		var targetAppId=tabNameAndType[4];
		if(iframeName.indexOf(pageType)>-1){
			return targetAppId;
		}
	}
}

//添加一个表单终端
function addClientFormTab(){
	//因为第一次界面会产生一个过渡效果 所以打开在关闭dialog让内存中先存在dialog
	isShowNext=false;
	var data={};
	data.formName=formName;
	data.categoryName=categoryName;
	//数据源
	data.datasource=boJson;
	isCreate=false;
	addNewTab = true;
    openCreateClientFormDialog(categoryName,appId,function(){
		$("#formName").val(data.formName);
		$("#groupName").val(data.categoryName);
		$("#creatFormDialog").dialog();
		var content = $("#awsui-wizard").find(".awsui-wizard-content");
		for(var i=0;i<tabArray.length;i++){
			var tabNameAndType = tabArray[i].split("|");
			var clientType=tabNameAndType[3];
			if(clientType){
				$("#li_"+clientType).hide();
			}
		}
		var newHeight=$(".awsui-wizard-content-item").height()-$("#formTop").height()-$("#toolbar").height()-30;
		$("#centerPanel").height(newHeight);
		setTimeout(function(){
			if ($("#creatFormDialog").css("left") == "0px") {
				$("#creatFormDialog").css({
					top: (window.innerHeight - $("#creatFormDialog").height()) / 2 + "px",
					left: (window.innerWidth - $("#creatFormDialog").width()) / 2 + "px"
				})
			}
			handleAdd();
		},100);
	},isShowNext,data.formName,$("input[name='formDefId']").val(),false,"");
}

function openCreateClientFormDialog(groupname, appid, callback, isNext, formName, formId, isCre, formItemId) {
    var disabled = false;
    // 重置所有数据
    try {
        resetForm();
    } catch (e) {
    }
    var options = getOptions();
    var appId = "";
    var groupName = "";
    try {
        appId = currentBMParam.appid;
    } catch (e) {
    }
    try {
        groupName = currentBMParam.category;
    } catch (e) {
    }
    if (appid) {
        appId = appid;
    }
    if (groupname) {
        groupName = groupname;
    }
    if (groupName == "") {
        groupName = $("input[name=groupName]").val();
    }
    if (appId == "") {
        appId = $("input[name=appId]").val();
    }
    var success = true;
    awsui.ajax.request({
        url: './jd',
        type: 'POST',
        async: false,
        alert: false,
        data: {
            sid: sessionId,
            cmd: 'CONSOLE_M_FORM_DESIGN_CREATEPAGE_JSON',
            appId: appId,
            groupName: groupName,
            formId: formId
        },
        error: function (XMLHttpRequest, textStatus, errorThrown) {
            $.simpleAlert("网络有问题请求失败", 'info', 2000, {
                model: true
            });
            return false;
        },
        success: function (r, options) {
            if (r.result == "error") {
                $.simpleAlert(r.msg + "\n" + r.data.desc, r.result);
                success = false;
                return;
            }
            var data = r.data;
            var appIcon = data.appIcon;
            var imgDisplay = data.imgDisplay;
            if (!imgDisplay) {
                var iconColor = data.iconColor;
                var iconCode = data.iconCode;
                $("#appIcon").hide();
                $("#formIconBg").css("background", iconColor).show();
                $("#formIconCode").html(iconCode);
            } else {
                $("#formIconBg").hide();
                $("#appIcon").show();
            }
            var selectData = data.selectData;
            var selected = data.selected;
            var appName = data.appName;
            var themes = data.themes;
            var appId = data.appId;
            var comboxDatas = data.comboxDatas;
            var mobileComboxDatas = data.mobileComboxDatas;
            var tabletComboxDatas = data.tabletComboxDatas;
            var array = data.hashStepName;
            for (var i = 0; i < array.length; i++) {
                var item = array[i];
                var id = item.boId;
                var title = item.boTitle;
                hashStepName.add(id, title);
            }
            metaDatas = data.BoTypeGroupSelect == "" ? [] : eval('(' + data.BoTypeGroupSelect + ')');
            formTitles = data.formTitles;
            openAppId = data.appId;
            if (formName) {
                $("#formName").val(formName);
                $("#formName").attr("disabled", true);
                $("#formName").attr("readonly", "readonly");
                $("#formName").removeClass("disabled").addClass("disabled");
                $("#groupName").attr("disabled", true);
                disabled = true;
            }
            $("input[name='appId']").val(appId);
            $("#appIcon").attr("src", appIcon);
            var newAppName = appName;
            //newAppName=newAppName.substring(0,19)+"...";
            $("#appNameSpan").html(newAppName);
            $("#appNameSpan").attr("title", appName);
            $("#themes").html(themes);
            var lang = "zh-CN";
            if (AWS_LANGUAGE == "en") {
                lang = "en";
            } else if (AWS_LANGUAGE == "big5") {
                lang = "zh-TW";
            }
            $("#groupName").select2({
                data: comDataToSelect2(selectData),
                tags: true,
                language: lang
            });
            $("#pcFormTemplates").combobox({
                multiple: false,
                editable: false,
                placeholder: "请选择表单模板",
                listHeight: 100,
                source: mobileComboxDatas == "" ? [] : eval('(' + comboxDatas + ')')
            });
            $("#mobileFormTemplates").combobox({
                multiple: false,
                editable: false,
                placeholder: "请选择表单模板",
                listHeight: 100,
                source: mobileComboxDatas == "" ? [] : eval('(' + mobileComboxDatas + ')')
            });
            $("#tabletFormTemplates").combobox({
                multiple: false,
                editable: false,
                placeholder: "请选择表单模板",
                listHeight: 100,
                source: tabletComboxDatas == "" ? [] : eval('(' + tabletComboxDatas + ')')
            });
            if (selected == "") {
                if (selectData.length > 0) {
                    selected = selectData[0].value;
                }
            }
            $("#groupName").val(selected);
            $("#groupName").trigger("change")
            //alert(selected);
            //alert(selectData[0].value);
            //$("#groupName").combobox("option", "value", selected);
            // $("#groupName").prev().attr("placeholder", selected);
            //$("#groupName").prev().val(selected);
            // 创建完毕后初始化
            if (isNext == false) {
                isShowNext = isNext;
            }
            if (formId) {
                $("input[name='formDefId']").val(formId);
            } else {
                $("input[name='formDefId']").val("");
            }
            if (formItemId) {
                formItemDefId = formItemId;
            }
            if (isCre == false) {
                isCreate = isCre;
            }
            init();
            setTimeout(function () {
                // 初始化grid
                buildGrid();
                $("#URLForm_Div").hide();
            }, 100);
        }
    });
    if (success) {
        // 在dialog中直接配置，如果需要销毁则先进行销毁操作
        if (callback) {
            callback();
        } else {
            //$("#creatFormDialog").dialog({onClose: resetForm});
            var newHeight = $(".awsui-wizard-content-item").height() - $("#formTop").height() - $("#toolbar").height() - 30;
            $("#centerPanel").height(newHeight);
        }
        $("#awsui-wizard").wizard(options);
    }
}


//移除一个表单终端
function removeClientFormTab(obj){
	var client="pc";
	var id=obj.attr("index");
	if(id.indexOf("formprint")>=0){
		return removeFormPrintTpl(obj);
	}
	if(id.indexOf("10")>-1){ //手机
		client="mobile";
	}else if(id.indexOf("11")>-1){ //平板
		client="tablet";
	}
	var tabNum=$("div[index^='AWS_FormModel_Page']").length;
	var tip=确认删除设备表单吗 ;
	var isRemoveFormModel=false;
	 //if(tabNum==1){
		 //tip="当前只有一个设备，删除后将会移除该表单记录"+tip;
		 //isRemoveFormModel=true;
	 //}
	awsui.MessageBox.confirm(提示, tip, function() {
		 $.simpleAlert(正在删除请稍后 + ".....", "loading", "no", {
				model : true
		});
	 	var parames = {};
		parames.sid = sessionId;
		parames.cmd = "CONSOLE_M_FORM_DESIGN_REVOME_FORM_CLIENT";
		parames.formDefId = formDefId;
		parames.clientType = client;
		parames.themeAppId=themeAppId;
		parames.isRemoveFormModel=isRemoveFormModel;

		//保存至子表项中
		awsui.ajax.request({
	        url: './jd',
	        method: 'POST',
	        data: parames,
	        success: function(r, options){
	          //关闭遮罩
			   $.mask("close");
				//parent.
			   $.simpleAlert("close");
			   parent.$.simpleAlert(r.msg, r.result, 2000);
			  // if(tabNum>1){
			   		loadForm();
			  // }else{
			   	//刷新列表
			   	//parent.$("#bm_navigation").contents().find("#AWS_BM_Main_Workspace_Frame_ID").get(0).contentWindow.location.reload();
			   	//关闭tab
			    //parent.closeCurrentTab();
			 //}
			   return true;
	        }
	    });
	});
	return false;
}


//设置第一步 主表和子表的值
function setGridData(boGrid,boJson){ //obj,rowIndex,dataIndx,
	var masteBoName=boJson.masteBoName;
	var subBoNames=boJson.subBos;
	insertRow(boGrid,masteBoName,主表);
	for (var i=0; i <  subBoNames.length; i++) {
	   var subBoName=eval("subBoNames[i].subBoName_"+i+"");
	    insertRow(boGrid,subBoName,子表);
	}
}

//添加一行
function insertRow(boGrid,boName,boType){
	var newRowData = {BO_NAME:boName, BO_TYPE:boType};
	boGrid.awsGrid("addRow", newRowData,'bottom');
}

//删除第一行
function delRow(boGrid){
	var rows=boGrid.awsGrid("getRow", {rowIndxPage: 0} );
	boGrid.awsGrid( "deleteRows", rows );
}

function removeFormPrintTpl(obj) {
	var id = obj.attr("index");//formprint_tplid
	var tplId = id.substr(10);
	var options = {
		title: "提示", content: "确定要删除该表单打印模板吗?",
		onConfirm: function () {
			var params = {
				sid: sessionId,
				cmd: "com.actionsoft.apps.addons.formprint_delete_template",
				id: tplId
			};
			awsui.ajax.request({
				url: './jd', method: 'POST', data: params,
				success: function (r, options) {
					//关闭遮罩
					$.mask("close");
					$.simpleAlert("close");
					tabs_.closeTab(id);
					//显示模板列表
					$(".formprint-content-frm").remove();
					reloadFormPrintList();

					return true;
				}
			});
		}
	};
	$.confirm(options);
	return false;
}

function doSaveFormPrintTpl(formName) {
	var templateId = (new UUID()).createUUID("-").toLowerCase();
	var templateType = "1";
	var formId = document.frmMain.formDefId.value;
	var isActive = "1";
	var isDist = "1";//1 随应用分发 0 不随应用分发
	var params = {
		id: templateId,
		type: templateType,
		name: formName,
		formId: formId,
		appId: appId,
		isActive: isActive,
		isDistWithApp: isDist,
		relationApp: appId
	};
	var url = './jd?sid=' + sessionId + '&cmd=com.actionsoft.apps.addons.formprint_save_and_import_template';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			$.simpleAlert("保存成功", "ok", 2000);
			$("#formprint-add-dlg").dialog("close");
			//移除旧的
			$(".awsui-tabs-items").each(function(i,ele){
				var eachIndex = $(ele).attr("index");
				if(eachIndex.indexOf("formprint")>=0){
					$(ele).remove();
				}
			});
			$(".formprint-content-frm").remove();
			/*
			//添加新的
			var url = './w?sid=' + sessionId + '&cmd=com.actionsoft.apps.addons.formprint_design_template_page&id=' + templateId;
			formName = replaceHtml(formName);
			var setting = {
				close: true,
				item: {
					title: formName,
					index: "formprint_" + templateId
				}
			};
			var html = $("<iframe allowfullscreen='true' webkitallowfullscreen='true'  name='formprint_" + templateId + "' index='formprint_" + templateId + "' id='formprint_" + templateId + "' class='awsui-layout-iframe formprint-content-frm' frameborder=0 width=100% height=100% src='" + url + "'></iframe>").appendTo(tabs_.tabContentPanel);
			tabs_.addTab(setting);
			 */
			//显示模板列表
			reloadFormPrintList();
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}

function reloadFormPrintList(){
 	var appId = $("#appTypeSel").val();
	var url = './jd?sid=' + sessionId + '&cmd=com.actionsoft.apps.addons.formprint_get_template_list_for_desinger&t=' + Math.random();
	var params = {
		"formDefId": document.frmMain.formDefId.value,
		"appId": appId,
	};
	awsui.ajax.post(url, params, function (responseObject) {
		$.simpleAlert("close");
		$.mask("close");
		if (responseObject['result'] == 'ok') {
			templateList = responseObject["data"]["templateList"];
			renderFormPrintList("add");
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');

}

function renderFormPrintList(type){
	if (templateList.length > 0) {
		for (var i = 0; i < templateList.length; i++) {
			var info = templateList[i];
			var tplName = info["name"];
			tplName = replaceHtml(tplName);
			var tplId = info["id"];
			var waitUrl = "../commons/wait.htm";
			var url = './w?sid=' + sessionId + '&cmd=com.actionsoft.apps.addons.formprint_design_template_page&id=' + tplId;
			var closeFlag = true;
			if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
				closeFlag = false;
			}
			var setting = {
				close: closeFlag,
				item: {
					title: tplName,
					index: "formprint_" + tplId
				},
				onClick: function (obj) {
					formTabClickEvent(obj);

				},
				/*
				onCloseTab: function (obj) {
					//表单打印模板删除校验
					return removeFormPrintTpl(obj);
				}
				 */
			};
			var html = $("<iframe allowfullscreen='true' webkitallowfullscreen='true'  name='formprint_" + tplId + "' index='formprint_" + tplId + "' id='formprint_" + tplId + "' class='awsui-layout-iframe formprint-content-frm  formprintfrm' frameborder=0 width=100% height=100%  src='" + waitUrl + "' url='" + url + "'></iframe>").appendTo(tabs_.tabContentPanel);
			tabs_.addTab(setting);
		}

		if(type!=undefined && type=="add"){
			var firstIndex ='formprint_' + templateList[0]["id"] ;
			var url = $("#" +firstIndex).attr("url");
			$("#" + firstIndex).attr("src", url);
			tabs_.focusTab(firstIndex);
		}
	}
}

function registerFormPrintEvent() {
	if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
	}else{
		if (formPrintCanUseFlag) {
			//$(".awsui-tabs-items[index]:last").after("<span id='addFormPrintTab' class='addTabCls'><img id='addFormPrintTabImg' title='添加打印模板' src='../apps/_bpm.platform/img/model/form_designer/tabadd.png'>添加打印模板</span>");
			var title = "<span id='addFormPrintTab' class='addTabCls' style='padding-top:0px;'><i class='awsui-iconfont' style='font-size: 13px;padding-right: 2px;'>&#xe623;</i>添加打印模板</span>";
			var setting = {
				close: false,
				item: {
					title: title,
					index: "AWS_ADD_BTN_FORMPRINT"
				}, onClick: function (obj) {
					formTabClickEvent(obj);
				}
			};
			tabs_.addTab(setting);
		}
	}
	//表单打印模板
	if (relateFormPrint) {
		renderFormPrintList();//列表
	}
}

function addFormPrintTab() {
	//绑定页签添加事件
	$("#formTplName").val("");
	$("#formprint-add-dlg").dialog({
		title: "表单打印模板", model: true, draggable: true, width: 350, height: 170,
		buttons: [{
			text: "保存", cls: "blue", handler: function () {
				var tplFormName = $("#formTplName").val();
				if ($.trim(tplFormName) == "") {
					$.simpleAlert("模板名称不允许为空");
					return false;
				}
				doSaveFormPrintTpl(tplFormName);
			}
		},
			{
				text: "关闭", handler: function () {
					$("#formprint-add-dlg").dialog("close");
				}
			}
		]
	});
	$(".awsui-dialog .dlg-content").css("margin", "0px");
	$(".awsui-dialog .dlg-content").css("border", "none");
	$(".awsui-dialog .dlg-title").css("margin-bottom", "5px");
}

//转义字符，替换　
function replaceHtml(str) {
	//var RexStr = /\<|\>|\"|\'|\&/g  ; //emoji 需要显示所以去掉&
	var RexStr = /\<|\>|\"|\'/g;
	str = str.replace(RexStr, function (MatchStr) {
		switch (MatchStr) {
			case "<":
				return "&lt;";
				break;
			case ">":
				return "&gt;";
				break;
			case "\"":
				return "&quot;";
				break;
			case "'":
				return "&#39;";
				break;
			/*
		case "&":
				return "&amp;";
			break;
			*/
			default:
				break;
		}
	});
	return str;
}