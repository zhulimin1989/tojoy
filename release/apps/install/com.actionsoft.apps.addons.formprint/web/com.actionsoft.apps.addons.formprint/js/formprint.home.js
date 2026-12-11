var tplSize = 15;
var tplTotalSize = 0;
var startFlag = 0;
var isDistSw;
var importContent;
var importCustomOpinion;
var scrollTopNum = 0;
$(document).ready(function () {
	//工具条
	initToolBar();
	//加载列表数据
	getPrintTemplateData();
	$("#formTpl").check("check");
	chargeFormTpl("1");
	
	$(window).off("resize.printtpllist").on("resize.printtpllist", function () {
		resizePrintTplList();
	});
	isDistSw = $("#isDist").switchButton({
		showtextflag: true,//显示文字
		color: '#5FB878',//开背景色
		secondaryColor: '#f5f5f5',//关背景色
		jackColor: '#FFFFFF',//按钮色
		onColor: '#fff', //开字体颜色
		offColor: '#000',//关字体颜色
		ontext: "是",//开显示文字
		offtext: "否",//关显示文字
		swwidth: 70,//宽度
		swheight: 30,//高度
		fontSize: 13,//字体大小
		change: function () {
			$("#isDist").val($("#isDist").prop("checked"));
		}
	});
	
});

function chargeFormTpl(defaultVal) {
	if (defaultVal == "1") {
		$(".formTplCls").show();
		$(".customTplCls").hide();
	} else {
		$(".formTplCls").hide();
		$(".customTplCls").show();
	}
	$("input[name='templateTypeGroup']").on("ifChanged", function () {
		var selectVal = $(this).val();
		if (selectVal == "1") {
			$(".formTplCls").show();
			$(".customTplCls").hide();
		} else {
			$(".formTplCls").hide();
			$(".customTplCls").show();
		}
	});
}

function resizePrintTplList() {
	var jHeight = $(window).height() - $(".formprint-list-panel").offset().top;
	$(".formprint-list-panel").css("height", jHeight + "px");
	//size
	var rWidth = $(".awsui-public-box-main").width() - $(".awsui-public-box-left").width() - 10;
	$(".awsui-public-box-right").css("width", rWidth + "px");
}

function initAppList() {
	var sid = $("#sid").val();
	awsui.ajax.request({
		type: "POST",
		url: "./w?sid=" + sid + "&cmd=com.actionsoft.apps.addons.formprint_filter_app_list&appName=",
		data: '',
		dataType: "json",
		success: function (r) {
			var options = {
				placeholder: '请选择一个应用',
				data: r,
				allowClear: true,
				templateResult: formatState,
			};
			$("#appTypeSel").select2(options);
			$('#appTypeSel').on('select2:select', function (evt) {
				$("#appId").val(evt.params.data.id);
			});
		}
	});
}

function initRelationAppList() {
	var sid = $("#sid").val();
	awsui.ajax.request({
		type: "POST",
		url: "./w?sid=" + sid + "&cmd=com.actionsoft.apps.addons.formprint_relation_app_list&appName=",
		data: '',
		dataType: "json",
		success: function (r) {
			var options = {
				width: "100%",
				placeholder: '请选择一个应用',
				data: r,
				allowClear: true,
				templateResult: formatState,
			};
			$("#customAppId").select2(options);
		}
	});
}


function formatState(state) { // select2的前缀实现方法
	if (!state.id) {
		return state.text;
	}
	var $state = $(
		'<span>' + state.imgs + state.text + '</span>'
	);
	return $state;
};




function initToolBar() {

	$(".checkallchk").check();
	//$(".checkallchk").check("option", "checked", false);
	$("input[name=checkallchk]").on("ifChanged", function () {
		var obj = $(this).parents(".formprint-content");
		if ($(this).prop("checked")) {
			$(obj).find(".eachcheck").check("option", "checked", true);
		} else {
			$(obj).find(".eachcheck").check("option", "checked", false);
		}
	});

	//新建
	$(".newprintbtn").off("click").on("click", function () {
		showPrintFormDialog("0");
	});
	//刷新
	$(".refreshPrintTplBtn").off("click").on("click", function () {
		scrollTopNum = 0;
		refreshPrintTplList("refresh");
		//全选选中要取消
		$(".checkallchk").check("option", "checked", false);
	});
	//工具条上的删除
	$(".mutiDeletePrintBtn").off("click").on("click", function () {
		printTpMutiDelete();
	});
	//另存为
	$(".saveAsBtn").off("click").on("click", function () {
		var selectItems = getSelectPrintTplItems();
		if (selectItems.length == 0 || selectItems.length > 1) {
			$.simpleAlert("请选择一条记录", 'info');
			return false;
		} else {
			var rowid = selectItems[0].toString();
			showSaveAsTemplateDlg(rowid);
		}
	});
	//导出
	$(".exportPrintTplBtn").off("click").on("click", function () {
		var selectItems = getSelectPrintTplItems();
		var selectNames = getSelectPrintTplNameItems();
		if (selectItems.length == 0) {
			$.simpleAlert("请选择您要导出的模板", 'info');
			return false;
		} else {
			var rowid = selectItems[0].toString();
			var templates = selectItems.toString();
			if (selectItems.length > 1) {
				var fileName = "表单打印模板文件" + selectItems.length + "个";
				//fileName = encodeURI(fileName);
				mutiDownloadForPrintTpl(templates, fileName);
			} else {
				singleDownloadForPrintTpl(rowid);
			}
		}
	});
	//导入 注册上传文件  0新建  1 导入 2 修改  3 另存为 4详情
	var sid = $("#sid").val();
	var appId = "com.actionsoft.apps.addons.formprint";
	var repositoryName = "!myfile";
	var templateId = getUUID();
	var groupValue = templateId;
	var fileValue = templateId;
	var sizeLimit = 5;
	try {
		sizeLimit = parseInt(fileMaxSize);
	} catch (e) {
		sizeLimit = 5;
	}
	$(".importPrintTplBtn").upfile({
		sid: sid,
		appId: appId,
		repositoryName: repositoryName,
		groupValue: groupValue,
		fileValue: fileValue,
		filesToFilter: [["JSON (*.json)", "*.json"]],
		numLimit: 1,
		sizeLimit: sizeLimit * 1024 * 1024,
		done: function (e, data) {
			if (data.result.data.result == "error") {
				$.simpleAlert(data.result.data.msg, data.result.data.result);
			} else {
				$.each(data.result, function (index, dom) {
					if (index == "data") {
						var templateInfo = dom["data"]["attrs"]["templateInfo"];
						templateInfo = decodeURIComponent(templateInfo);
						templateInfo = JSON.parse(templateInfo);
						renderUpdateTemplateInfoForImport(templateInfo,"1");
						showPrintFormDialog("1");
					}
				});
			}
		}
	});
	//检索区域appid
	initAppList();
	$('#appTypeSel').on("change", function () {
		searchPrintTpl();
	});
	$("#searchValue").css("margin-top", "12px").css("height", "24px").css("line-height", "24px");
	$("#searchValue").buttonedit({
		onClick: searchPrintTpl,
		width: 150
	});
	/*
	$('#searchValue').on('blur', function () {
		$("#searchValue").off("input");
	});
	*/
	$('#searchValue').on('focus', function () {
		//外层加focus解决ie中input事件初始化自动执行的问题
		$("#searchValue").off("input").on("input", function () {
			searchPrintTpl();
		});
	});
	// 页面列表区域宽高
	resizePrintTplList();
}

function singleDownloadForPrintTpl(templateId) {
	var appId = "com.actionsoft.apps.addons.formprint";
	var params = {
		'repositoryName': '!myfile',
		'groupValue': 'tmp',
		'fileValue': templateId,
		'fileName': templateId + '.json',
		'appId': appId
	};
	var sid = $("#sid").val();
	//window.location.href = './df?sid=' + sid + '&' + $.param(params);
	var downLoadUrl = './df?sid=' + sid + '&' + $.param(params);
	if (downLoadUrl.indexOf("./df") == 0) {
		downLoadUrl += "&isInline=false&attachment=true";
		$("#DWdownFileFrame").attr("src", downLoadUrl);
	}
	
}

function mutiDownloadForPrintTpl(templateIds, fileName) {
	//fileName = encodeURI(fileName);
	var appId = "com.actionsoft.apps.addons.formprint";
	var params = {
		'repositoryName': '!myfile',
		'groupValue': 'tmp',
		'fileValue': templateIds,
		'fileName': fileName + ".zip",
		'appId': appId
	};
	var sid = $("#sid").val();
	var downLoadUrl = './df?sid=' + sid + '&' + $.param(params);
	if (downLoadUrl.indexOf("./df") == 0) {
		downLoadUrl += "&isInline=false&attachment=true";
		$("#DWdownFileFrame").attr("src", downLoadUrl);
	}
	//window.location.href = './df?sid=' + sid + '&' + $.param(params);
}

function searchPrintTpl() {
	$(".formprint-list-panel").empty();
	startFlag = 0;
	getPrintTemplateData();
}

/**
 *
 * 根据数据渲染表单
 * @param templateInfo
 */
function renderUpdateTemplateInfoForImport(templateInfo,opType,relateFormPrint) {
	var id = templateInfo["id"];
	var templateName = templateInfo["name"];
	var type = templateInfo["type"];
	var appId = templateInfo["appId"];
	var formId = templateInfo["formId"];
	var formName = templateInfo["formName"];
	var isActive = templateInfo["isActive"];
	$("#templateId").val(id);
	if(opType=="3"){
		//另存为
		$("#templateName").val("");
	} else if (opType == "1") {
		//import
		importContent = templateInfo["tplContent"];
		importCustomOpinion = templateInfo["customOpinion"];
		$("#templateName").val(templateName);
	}else{
		$("#templateName").val(templateName);
	}

	$("#isActive").val(isActive);
	if (type == "1") {
		$("#formTpl").check("check");
	} else {
		$("#customTpl").check("check");
	}
	$('#bindReportName').val(formName);
	$('#formAppId').val(appId);
	$('#formModelId').val(formId);
	$('#customAppId').val(appId).trigger("change");
	var isDist = templateInfo.isDistWithApp;
	var relationApp = templateInfo.relationApp;
	if (isDist == "1") {
		isDistSw.changeStatus(true);
	} else {
		isDistSw.changeStatus(false);
	}
	chargeFormTpl(type);

	if(!relateFormPrint){
		//是否加提示

	}
}

/**
 * 另存为
 * @param id
 */
function showSaveAsTemplateDlg(id) {
	showPrintFormDialog("3", id);
}

/**
 * @param {Object} type  0新建  1 导入 2 修改  3 另存为 4详情
 */
function getPrintTemplateInfo(type, id) {
	var params = {
		id: id
	};
	var sid = $("#sid").val();
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.formprint_get_template_info';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			var templateInfo = responseObject["data"]["templateInfo"];
			var relateFormPrint = responseObject["data"]["relateFormPrint"];
			if (type == "2") {
				//修改时
				renderUpdateTemplateInfoForImport(templateInfo,type,relateFormPrint);
			} else if (type == "4") {
				//详情
			} else if (type == "3") {
				//另存为
				renderUpdateTemplateInfoForImport(templateInfo,type,relateFormPrint);
			}
		} else {
			$("#formPrint-add-dlg .button").attr("disabled", true);
			$("#formPrint-add-dlg .button").addClass("disable");
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}

/**
 * formFlag   0新建  1 导入 2 修改  3 另存为 4详情
 */
function showPrintFormDialog(formFlag, tplId) {
	//自定义模板 关联app的初始化
	initRelationAppList();
	var btnOk = "保存";
	var btnCancel = "关闭";
	var title = "新建";
	if (formFlag == "0") {
		//新建
		resetSaveForm();
	} else if (formFlag == "1") {
		//导入
		title = "导入";
		btnOk = "导入";
		btnCancel = "取消";
	} else if (formFlag == "2") {
		//修改
		title = "修改";
		getPrintTemplateInfo(formFlag, tplId);
	} else if (formFlag == "3") {
		//另存为
		title = "另存为";
		$("#oldFormTplId").val(tplId);
		getPrintTemplateInfo(formFlag, tplId);
	}
	$("#formFlag").val(formFlag);
	
	
	$("#formPrint-add-dlg").dialog({
		title: title, model: true, draggable: true, width: 550, height: 270,
		buttons: [{
			text: btnOk, cls: "blue", handler: function () {
				savePrintTpl();
			}
		},
			{
				text: btnCancel, handler: function () {
					$("#formPrint-add-dlg").dialog("close");
				}
			}
		]
	});
	$(".awsui-dialog .dlg-content").css("margin", "0px");
	$(".awsui-dialog .dlg-content").css("border", "none");
	$(".awsui-dialog .dlg-title").css("margin-bottom", "5px");
}

/**
 * 重置表单
 */
function resetSaveForm() {
	$("#formTpl").check("check");//重置类型
	chargeFormTpl("1");
	$("#templateName").val("");//重置模板名称
	$('#bindReportName').val("");
	$('#formAppId').val("");
	$('#formModelId').val("");
	$('#customAppId').empty();
	$('#customAppId').val("").trigger("change");
	isDistSw.changeStatus(true);
}

/*
 * 保存模板数据
 */
function savePrintTpl() {
	//0新建  1 导入 2 修改  3 另存为 4详情
	var oldFormTplId ="";
	var formFlag = $("#formFlag").val();
	var templateId;
	var appId;
	if (formFlag == "1" || formFlag == "2") {
		//导入和修改时使用旧id
		templateId = $("#templateId").val();
	} else if(formFlag == "3"){
		//另存为
		//新建和另存为使用新id
		templateId = getUUID();
		oldFormTplId = $("#oldFormTplId").val();
	}else {
		//新建和另存为使用新id
		templateId = getUUID();
	}
	var templateType = 1;
	if ($("#formTpl").prop("checked")) {
		templateType = 1;
	}
	if ($("#customTpl").prop("checked")) {
		templateType = 2;
	}
	var isActive = $("#isActive").val();
	//是否随应用分发
	var isDist = $("#isDist").prop("checked");
	if (isDist) {
		isDist = "1";
	} else {
		isDist = "0";
	}
	
	//1 表单模板  2自定义模板
	if (templateType == "1") {
		var formId = $("#formModelId").val();
		if ($.trim(formId) == "") {
			$.simpleAlert("请选择关联表单");
			return false;
		}
		appId = $("#formAppId").val();
		if ($.trim(appId) == "") {
			$.simpleAlert("未正常关联应用");
			return false;
		}
	} else {
		appId = $("#customAppId").val();
		if ($.trim(appId) == "") {
			$.simpleAlert("请选择关联应用");
			return false;
		}
	}
	var templateName = $("#templateName").val();
	templateName = $.trim(templateName);
	if ($.trim(templateName) == "") {
		$.simpleAlert("模板名称不允许为空");
		return false;
	}
	
	var params = {
		oldFormTplId:oldFormTplId,
		id: templateId,
		type: templateType,
		name: templateName,
		formId: formId,
		appId: appId,
		isActive: isActive,
		isDistWithApp: isDist,
		relationApp: appId,
		content: importContent,
		customOpinion: importCustomOpinion
	};
	var sid = $("#sid").val();
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.formprint_save_and_import_template';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			var isAppVisible = responseObject["data"]["isAppVisible"];
			$("#formPrint-add-dlg").dialog("close");
			//$.simpleAlert("保存成功", "ok");
			var msg = "保存成功";
			var time = 2000;
			if (formFlag == "2") {
				//修改
				msg = "修改成功";
				scrollTopNum = $(".formprint-list-panel").scrollTop();
			}
			if (formFlag == "1") {
				//import
				if(isAppVisible  || isAppVisible=="true"){
					msg = "导入成功";
				}else{
					time = 5000;
					msg = "导入成功，如列表不显示该模板，请检查对应应用是否有开发和管理权限";
				}
				
				importContent = "";
				importCustomOpinion = "";
				scrollTopNum = 0;
			}
			if (formFlag == "3") {
				//另存为
				scrollTopNum = 0;
			}
			$.simpleAlert(msg, "ok", time, {
				callback: function () {
					//发送关联应用的请求
					//saveRequire(appId);
					refreshPrintTplList();
					initAppList();//app选择的select也要更新下
				}
			});
			
		} else {
			importContent = "";
			importCustomOpinion = "";
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}

//关联应用
function saveRequire(appId) {
	var params = {
		appId: appId
	};
	var sid = $("#sid").val();
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.formprint_save_require';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			$.simpleAlert("关联成功", "ok", 2000);
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}

function refreshPrintTplList(refreshFlag) {
	//刷新后隐藏删除按钮
	$(".showoncheckcls").css("display", "none");
	
	$(".formprint-list-panel").empty();
	startFlag = 0;
	getPrintTemplateData(refreshFlag);
}

function getPrintTemplateData(refreshFlag) {
	//ajax
	$.simpleAlert("正在加载，请稍候...", "loading", 2000);
	var sid = $("#sid").val();
	var searchValue = $("#searchValue").val();
	var appId = $("#appTypeSel").val();
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.formprint_get_template_list&t=' + Math.random();
	var params = {
		"searchValue": searchValue,
		"appId": appId,
		"start": startFlag,
		"size": tplSize
	};
	awsui.ajax.post(url, params, function (responseObject) {
		$.simpleAlert("close");
		$.mask("close");
		if (responseObject['result'] == 'ok') {
			var templateList = responseObject["data"]["templateList"];
			tplTotalSize = responseObject["data"]["counts"];
			if (templateList.length > 0) {
				renderPrintTplListElement(templateList, startFlag);
			} else {
				if ($(".formprint-list-panel").find(".each-tpl-data-row").length > 0) {
					$(".formprint-list-panel").find(".tpllist_load_more").unbind("mouseenter");
					var loadMoreHtml = "<div class='tpllist_load_more'>已显示全部</div>";
					$(".formprint-list-panel").append(loadMoreHtml);
				} else {
					formPrintNoData();
				}
			}
			if (refreshFlag != undefined && refreshFlag != null && refreshFlag != "") {
				$.simpleAlert('已刷新', "info", 1000);
			}
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}

function formPrintNoData() {
	var jHeight = $(window).height() - $(".formprint-list-panel").offset().top;
	$(".formprint-list-panel").css("height", jHeight + "px");
	$(".formprint-list-panel").empty();
	var nodatahtml = "";
	nodatahtml += '<div class="awsui-message-page">';
	nodatahtml += '<div class="content">';
	nodatahtml += '<span class="icon" message-type="no_content"></span>';
	nodatahtml += '<span class="title">暂无模板</span>';
	nodatahtml += '</div>';
	nodatahtml += '</div>';
	$(".formprint-list-panel").append(nodatahtml);
	awsuiMessagePage();
}

function renderPrintTplListElement(templateList, startFlag) {
	var html = "";
	html += '';
	if (templateList.length > 0) {
		for (var i = 0; i < templateList.length; i++) {
			var info = templateList[i];
			var id = info.id;
			var name = info.name;
			name = replaceHtml(name);
			var appId = info.appId;
			var appName = info.appName;
			var updateDate = info.updateTime;
			var desc = info.desc;
			var isActive = info.isActive;
			var isManaged = info.isManaged;
			//var managedCheckEdit = info.managedCheckEdit;
			var ioc = "&#xe7b1;";
			var switcheryHtml = '<input type="checkbox" class="isActive eachSwitcheryForTpl" id="switchery_' + id + '" isactive="' + isActive + '" rowid="' + id + '"/>';
			if (isManaged) {
				switcheryHtml = '<input type="checkbox" class="isActive eachSwitcheryForTpl" id="switchery_' + id + '" isactive="' + isActive + '" rowid="' + id + '" disabled/>';
			}
			html += '<div class="awsui-layout-box awsui-public-box printtpl-item-box each-tpl-data-row"    rowid="' + id + '">';
			html += '	<div class="awsui-public-box-main">';
			html += '		<div class="awsui-public-box-left">';
			html += '			<div class="checkbox-panel">';
			html += '			<input type="checkbox" rowid="' + id + '" id="eachcheck_' + i + '" name="eachcheck" class="eachcheck"/>';
			html += '			</div>';
			html += '			<i class="awsui-iconfont awsui-public-box-icon printboxicon">' + ioc + '</i>';
			html += '		</div>';
			html += '		<div class="awsui-public-box-right">';
			html += '		 <div class="awsui-public-box-line1">';
			html += '		 	<div class="awsui-public-box-line1-title">' + name + '</div>';
			html += '		 	<div class="awsui-public-box-line1-toolbar">';
			if (isActive == "1") {
				html += '			<div class="switchery-panel" awsui-qtip="点击更改模板为无效状态">' + switcheryHtml + '</div>';
			} else {
				html += '			<div class="switchery-panel" awsui-qtip="点击更改模板为有效状态">' + switcheryHtml + '</div>';
			}
			html += '			<div class="tpldeletepanel hovershow" rowid="' + id + '" ><i class="awsui-iconfont tpldeletebtn">&#58918;</i></div>';
			html += '			<div class="tpleditpanel hovershow" rowid="' + id + '" ><i class="awsui-iconfont tpleditbtn">&#xe64c;</i></div>';
			html += '		 	</div>';
			html += '		 </div>';
			html += '		 <div class="awsui-public-box-line2">' + id + '</div>';
			//html += '		 <div class="awsui-public-box-line3">' + desc + '</div>';
			html += '		 <div class="awsui-public-box-line4">' + appName + '(' + appId + ')&nbsp; &nbsp;最后修改日期 : ' + updateDate + '</div>';
			html += '		</div>';
			html += '	</div>';
			html += '</div>';
		}
	}
	//$(".formprint-list-panel").append(html);
	if (tplTotalSize <= tplSize) {
		$(".formprint-list-panel").append(html);
		var loadMoreHtml = $("<div class='tpllist_showall_cls'>已显示全部</div>");
		$(".formprint-list-panel").append(loadMoreHtml);
		registerPrintTplListEvent();
		return false;
	}
	//加载更多处理
	if ($(".tpllist_load_more").length > 0) {
		$(".formprint-list-panel").find(".tpllist_load_more").before(html);
		if (templateList.length >= tplSize) {
			$(".formprint-list-panel").find(".tpllist_load_more").html("加载更多");
			registerPrintTplMouseEnterEvent();
		} else {
			$(".formprint-list-panel").find(".tpllist_load_more").unbind("mouseenter");
			$(".formprint-list-panel").find(".tpllist_load_more").addClass("tpllist_showall_cls").html("已显示全部");
			$(".formprint-list-panel").find(".tpllist_showall_cls").removeClass("tpllist_load_more");
		}
	} else {
		$(".formprint-list-panel").append(html);
		if (templateList.length < tplSize) {
			var loadMoreHtml = $("<div class='tpllist_showall_cls'>已显示全部</div>");
			$(".formprint-list-panel").append(loadMoreHtml);
		}
	}
	if (tplTotalSize > tplSize && (startFlag == undefined || startFlag == "" || parseInt(startFlag) == 0)) {
		var loadMoreHtml = $("<div class='tpllist_load_more'>加载更多</div>");
		$(".formprint-list-panel").append(loadMoreHtml);
		registerPrintTplMouseEnterEvent();
	}
	//注册列表事件
	registerPrintTplListEvent();
	if (scrollTopNum > 0) {
		//$(".formprint-list-panel").scrollTop(scrollTopNum);
	}
}

function registerPrintTplMouseEnterEvent() {
	$(".tpllist_load_more").mouseenter(function () {
		//hover时loading效果
		$(".tpllist_load_more").html("<img src='../commons/img/waiting.gif' style='width:24px;'>");
		setTimeout(function () {
			if (startFlag == "") {
				startFlag = 0;
			}
			startFlag = parseInt(startFlag) + tplSize;
			getPrintTemplateData();
		}, 1000);
	}).mouseleave(function () {
		//hover时loading效果
		$(".formprint-list-panel").find(".tpllist_load_more").unbind("mouseenter");
	});
}

function registerPrintTplListEvent() {
	//渲染switchbutton
	$('.eachSwitcheryForTpl').each(function (i, ele) {
		var isActiveSw = $(this).switchButton({
			showtextflag: false,//显示文字
			color: '#5FB878',//开背景色
			secondaryColor: '#f5f5f5',//关背景色
			jackColor: '#FFFFFF',//按钮色
			onColor: '#fff', //开字体颜色
			offColor: '#000',//关字体颜色
			swwidth: 40,//宽度
			swheight: 14,//高度
			fontSize: 13,//字体大小
			change: function () {
				//更改开关状态
				var tplid = $(ele).attr("rowid");
				var isActive = $(ele).prop("checked");
				if (isActive) {
					isActive = "1";
				} else {
					isActive = "2";
				}

				changeIsActive(tplid, isActive);
			}
		});
		var isActive = $(ele).attr('isactive');
		if (isActiveSw != undefined && isActive == "1") {
			isActiveSw.changeStatus(true);
		} else if (isActiveSw != undefined && isActive == "2") {
			isActiveSw.changeStatus(false);
		}
	});
	//hover show
	$(".printtpl-item-box").mouseenter(function () {
		$(this).find(".hovershow").css("display", "inline-block");
	}).mouseleave(function () {
		$(this).find(".hovershow").css("display", "none");
	});
	//size
	var rWidth = $(".awsui-public-box-main").width() - $(".awsui-public-box-left").width() - 5;
	$(".awsui-public-box-right").css("width", rWidth + "px");
	$(".eachcheck").check();
	$(".eachcheck").on("ifChanged", function () {
		var selectItems = getSelectPrintTplItems();
		if (selectItems.length != 0) {
			$(".showoncheckcls").css("display", "inline-block");
		} else {
			$(".showoncheckcls").css("display", "none");
		}
	});
	$(".printtpl-item-box").off("click").on("click", function (e) {
		var tplId = $(this).attr("rowid");
		openTplPage(tplId);
		stopPropagationForformPrint(e);
		return false;
	});
	$(".tpldeletebtn").off("click").on("click", function (e) {
		var tplId = $(this).parent().attr("rowid");
		printTplDelete(tplId);
		stopPropagationForformPrint(e);
		return false;
	});
	$(".tpleditbtn").off("click").on("click", function (e) {
		var tplId = $(this).parent().attr("rowid");
		printTplEdit(tplId);
		stopPropagationForformPrint(e);
		return false;
	});
	$(".switchery-panel,.awsui-public-box-line2,.tpldeletepanel,.tpleditpanel").off("click").on("click", function (e) {
		stopPropagationForformPrint(e);
		return false;
	});
}

function changeIsActive(tplId, isActive) {
	//ajax请求去后台更改isActive值
	var sid = $("#sid").val();
	var params = {
		id: tplId,
		isActive: isActive
	};
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.formprint_change_isactive';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			//$.simpleAlert("更新成功", 'ok');
			$.simpleAlert("更新成功", "ok", {
				callback: function () {
					//scrollTopNum = $(".formprint-list-panel").scrollTop();
					refreshPrintTplList();
 				}
			});
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
	return false;
}

/**
 * 编辑
 * @param tplId
 */
function printTplEdit(tplId) {
	showPrintFormDialog("2", tplId);
}

/**
 * 单个删除
 * @param tplId
 * @returns {boolean}
 */
function printTplDelete(tplId) {
	var options = {
		title: "提示", content: "您确定要删除该模板吗？<br/>该操作不可恢复",
		onConfirm: function () {
			deletePrintTpl("2", tplId);
		}
	};
	$.confirm(options);
	return false;
}

/**
 * 批量删除
 * @returns {boolean}
 */
function printTpMutiDelete() {
	var options = {
		title: "提示", content: "您确定要删除选中的模板吗？<br/>该操作不可恢复",
		onConfirm: function () {
			var selectItems = getSelectPrintTplItems();
			if (selectItems.length == 0) {
				$.simpleAlert("请选择记录", 'info');
				return false;
			}
			deletePrintTpl("1", selectItems.toString());
		}
	};
	$.confirm(options);
	return false;
}

/**
 * 执行删除
 * @param isMuti
 * @param ids
 * @returns {boolean}
 */
function deletePrintTpl(isMuti, ids) {
	var sid = $("#sid").val();
	var params = {
		id: ids
	};
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.formprint_delete_template';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			$.simpleAlert("删除成功", 'ok', 2000, {
				model: true, callback: function () {
					if (isMuti == "1") {
						$(".mutiDeletePrintBtn").hide();//隐藏删除按钮
					}
					//scrollTopNum = $(".formprint-list-panel").scrollTop();
					$(".formprint-list-panel").empty();
					getPrintTemplateData();
					$("#appTypeSel").empty();
					initAppList();//app选择的select也要更新下
				}
			});
			$(".checkallchk").check("option", "checked", false);
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
	return false;
}

function stopPropagationForformPrint(event) {
	event.stopPropagation();
}

function openTplPage(templateId) {
	var sid = $("#sid").val();
	var url = './w?sid=' + sid + '&cmd=com.actionsoft.apps.addons.formprint_design_template_page&id=' + templateId;
	window.open(url);
}

//获取选中的记录
function getSelectPrintTplItems() {
	var selectedItems = [];
	$('.eachcheck').each(function () {
		if ($(this).prop('checked')) {
			selectedItems.push($(this).attr('rowid'));
		}
	});
	return selectedItems;
}

//获取选中的记录
function getSelectPrintTplItems() {
	var selectedItems = [];
	$('.eachcheck').each(function () {
		if ($(this).prop('checked')) {
			selectedItems.push($(this).attr('rowid'));
		}
	});
	return selectedItems;
}

//获取选中的记录
function getSelectPrintTplNameItems() {
	var selectedItems = [];
	$('.eachcheck').each(function () {
		if ($(this).prop('checked')) {
			//selectedItems.push($(this).attr('tplname'));
			var tplname = $(this).parents(".each-tpl-data-row").find(".awsui-public-box-line1-title").html();
			selectedItems.push(tplname);
		}
	});
	return selectedItems;
}

var formDlg;
function openForms(obj) {
	/*
		$('#formLibraryDialog').dialog({
			height: 360,
			buttons: buttons,
			onClose: function () {
			}
		});
		frmMain.cmd.value = 'com.actionsoft.apps.addons.formprint_select_form_page';
		frmMain.target = "formLibraryFrame";
		frmMain.submit();
		*/
	var sid = $("#sid").val();
	var url = encodeURI("./w?sid=" + sid + "&cmd=com.actionsoft.apps.addons.formprint_select_form_page");
	formDlg = FrmDialog.open({
		width: 500, height: 360, title: "表单库",
		url: url,
		id: "formLibraryDialog",
		buttons: [{
			text: "清空",
			cls: "red",
			handler: function () {
				$('#bindReportName').val("");
				$('#formModelId').val("");
				$('#formprint-selbut').val("绑定表单");
				formDlg.close();
			}
		}, {
			text: "确定",
			cls: "blue",
			handler: function () {
				var node = document.getElementById("id-awsui-win-frm-2013-frmformLibraryDialog").contentWindow.tree
					.getSelectedNode();
				if (!node || !node.formId) {
					//$.simpleAlert("[" + "关联表单" + "]" + "不允许为空", "info", 2000);
					$.simpleAlert("请选择表单", "info", 2000);
					return false;
				}
				$('#formAppId').val(node.appId);
				$('#bindReportName').val(node.name);
				$('#formModelId').val(node.formId);
				$('#formprint-selbut').val("编辑表单");
				formDlg.close();
			}
		}
		],
		data: {}
	});
}