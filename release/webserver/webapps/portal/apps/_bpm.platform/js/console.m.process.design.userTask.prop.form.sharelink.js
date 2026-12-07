$(document).ready(function () {
	initSwitchBtn();
	initAcTypeDownSelectBtns();
	initItemClickEvent();
	initBoItems();
});

function initBoItems() {
	var ShareLinkFieldsSecurityTable = $("#ShareLinkFieldsSecurityTable");
	var tbody = ShareLinkFieldsSecurityTable.find("tbody");
	tbody.empty();
	var boItems = parse2JSONById("sharelink_bo_data");
	if(boItems!=""){
		for(var i=0;i<boItems.length;i++){
			var boModel = boItems[i];//表头
			var boId = boModel.id;
			var boName = boModel.text;
			var tr = $('<tr class="botr"></tr>');
			var tdBoName = $('<td class="TitleColor"><b class="boInfo" boId="'+boId+'">'+boName+'</b></td>');
			var tdAllIsDisplayCheck = $('<td class="TitleColor txtCenter"><p><input name="shareLinkField" class="awsui-checkbox allHiddenCk" id="fieldIsDisplay_'+boId+'" group="allHidden'+boId+'" value="" type="checkbox"/><label class="awsui-checkbox-label">全选</label></p></td>');
			var tdAllIsReadCheck = $('<td class="TitleColor txtCenter"><p><input name="shareLinkField" class="awsui-checkbox allReadOnlyCk" id="fieldIsRead_'+boId+'" group="allReadOnly'+boId+'" value="" type="checkbox"/><label class="awsui-checkbox-label">全选</label></p></td>');
			//var tdEmp = $('<td class="TitleColor"></td>');
			tr.append(tdBoName).append(tdAllIsDisplayCheck).append(tdAllIsReadCheck);//.append(tdEmp);
			tbody.append(tr);
			tdAllIsDisplayCheck.check(boModel.isDisplay?"check":"uncheck");
			tdAllIsReadCheck.check( boModel.isMultify?"check":"uncheck");
			//字段
			var fields = boModel.fields;
			if (fields!=null && fields.length>0){
				for(var j=0;j<fields.length;j++){
					var field = fields[j];
					var fId = field.id;
					var fName = field.text;
					
					var ftr = $('<tr class="fieldtr" boId="'+boId+'"></tr>');
					var fNameTd = $('<td><p class="fieldId">'+fId+'</p><p class="fieldTitle">'+fName+'</p></td>');
					var fIsDisplayTd = $('<td class="txtCenter"><p><input name="shareLinkField" class="awsui-checkbox fieldHiddenCk" id="fieldIsDisplay_'+fId+'" group="allHidden'+boId+'" value="" type="checkbox"/><label class="awsui-checkbox-label">隐藏</label></p></td>');
					var fIsReadTd = $('<td class="txtCenter"><p><input name="shareLinkField" class="awsui-checkbox fieldReadOnlyCk" id="fieldIsRead_'+fId+'" group="allReadOnly'+boId+'" value="" type="checkbox"/><label class="awsui-checkbox-label">只读</label></p></td>');
				//	var fACTd = $('<td class="txtCenter"><i id="img_'+j+'" class="awsui-iconfont noAC" title="未授予身份访问权限">&#xe6d5;</i><i id="img_'+j+'" class="awsui-iconfont openAC">&#xe74c;</i></td>');
					
					ftr.append(fNameTd).append(fIsDisplayTd).append(fIsReadTd);//.append(fACTd);
					tbody.append(ftr);
					fIsDisplayTd.check(field.isDisplay?"check":"uncheck");
					fIsReadTd.check( field.isMultify?"check":"uncheck");
				}
			}
		}
	}
	$(".awsui-checkbox").check();
	
	checkAll();
}

//item点击事件
function initItemClickEvent() {
	consolePropertiesListClickEvent.init("#shareLinkDialog_content");
}

function initSwitchBtn() {
	acTypeSubmitDataSwBtn();
	acTypeQueryDataSwBtn();
	acTypeFormDataSwBtn();
}

//item绑定switch对象
function itemBindSwitchName(id, isCheck) {
	var item = $(".console-item[itemname=" + id + "]");
	item.attr("checkBoxId", id);
	//改变title字体颜色,选中样式console-txt-open
	var consoleOptTitle = item.find(".console-opt-title");
	var consoleOptDesc = item.find(".console-type");
	if (isCheck) {
		consoleOptTitle.addClass("console-txt-open");
		consoleOptDesc.removeClass("console-desc-close");
	} else {
		consoleOptTitle.removeClass("console-txt-open");
		consoleOptDesc.addClass("console-desc-close");
	}
}
//外链填单SW
function acTypeSubmitDataSwBtn() {
	var acTypeSubmitDataOpt = getConsolePropertiesListSWStyle(function () {
		isShowACPanel("SubmitData");
		isShowShareLinkFieldsSecurityTable();
	});
	var acTypeSubmitDataCheckboxSwBtn = $("#acTypeSubmitDataCheckbox").switchButton(acTypeSubmitDataOpt);
	if (typeof (acTypeSubmitDataCheckboxSwBtn) != "undefined")
		acTypeSubmitDataCheckboxSwBtn.changeStatus(isSubmitAC);
	
	isShowACPanel("SubmitData");
	itemBindSwitchName("acTypeSubmitDataCheckbox", isSubmitAC);
	isShowShareLinkFieldsSecurityTable();
}
//外链查询SW
function acTypeQueryDataSwBtn() {
	var acTypeQueryDataOpt = getConsolePropertiesListSWStyle(function () {
		isShowACPanel("QueryData");
	});
	var acTypeQueryDataCheckboxSwBtn = $("#acTypeQueryDataCheckbox").switchButton(acTypeQueryDataOpt);
	if (typeof (acTypeQueryDataCheckboxSwBtn) != "undefined")
		acTypeQueryDataCheckboxSwBtn.changeStatus(isQueryAC);
	
	isShowACPanel("QueryData");
	itemBindSwitchName("acTypeQueryDataCheckbox", isQueryAC);
}
//外链分享SW
function acTypeFormDataSwBtn() {
	var acTypeFormDataOpt = getConsolePropertiesListSWStyle(function () {
		isShowACPanel("FormData");
		isShowShareLinkFieldsSecurityTable();
	});
	var acTypeFormDataCheckboxSwBtn = $("#acTypeFormDataCheckbox").switchButton(acTypeFormDataOpt);
	if (typeof (acTypeFormDataCheckboxSwBtn) != "undefined")
		acTypeFormDataCheckboxSwBtn.changeStatus(isFormAC);
	
	isShowACPanel("FormData");
	itemBindSwitchName("acTypeFormDataCheckbox", isFormAC);
	isShowShareLinkFieldsSecurityTable();
}

/**
 * 是否显示授权按钮。开关开启显示AC授权按钮，否则不显示
 * @param id 外链类型：SubmitData、QueryData、FormData
 */
function isShowACPanel(id) {
	if ($("#acType"+id+"Checkbox").prop("checked") == true) {
		$("#acType"+id+"Panel").show();
	} else {
		$("#acType"+id+"Panel").hide();
	}
}

/**
 * 如果“外链填单”、“外链分享”开启，此处显示字段设置
 */
function isShowShareLinkFieldsSecurityTable() {
	if ($("#acTypeSubmitDataCheckbox").prop("checked") == true ||$("#acTypeFormDataCheckbox").prop("checked") == true) {
		$("#ShareLinkFieldsSecurityTable").show();
	} else {
		$("#ShareLinkFieldsSecurityTable").hide();
	}
}
/**
 * 外链填单downSelect按钮组
 */
function initAcTypeDownSelectBtns() {
	renderACDownSelect("SubmitData","platform.shareLinkSubmit");
	renderACDownSelect("QueryData","platform.shareLinkQuery");
	renderACDownSelect("FormData","platform.shareLinkForm");
}

function renderACDownSelect(id,resourceType) {
	var acBtnName = '<i3 id="greenBallImg'+id+'" class="awsui-iconfont" style="top: 0px;color:#ffffff;cursor:pointer;display:none;" onclick="openAc(\''+id+'\',\'' + formDefId + '\',\''+resourceType+'\');"  awsui-qtip="可授予访问权限">&#58894;</i3>'
		+ '<i3 id="grayBallHref'+id+'" class="awsui-iconfont" style="top: 0px;color:#a8a8a8;cursor:default;display:none;" awsui-qtip="未保存不能授予访问权限">&#58894;</i3>'
		+ '<i3 id="yellowBallImg'+id+'" class="awsui-iconfont" style="top: 0px;color:#008ED5;cursor:pointer;display:none;" onclick="openAc(\''+id+'\',\'' + formDefId + '\',\''+resourceType+'\');"  awsui-qtip="已授予访问权限">&#58894;</i3>';
	var option = [{
		btnId: "acType"+id+"Btn",
		type: "html",
		active: true,
		backgroundColor: "#FFB800",
		color: "#634700",
		name: "未设置访问者"
	}, {
		btnId: id+"ACFont",
		type: "html",
		active: true,
		backgroundColor: "#FFB800",
		name: acBtnName
	}];
	$("#acType"+id+"Panel").downSelect(option);
	$("#acType"+id+"Btn").find("span").css("cursor", "default");
	setAccessSecurityAjax(id,resourceType);
}
//数据访问策略 图片控制
function setAccessSecurity(type,isAc) {
	var greenBtn = $("#greenBallImg"+type);
	var grayBtn = $('#grayBallImg'+type);
	var yellowBtn = $('#yellowBallImg'+type);
	if (isAc) {
		greenBtn.hide();
		grayBtn.hide();
		yellowBtn.show();
		greenBtn.parent().parent().parent().find("#acType"+type+"Btn").find(".console-menu-btn-txt").text("已设置访问者");
	} else {
		greenBtn.show();
		grayBtn.hide();
		yellowBtn.hide();
		greenBtn.parent().parent().parent().find("#acType"+type+"Btn").find(".console-menu-btn-txt").text("未设置访问者");
	}
}

function openAc(type,resourceId, resourceType) {
	var height;
	if (window.screen.availHeight < 900) {
		height = $(window).height() - 50;
	} else {
		height = $(window).height();
	}
	height = height > 450 ? 450 : height;
	FrmDialog.open({
		title: "AC授权",
		width: 750,
		height: height,
		url: "./w",
		data: {
			sid: sid,
			cmd: "CLIENT_COMMON_AC_ACTION_OPEN",
			resourceId: resourceId,
			resourceType: resourceType
		},
		buttons: [{
			text: "添加",
			cls: "blue",
			handler: function () {
				FrmDialog.win().saveAC();
			}
		}, {
			text: "关闭",
			handler: function () {
				FrmDialog.close();
				setAccessSecurityAjax(type,resourceType);
			}
		}]
	});
}
function setAccessSecurityAjax(type,resourceType) {
	var params = {};
	params.sid = sid;
	params.cmd = "CONSOLE_M_PROCESS_USERTASK_ACTIVEAPP_FORM_SHARELINK_SECURITY_AJAX";
	params.formDefId = formDefId;
	params.resourceType = resourceType;
	jQuery.ajax({
		type: "POST",
		url: "./jd",
		data: params,
		success: function (r) {
			setAccessSecurity(type,r.isAC);
		}
	});
}
function checkAll() {
	$(".allHiddenCk").each(function (index, ele) {
		var groupId = $(ele).attr("group");
		$(ele).on("ifChanged",function(){
			var $checkbox = $(".fieldHiddenCk[group='" + groupId + "']");
			if($(this).prop("checked")){
				$checkbox.check("check");
			} else {
				$checkbox.check("uncheck");
			}
		});
	});
	$(".allReadOnlyCk").each(function (index, ele) {
		var groupId = $(ele).attr("group");
		$(ele).on("ifChanged",function(){
			var $checkbox = $(".fieldReadOnlyCk[group='" + groupId + "']");
			if($(this).prop("checked")){
				$checkbox.check("check");
			} else {
				$checkbox.check("uncheck");
			}
		});
	});
}

function parse2JSONById(id) {
	var dataArr = $("#"+id).text();
	return parse2JsonByStr(dataArr);
}
function parse2JsonByStr(dataArr) {
	if (typeof dataArr !="undefined" && dataArr!=""){
		return JSON.parse(dataArr);
	}
	return "";
}