var selectedCell = {};
var currentSheetIndex = 0;
var inDragState;
var prevRI = 0;
var prevCI = 0;
var prevSelectedCellWidth = 0;
var prevSelectedCellHeight = 0;
var isManaged = false;

window.addEventListener("message", function(e){
	var action = e.data;
	if (action == "true") {
		//为true执行保存事件
		saveSheetData();
	}
});

var isUnSavePrintTpl = top.window.isUnSavePrintTpl = window.isUnSavePrintTpl = function () {
	var newData = xss.getData();
	if (oldTplContent == JSON.stringify(newData)) {
		isUnSavePrintTpl = false;
	}else{
		isUnSavePrintTpl = true;
	}
	return isUnSavePrintTpl;
};
$(document).ready(function () {
	//初始化布局
	var browserCanUse = chargeBrowserCanUse();
	//浏览器可用
	if (browserCanUse) {
		initLayoutForPrintTpl();
		$(window).resize(function () {
			resizeFormPrintSheet();
		});
		//ctrl+s 保存
		document.addEventListener('keydown', function (e) {
			//e.preventDefault();
			var currKey = 0, e = e || event || window.event;
			currKey = e.keyCode || e.which || e.charCode;
			if (currKey == 83 && (e.ctrlKey || e.metaKey)) {
				e.preventDefault();
				saveSheetData();
			}
		});
		var frameFlag = false;
		try {
			if (parent.$("div[index='formprint_" + templateId + "']").length > 0) {
				frameFlag = true;
			}
		} catch (e) {
		}
		if (frameFlag) {
		} else {
			window.onbeforeunload = closeConfirm;
		}
	} else {
		$.simpleAlert("设计器只支持谷歌内核的浏览器、火狐", "warning");
	}
});

function closeConfirm(){
	var newData = xss.getData();
	if (oldTplContent == JSON.stringify(newData)) {
		isSave = true;
	}else{
		isSave = false;
	}
	if (!isSave) {
		return "您还没有保存，确定要离开吗？";
	}
}

function chargeBrowserCanUse() {
	var browserCanUse = false;
	if ($.browser.isChrome || $.browser.isFirefox) {
		browserCanUse = true;
	}
	return browserCanUse;
}

function initLayoutForPrintTpl() {
	var isExpand = true;
	if (templateType == "2") {
		isExpand = false;
		$('.design-tpl-content-warp').css('left', '3px');
	}
	var wH = $(window).height();
	var width = 200;
	$('.sidebarCollapseBasic').sidebarCollapse({
		width: width,//侧边栏宽度
		height: wH,//侧边栏高度
		cssStyle: { //改变侧边栏的展现风格，这里按自己的需求来增加css样式
			border: "1px solid #e9e9e9",
			background: "#fff"
		},
		isExpand: isExpand,
		content:
			'<div class="design-tpl-left-panel"></div>',
		initComponent: initPage, //页面上要引用其它组件时，初始化其它组件的方法
		callback:
			function (item) {
				//点击事件的回调函数
				/*
				if (item.attr('data-expand') == 'true') {
					$('.design-tpl-content-warp').css('left', parseInt(item.outerWidth()) + 3 + 'px');
				} else {
					$('.design-tpl-content-warp').css('left', '3px');
				}
				*/
				//点击事件的回调函数
				if (item.attr('data-expand') == 'true') {
					$('.design-tpl-content-warp').css('left', width + 'px');
				} else {
					$('.design-tpl-content-warp').css('left', 0);
				}
				var view = {
					width: function () {
						return document.documentElement.clientWidth - parseFloat($(".design-tpl-content-warp").css('left'));
					}
				};
				xss.resize(view);
				//resizeFormPrintSheet();
			}
	});
	loadFormItemData();
}

var customOpinion;
function loadFormItemData() {
	var sid = $("#sid").val();
	var params = {
		id: templateId
	};
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.formprint_load_form_template_data';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			customOpinion = responseObject["data"]["customOpinion"];//审批记录信息
			renderCustomOpinion();
			var tplContent = responseObject["data"]["tplContent"];
			isManaged = responseObject["data"]["isManaged"];
			
			oldTplContent = JSON.stringify(tplContent);
			//初始化sheet组件
			initSpreedSheet(tplContent);
			oldTplContent = xss.getData();
			oldTplContent = JSON.stringify(oldTplContent);
			
			var dataSource = responseObject["data"]["dataSource"];
			if (dataSource != undefined) {
				renderDateSourceElement(dataSource);
			}
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
	return false;
}

function renderCustomOpinion() {
	if(customOpinion==undefined || customOpinion == null){
		return;
	}
	var isOpen = customOpinion.isOpen;
	var node = customOpinion.node;
	var operate = customOpinion.operate;
	var unCommentOperate = customOpinion.unCommentOperate;
	var sign = customOpinion.sign;
	$("#opinionIsOpen").val(isOpen);
	$("#customOpinionNode").val(node).trigger("change");
	$("#customOpinionOperate").val(operate).trigger("change");
	$("#unCommentOperate").val(unCommentOperate).trigger("change");
	if (sign == undefined) {
		//默认处理
		$("#customOpinionSign").val(["1"]).trigger("change");
	} else {
		$("#customOpinionSign").val(sign).trigger("change");
	}
}

function renderDateSourceElement(dataSource) {
	var templateName = $("#templateName").val();
	templateName = replaceHtml(templateName);
	var hasQrCodeLink = dataSource["hasQrCodeLink"];
	var list = dataSource["tableList"];
	var draggable = false;
	if (!isReadOnlyAppAuth) {
		draggable = true;
	}
	var orginData = xss.getData().sheetData;
	var newData = JSON.parse(JSON.stringify(orginData))
	
	if (list != undefined && list.length > 0) {
		$(".design-tpl-left-panel").empty();
		var html = "";
		html += "<div class='left-form-tplname' title='" + templateName + "'>";
		html += templateName;
		html += "</div>";
		for (var i = 0; i < list.length; i++) {
			var info = list[i];
			var name = info["name"];
			var boName = info["boName"];
			var itemList = info["itemList"];
			if (i == 0) {
				//主表
				for (var j = 0; j < itemList.length; j++) {
					var item = itemList[j];
					var showTitle = item['title'] + "  ${" + item['name'] + "}";
					var FieldVar = "${" + item['name'] + "}";
					var existFlag = chargeFieldVarIsExist(newData, FieldVar);
					var existMarkCls = "existMarkHide";
					if (existFlag) {
						existMarkCls = "existMarkShow";
					}
					html += "<div class='sourceitem left-form-item candragele' did='" + item["id"] + "' dtype='field' dname='" + item['name'] + "' dtitle='" + item['title'] + "' title='" + showTitle + "'   draggable='" + draggable + "'   dtablename='" + name + "' dboname='" + boName + "'><i class='awsui-iconfont'>" + item["iconFontCode"] + "</i><span class='itemtext'>" + item["title"] + "</span><i fieldvar=" + FieldVar + " class='awsui-iconfont existcls " + existMarkCls + "'>&#xe639;</i></div>";
					
				}
			} else {
				//子表
				html += "<div class='left-form-subitem-panel  subtablecls'  dtype='subtable' dtablename='" + name + "' dboname='" + boName + "'>";
				html += "<div class='left-form-sub-tplname candragele'    draggable='" + draggable + "' dtype='subtable' dtablename='" + name + "' dboname='" + boName + "'>";
				html += "<i class='awsui-iconfont subtableicon'>&#xe874;</i>";
				html += "<div class='sub-tablename-cls'>"+name+"</div>";
				html += "<i class='awsui-iconfont hidepanelicon'>&#xe718;</i><i class='awsui-iconfont showpanelicon'>&#xe716;</i>";
				html += "</div>";
				html += "<div class='subitem-content-panel'>";
				if (itemList.length > 0) {
					var showTitleForIndex = "序号  ${" + boName + ".INDEX}";
					var FieldVar = "${" + boName + ".INDEX}";
					var existFlag = chargeFieldVarIsExist(newData, FieldVar);
					var existMarkCls = "existMarkHide";
					if (existFlag) {
						existMarkCls = "existMarkShow";
					}
					html += "<div class='left-form-subitem candragele' did='index' draggable='" + draggable + "' dtype='subtableitem'  dtablename='" + name + "' dboname='" + boName + "'  dname='INDEX' dtitle='序号'  title='" + showTitleForIndex + "'><i class='awsui-iconfont'>&#xe772;</i><span class='itemtext'>序号</span><i fieldvar=" + FieldVar + "  class='awsui-iconfont existcls " + existMarkCls + "'>&#xe639;</i></div>";
				}
				for (var j = 0; j < itemList.length; j++) {
					var item = itemList[j];
					var showTitle = item['title'] + "  ${" + boName + "." + item['name'] + "}";
					var FieldVar = "${" + boName + "." + item['name'] + "}";
					var existFlag = chargeFieldVarIsExist(newData, FieldVar);
					var existMarkCls = "existMarkHide";
					if (existFlag) {
						existMarkCls = "existMarkShow";
					}
					html += "<div class='sourceitem left-form-subitem candragele' did='" + item["id"] + "' draggable='" + draggable + "' dtype='subtableitem'  dtablename='" + name + "' dboname='" + boName + "'  dname='" + item['name'] + "' dtitle='" + item['title'] + "'  title='" + showTitle + "'><i class='awsui-iconfont'>" + item["iconFontCode"] + "</i><span class='itemtext'>" + item["title"] + "</span><i fieldvar=" + FieldVar + " class='awsui-iconfont existcls " + existMarkCls + "'>&#xe639;</i></div>";
				}
				html += "</div>";
				html += "</div>";
			}
		}
		html += "<div class='left-form-subitem-panel'>";
		html += "<div class='left-form-sub-tplname'>";
		html += "<i class='awsui-iconfont systemeleicon'>&#xe605;</i>";
		html += "系统字段";
		html += "<i class='awsui-iconfont hidepanelicon'>&#xe718;</i><i class='awsui-iconfont showpanelicon'>&#xe716;</i>";
		html += "</div>";
		html += "<div class='subitem-content-panel'>";
		html += "<div class='left-form-subitem systemfield candragele  opinion-panel' did='opinion' draggable='" + draggable + "' dtype='opinion'>";
		html += "<i class='awsui-iconfont'>&#xe7f5;</i>审批意见";
		html += "<i class='awsui-iconfont opinionconfig'>&#xe615;</i>";
		html += "</div>";
		if (hasQrCodeLink) {
			html += "<div class='sourceitem left-form-subitem systemfield candragele' did='qrCodeLink' draggable='" + draggable + "' dtype='qrcode'><i class='awsui-iconfont'>&#xe77f;</i>二维码数据链</div>";
		}
		html += "</div>";
		html += "</div>";
		html += "<div class='button resetBtn' style='display:none;'>重置</div>";
		$(".design-tpl-left-panel").append(html);
		if (!isReadOnlyAppAuth) {
			//只读渲染
			registerDataSourceEvent();
		}
		if (onlyRelateByDw) {
			$(".opinion-panel").hide();
		}
		registerDataSourceEventReadonly();//只读也可用的事件
		
	}
}

function registerDataSourceEventReadonly() {
	//展开收起
	$(".showpanelicon").off('click').on('click', function () {
		$(this).hide();
		$(this).prev().show();
		$(this).parents(".left-form-subitem-panel").find(".subitem-content-panel").hide();
	});
	$(".hidepanelicon").off('click').on('click', function () {
		$(this).hide();
		$(this).next().show();
		$(this).parents(".left-form-subitem-panel").find(".subitem-content-panel").show();
	});
	//子表默认收起
	$(".subtablecls").find(".showpanelicon").click();
	//审批意见设置
	$(".opinionconfig").off('click').on('click', function () {
		//设置过滤项目
		showCustomOpinion();
	});
}

function registerDataSourceEvent() {
	$(".left-form-tplname").off('dblclick').on('dblclick', function () {
		if (isManaged) {
			$.simpleAlert("模型受管，操作被拒绝", "error");
		} else {
			var obj = document.querySelector('.left-form-tplname');
			templateNameDblclick(obj);
		}
		
	});
	
	//设计器页的config
	$(".tpldesignconfig").off('click').on('click', function () {
		$.simpleAlert("click config");
	});
	//保存
	$(".saveBtn").off('click').on('click', function () {
		saveSheetData();
	});
	$(".resetBtn").off('click').on('click', function () {
		resetSheetData();
	});
	$(".undo").off('click').on('click', function () {
		//是否选中了
		chargeAllSourceData();
	});
	$(".redo").off('click').on('click', function () {
		//是否选中了
		chargeAllSourceData();
	});
	//拖拽处理
	$(".candragele").bind('dragstart', function (e) {
		var data = e.originalEvent.dataTransfer;
		var target = e.target;
		var did = $(this).attr("did");
		var dtype = $(this).attr("dtype");
		var name = $(this).attr("dname");
		var title = $(this).attr("dtitle");
		var tablename = $(this).attr("dtablename");
		var boName = $(this).attr("dboname");
		var namevar = "${" + name + "}";
		var jsonData = {};
		jsonData.dtype = dtype;
		if (dtype == "field") {
			jsonData.text = title + "," + namevar+","+tablename;
			var jsonDataStr = JSON.stringify(jsonData);
			data.setData("text", jsonDataStr);
			//主表字段
			$("#drag-ele").empty();
			var html = "";
			html += "<table class='field-table' border='0' cellspacing='0' cellpadding='0' ><tr>";
			html += "<td class='field-var'>" + title + "</td>";
			html += "<td class='field-var'>" + namevar + "</td>";
			html += "</tr></table>";
			$("#drag-ele").append(html);
			var dragEle = document.querySelector('#drag-ele');
			data.setDragImage(dragEle, 0, 0);
		} else if (dtype == "subtable") {
			//子表
			var jsonArray = [];
			var jsonHeaderArray = [];
			$(this).parent().find(".left-form-subitem").each(function (i, ele) {
				var eachname = $(ele).attr("dname");
				var eachtitle = $(ele).attr("dtitle");
				jsonArray.push(eachname);
				jsonHeaderArray.push(eachtitle);
			});
			jsonData.subTableList = jsonArray;
			jsonData.subHeaderList = jsonHeaderArray;
			jsonData.subTableName = tablename;
			jsonData.boName = boName;
			var jsonDataStr = JSON.stringify(jsonData);
			data.setData("text", jsonDataStr);
			//自定义跟随元素
			$("#drag-ele").empty();
			var html = "";
			html += "<table class='option-table' border='0' cellspacing='0' cellpadding='0' >";
			html += "<tr>";
			for (var i = 0; i < jsonHeaderArray.length; i++) {
				html += "<td>" + jsonHeaderArray[i] + "</td>";
			}
			html += "</tr>";
			html += "<tr>";
			for (var i = 0; i < jsonArray.length; i++) {
				var texts = "${" + boName + "." + jsonArray[i] + "}";
				html += "<td>" + texts + "</td>";
			}
			html += "</tr>";
			html += "</table>";
			$("#drag-ele").append(html);
			var dragEle = document.querySelector('#drag-ele');
			data.setDragImage(dragEle, 0, 0);
		} else if(dtype == "subtableitem"){
            //子表项
			var jsonArray = [];
			var jsonHeaderArray = [];
			var eachname = $(this).attr("dname");
			var eachtitle = $(this).attr("dtitle");
			jsonArray.push(eachname);
			jsonHeaderArray.push(eachtitle);
			jsonData.subTableList = jsonArray;
			jsonData.subHeaderList = jsonHeaderArray;
			jsonData.subTableName = tablename;
			jsonData.boName = boName;
			var jsonDataStr = JSON.stringify(jsonData);
			data.setData("text", jsonDataStr);
			//自定义跟随元素
			$("#drag-ele").empty();
			var html = "";
			html += "<table class='option-table' border='0' cellspacing='0' cellpadding='0' >";
			html += "<tr>";
			for (var i = 0; i < jsonHeaderArray.length; i++) {
				html += "<td>" + jsonHeaderArray[i] + "</td>";
			}
			html += "</tr>";
			html += "<tr>";
			for (var i = 0; i < jsonArray.length; i++) {
				var texts = "${" + boName + "." + jsonArray[i] + "}";
				html += "<td>" + texts + "</td>";
			}
			html += "</tr>";
			html += "</table>";
			$("#drag-ele").append(html);
			var dragEle = document.querySelector('#drag-ele');
			data.setDragImage(dragEle, 0, 0);
		}else if (dtype == "opinion") {
			//审批意见
			var jsonArray = ["序号", "节点名称", "电子签名", "签名日期", "操作", "留言"];
			jsonData.optionList = jsonArray;
			var jsonDataStr = JSON.stringify(jsonData);
			data.setData("text", jsonDataStr);
			//自定义跟随元素
			$("#drag-ele").empty();
			var html = "";
			html += "<table class='option-table' border='0' cellspacing='0' cellpadding='0' >";
			html += "<tr>";
			for (var i = 0; i < jsonArray.length; i++) {
				html += "<td>" + jsonArray[i] + "</td>";
			}
			html += "</tr>";
			html += "<tr>";
			for (var i = 0; i < jsonArray.length; i++) {
				var texts = "{审批意见." + jsonArray[i] + "}";
				html += "<td>" + texts + "</td>";
			}
			html += "</tr>";
			html += "</table>";
			$("#drag-ele").append(html);
			var dragEle = document.querySelector('#drag-ele');
			data.setDragImage(dragEle, 0, 0);
		} else if (dtype == "qrcode") {
			//二维码数据链
			var jsonDataStr = JSON.stringify(jsonData);
			data.setData("text", jsonDataStr);
			$("#drag-ele").empty();
			var html = "";
			html += "<table class='qrcode-table' border='0' cellspacing='0' cellpadding='0' ><tr>";
			html += "<td><i class='itemicon awsui-iconfont'>&#xe77f;</i></td>";
			html += "</tr></table>";
			$("#drag-ele").append(html);
			var dragEle = document.querySelector('#drag-ele');
			data.setDragImage(dragEle, 0, 0);
		}
		//当拖拽时
		/*
		$(".x-spreadsheet-overlayer").on('dragenter', function (evt) {
			xss.sheet.cellSelectedWhenHover(evt);
		});
		*/
		$(".x-spreadsheet-overlayer").on('dragover', function (evt) {
			if (evt.offsetX > prevSelectedCellWidth || evt.offsetY > prevSelectedCellHeight) {
				$(".x-spreadsheet-overlayer").css("pointer-events", "auto");
				var cellInfo = xss.sheet.cellSelectedIndex(evt);
				if (cellInfo.ri != -1 && cellInfo.ci != -1) {
					xss.sheet.selectorSetPublic(cellInfo.ri, cellInfo.ci);
				}
				if (prevRI != cellInfo.ri && prevCI != cellInfo.ci) {
					if (cellInfo.ri != -1 && cellInfo.ci != -1) {
						xss.sheet.cellSelectedWhenHover(evt);
					}
				}
				prevRI = cellInfo.ri;
				prevCI = cellInfo.ci;
				prevSelectedCellWidth = $(".x-spreadsheet-selector:visible").find(".x-spreadsheet-selector-area").width();
				prevSelectedCellHeight = $(".x-spreadsheet-selector:visible").find(".x-spreadsheet-selector-area").height();
			}
			evt.preventDefault();
		    evt.stopPropagation();//阻止冒泡
		});
		inDragState = true;
		if (inDragState) {
			renderDragEventOnStart();
		}
	});
	$(".candragele").bind('dragend', function (e) {
		$(".x-spreadsheet-overlayer").off('dragenter');
		$(".x-spreadsheet-overlayer").off('dragover');
		inDragState = false;
		xss.on('cell-selected', function (cell, ri, ci) {
			rememberSheetInfo(cell, ri, ci);
			$(".x-spreadsheet-selector-area").css("pointer-events", "none");
		});
		//是否选中了
		chargeAllSourceData();
	});
	
	
	
}
function  rememberSheetInfo(cell, ri, ci){
	var sCell = {};
	sCell.cell = cell;
	sCell.ri = ri;
	sCell.ci = ci;
	selectedCell = sCell;
	//获取当前sheetIndex
	var items = xss.bottombar.items;
	for (var i = 0; i < items.length; i++) {
		var ele = items[i].el;
		if ($(ele).hasClass("active")) {
			currentSheetIndex = i;
			break;
		}
	}
}
function renderDragEventOnStart() {
	xss.on('cell-selected', function (cell, ri, ci) {
		rememberSheetInfo(cell, ri, ci);

		$(".x-spreadsheet-selector-area").css("pointer-events", "auto");
		$(".x-spreadsheet-selector-area").off("dragover").on('dragover', function (e) {
			e.preventDefault();
			e.stopPropagation();//阻止冒泡
		});
		$(".x-spreadsheet-selector-area").off("drop").on('drop', function (e) {
			drop(e);
		});
	});
}

function showCustomOpinion() {
	//获取节点列表和审批菜单列表
	loadNodeList();
	//$("#customOpinionForm")[0].reset();
	var buttons = [];
	if (!isReadOnlyAppAuth) {
		buttons.push({
			text: "确定", cls: "blue", handler: function () {
				$("#opinionIsOpen").val(true);
				customOpinion = getOpinionData();
				$("#custom-opinion-dlg").dialog("close");
			}
		});
	}
	buttons.push({
		text: "取消", handler: function () {
			$("#custom-opinion-dlg").dialog("close");
		}
	});
	
	$("#custom-opinion-dlg").dialog({
		title: "审批记录设置", model: true, draggable: true, width: 500, height: 450,
		buttons: buttons
	});
	$(".awsui-dialog .dlg-content").css("margin", "0px");
	$(".awsui-dialog .dlg-content").css("border", "none");
	$(".awsui-dialog .dlg-title").css("margin-bottom", "5px");
	opinionDlgIsOpen = true;
}

function loadNodeList() {
	var params = {id: templateId};
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.formprint_get_opinion_relation_data';
	awsui.ajax.request({
		url: url, method: "POST", data: params, async: false,
		ok: function (responseObject) {
			if (responseObject['result'] == 'ok') {
				var nodeList = responseObject.data.processData.nodeList;
				var disabled = true;
				if (!isReadOnlyAppAuth) {
					disabled = false;
				}
				var opt = {
					width: 450,
					height: 50,
					data: nodeList,
					multiple: true,
					placeholder: "请选择",
					closeOnSelect: false,
					disabled: disabled
				};
				$("#customOpinionNode").select2(opt);
				var menuList = responseObject.data.processData.menuList;
				var opt = {
					width: 450,
					height: 50,
					data: menuList,
					multiple: true,
					tags: true,
					placeholder: "请选择或者输入",
					closeOnSelect: false,
					disabled: disabled
				};
				$("#customOpinionOperate").select2(opt);


				//传阅、转办、特批、加签、会签、阅办，撤销重办
				let unCommentList = [{"id": "传阅", "text": "传阅"}, {"id": "转办", "text": "转办"}, {"id": "特事特办", "text": "特事特办"}, {"id": "加签", "text": "加签"}, {"id": "会签", "text": "会签"}, {"id": "阅办", "text": "阅办"},{"id": "撤销重办", "text": "撤销重办"},{"id": "跳过", "text": "跳过"}];
				//非审核类操作
				var opt = {
					width: 450,
					height: 50,
					data: unCommentList,
					multiple: true,
					tags: true,
					placeholder: "请选择或者输入",
					closeOnSelect: false,
					disabled: disabled
				};
				$("#unCommentOperate").select2(opt);

				var signArray = [{"id": "1", "text": "显示"}, {"id": "2", "text": "不显示"}];
				var opt = {
					width: 450,
					height: 50,
					data: signArray,
					multiple: false,
					placeholder: "请选择",
					disabled: disabled
				};
				$("#customOpinionSign").select2(opt);
				renderCustomOpinion();
				
				var inValid = false;
				var nodeListStr = "";
				for(var i= 0 ; i < nodeList.length; i++ ){
					nodeListStr+=nodeList[i].id;
				}
				
				var nodearr = customOpinion.node;
				if(nodearr!=undefined){
					for(var i= 0 ; i < nodearr.length; i++ ){
						if(nodeListStr.indexOf(nodearr[i])==-1){
							inValid = true;
							break;
						}
					}
					if(inValid){
						$(".opinion-text").show();
						$(".opinion-text-op").off("click").on("click",function(){
							$("#customOpinionNode").val([]).trigger("change");
							$.simpleAlert("清除成功", "ok");
							$(".opinion-text").hide();
						});
					}
				}
				
				
			} else {
				$.simpleAlert(responseObject['msg'], responseObject['result']);
			}
		},
		err: function (responseObject) {
			$.simpleAlert("查询失败", "error", 1000);
		}
	});
}

function templateNameDblclick(element) {
	//var oldhtml = element.innerHTML;
	var oldhtml = $("#templateName").val();
	//如果已经双击过，内容已经存在input，不做任何操作
	if (oldhtml.indexOf('type="text"') > 0) {
		return;
	}
	//创建新的input元素
	var newobj = document.createElement('input');
	//为新增元素添加类型
	newobj.type = 'text';
	//为新增元素添加value值
	newobj.value = oldhtml;
	//为新增元素添加光标离开事件
	newobj.onblur = function () {
		//当触发时判断新增元素值是否为空，为空则不修改，并返回原有值
		var nValue = this.value;
		if (nValue && nValue.trim() !== "") {
			var innerHtmlStr = nValue == oldhtml ? oldhtml : nValue;
			$("#templateName").val(innerHtmlStr);
			innerHtmlStr = replaceHtml(innerHtmlStr);
			element.innerHTML = innerHtmlStr;
			//进行保存操作
			templateNameChangeSave();
		} else {
			element.innerHTML = oldhtml;
		}
	}
	//设置该标签的子节点为空
	element.innerHTML = '';
	//添加该标签的子节点，input对象
	element.appendChild(newobj);
	//设置选择文本的内容或设置光标位置（两个参数：start,end；start为开始位置，end为结束位置；如果开始位置和结束位置相同则就是光标位置）
	newobj.setSelectionRange(0, oldhtml.length);
	//设置获得光标
	newobj.focus();
}

/**
 * 保存模板名称
 */
function templateNameChangeSave() {
	//var name = document.querySelector('.left-form-tplname').innerText;
	//var name = document.querySelector('.left-form-tplname').innerHTML;
	var name = $("#templateName").val();
	var sid = $("#sid").val();
	var params = {
		id: templateId,
		name: name
	};
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.formprint_save_template_name';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			$.simpleAlert("保存成功", responseObject['result']);
			document.title = name + " - 设计";
			$(".left-form-tplname").attr("title", name);
			$("#templateName").val(name);
			try{
				parent.$("div[index='formprint_"+templateId+"']").find("span").eq(0).text(name);
			}catch(e){}
			
			try{
				window.parent.postMessage("saveSuccess", "*");
				var templateNewName = top.window.templateNewName = window.templateNewName = function () {
					return name;
				};
			}catch(e){}
		} else {
			try{
				$(".left-form-tplname").text(responseObject['data'].oldName);
				$("#templateName").val(responseObject['data'].oldName);
			}catch(e){}
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
	return false;
}


function initPage() {
}

var loadDefaultDataJson = function () {
	$.ajaxSettings.async = false;
	var json = "";
	var url = "../apps/com.actionsoft.apps.addons.formprint/lib/defaultdata.json";
	$.ajax({
		url: url,
		data: {},
		success: function (data) {
			if (Array.isArray(data)) {
				json = data[0]
			}
		},
		error: function (XMLHttpRequest, textStatus) {
			$.simpleAlert("status:" + XMLHttpRequest.status + ",msg:" + textStatus, "error");
		},
		dataType: json
	});
	$.ajaxSettings.async = true;
	return json;
};

function initSpreedSheet(tplContent) {
	//x_spreadsheet.locale('zh-cn');
	/*
	var xssWidth = document.documentElement.clientWidth;
	var leftW = 0
	if ($(".design-tpl-left-panel").is(":visible") == true) {
		leftW = 200;
	}
	if (templateType == "1") {
		xssWidth = xssWidth - leftW - 5;
	} else {
		xssWidth = xssWidth - 5;
	}
	var xssHeight = document.documentElement.clientHeight;
	*/
	var backgroundObj ={};
	var paperSet = {};
	if (tplContent.paperSet != undefined) {
		paperSet = tplContent.paperSet;
	} else {
		if (showDefaultSheetData == "0" && !$.isEmptyObject(tplContentByRelation)) {
			paperSet = tplContentByRelation.paperSet;
			backgroundObj = tplContentByRelation.backgroundObj;
		}else{
			paperSet = {
				padding: {
					top: 12.7,
					bottom: 12.7,
					left: 12.7,
					right: 12.7
				}
			}
		}

	}
	if (tplContent.backgroundObj != undefined && tplContent.backgroundObj.background != "") {
		backgroundObj = tplContent.backgroundObj;
	} else {
		if (tplContent != "") {
			backgroundObj.scale = tplContent.backgroundObj.scale;
		}
		
	}
	if (isEnterprise) {
		/*
		if (tplContent == "") {
			//新建的模板 只要是开启企业版 就显示水印
			paperSet.showWaterMarkConfig = true;
		} else {
			paperSet.showWaterMarkConfig = showWaterMarkConfig;
		}
		*/
		paperSet.showWaterMarkConfig = true;
	} else {
		paperSet.showWaterMarkConfig = false;
	}
	var readonlyFlag = true;
	var showToolbar = false;
	if (!isReadOnlyAppAuth) {
		readonlyFlag = false;
		showToolbar = true;
	}
	if (autoWrap == "true") {
		autoWrap = true;
	} else {
		autoWrap = false;
	}
	var xssOptions = {
		autoWrap: autoWrap,
		readOnly: readonlyFlag,
		paperSet: paperSet,
		backgroundObj: backgroundObj,
		showToolbar: showToolbar,
		showGrid: true,
		minRowHeight: parseInt(minRowHeight),//最小行高
		minColumnWidth: parseInt(minColumnWidth),//最小列宽
		view: {
			width: function () {
				return document.documentElement.clientWidth - parseFloat($(".design-tpl-content-warp").css('left'))
			}
		},
		row: {
			len: parseInt(rowLen),
			height: 25,
		},
		col: {
			len: parseInt(columnLen),
			width: 100,
			indexWidth: 60,
			minWidth: 60,
		}
	};
	xss = x_spreadsheet('#x-spreadsheet-formprint', xssOptions);//渲染
	try {
		var defaultDatas = tplContent
		if (defaultDatas != "" && defaultDatas.sheetData!=undefined) {
			xss.loadData(defaultDatas.sheetData);//加载数据
		} else {
			if (showDefaultSheetData == "0" && !$.isEmptyObject(tplContentByRelation)) {
				//defaultDatas = loadDefaultDataJson();
				defaultDatas = tplContentByRelation;
			}
			if (defaultDatas != "" && defaultDatas.sheetData!=undefined) {
				xss.loadData(defaultDatas.sheetData);
			}
		}
		filterInValidData();
	} catch (e) {
	}
	if (!isReadOnlyAppAuth) {
		$(".x-spreadsheet-icon .save").off('click').on('click', function () {
			saveSheetData();
		});
	}

	xss.on('cell-selected', function (cell, ri, ci) {
		rememberSheetInfo(cell, ri, ci);
		// Bug #63269 解决在有可编辑单元格的时候ctrl+s 无效的问题
		$("textarea").on('keydown', function (e) {
			//e.preventDefault();
			var currKey = 0, e = e || event || window.event;
			currKey = e.keyCode || e.which || e.charCode;
			if (currKey == 83 && (e.ctrlKey || e.metaKey)) {
				e.preventDefault();
				e.stopPropagation();//阻止冒泡
				saveSheetData();
			}
		});
	});
	xss.change(function(cdata){
		//是否选中了
		chargeAllSourceData();
		//这个是为了在设计器上单元格修改的时候把修改的值赋给tip
		if (selectedCell != undefined) {
			var cellInfo = xss.cell(selectedCell.ri, selectedCell.ci, currentSheetIndex);
			if (cellInfo != null) {
				if (cellInfo.text != undefined && cellInfo.text.indexOf("{") != -1 && cellInfo.text.indexOf("}") != -1) {
					xss.cellTextTip(selectedCell.ri, selectedCell.ci, cellInfo.text, currentSheetIndex).reRender();
				}
			}
		}
	});
}

function getCellMerge(mergeArray, keyRi, keyCi, valueRi, valueCi) {
	//key merge
	var keyCellIsMerge = false;
	var keyCellIsMergeFirst = false;
	var keyMergeInfo;
	for (var m = 0; m < mergeArray.length; m++) {
		var merge = mergeArray[m];
		var ri = merge.ri;
		var ci = merge.ci;
		var isMerge = merge.isMerge;
		var isFirst = merge.isFirst;
		var firstR = merge.firstR;
		var firstC = merge.firstC;
		var rNum = merge.rNum;
		var cNum = merge.cNum;
		if (keyRi == ri && keyCi == ci) {
			keyCellIsMerge = true;
			keyCellIsMergeFirst = isFirst;
			keyMergeInfo = merge;
			break;
		}
	}
	//value merge
	var valueCellIsMerge = false;
	var valueCellIsMergeFirst = false;
	var valueMergeInfo;
	for (var m = 0; m < mergeArray.length; m++) {
		var merge = mergeArray[m];
		var ri = merge.ri;
		var ci = merge.ci;
		var isMerge = merge.isMerge;
		var isFirst = merge.isFirst;
		var firstR = merge.firstR;
		var firstC = merge.firstC;
		var rNum = merge.rNum;
		var cNum = merge.cNum;
		if (valueRi == ri && valueCi == ci) {
			valueCellIsMerge = true;
			valueCellIsMergeFirst = isFirst;
			valueMergeInfo = merge;
			break;
		}
	}
	var resultJson = {};
	resultJson.keyCellIsMerge = keyCellIsMerge;
	resultJson.keyCellIsMergeFirst = keyCellIsMergeFirst;
	resultJson.keyMergeInfo = keyMergeInfo;
	resultJson.valueCellIsMerge = valueCellIsMerge;
	resultJson.valueCellIsMergeFirst = valueCellIsMergeFirst;
	resultJson.valueMergeInfo = valueMergeInfo;
	return resultJson;
}

function drop(ev) {
	$("#drag-ele").empty();
	//多种情况 普通主表字段 子表 审批记录 二维码数据链
	ev.preventDefault();
	ev.stopPropagation();//阻止冒泡
	var data = ev.originalEvent.dataTransfer.getData("text");
	var jsonObj = JSON.parse(data);
	var selectedCellRi = selectedCell.ri;
	if (selectedCellRi == -1) {
		selectedCellRi = 0
	}
	var selectedCellCi = selectedCell.ci;
	if (selectedCellCi == -1) {
		selectedCellCi = 0
	}
	var mergeArray = getMergeArray(xss.getData().sheetData);
	if (jsonObj.dtype == "field") {
		var arr = jsonObj.text.split(",");
		//有合并单元格的情况也需要单独处理（！！！）
		if (arr.length == 3) {
			//给两个单元格赋值
			var keyRi = selectedCellRi;
			var keyCi = selectedCellCi;
			var valueRi = selectedCellRi;
			var valueCi = selectedCellCi + 1;
			var resultJson = getCellMerge(mergeArray, keyRi, keyCi, valueRi, valueCi);
			var keyCellIsMerge = resultJson.keyCellIsMerge;
			var keyCellIsMergeFirst = resultJson.keyCellIsMergeFirst;
			var keyMergeInfo = resultJson.keyMergeInfo;
			var valueCellIsMerge = resultJson.valueCellIsMerge;
			var valueCellIsMergeFirst = resultJson.valueCellIsMergeFirst;
			var valueMergeInfo = resultJson.valueMergeInfo;
			if (!keyCellIsMerge && valueCellIsMerge && valueCellIsMergeFirst) {
			} else if (!keyCellIsMerge && valueCellIsMerge && !valueCellIsMergeFirst) {
				valueRi = valueMergeInfo.firstR;
				valueCi = valueMergeInfo.firstC;
			} else if (keyCellIsMerge && valueCellIsMerge) {
				valueRi = keyRi;
				valueCi = keyCi + keyMergeInfo.cNum + 1;
			} else {
			}
			xss.cellText(keyRi, keyCi, arr[0], currentSheetIndex, true).reRender();
			xss.cellText(valueRi, valueCi, arr[1], currentSheetIndex, true).reRender();

			//给单元格title赋值
			var tip = arr[2]+"."+ arr[0];
			xss.cellTextTip(valueRi, valueCi, tip, currentSheetIndex).reRender();
			var style = "thin";
			var color = "#000000";
			var bss = {
				bottom: [style, color],
				top: [style, color],
				left: [style, color],
				right: [style, color],
			};
			xss.sheet.data.setStyleBorderPublic(keyRi, keyCi, bss);
			xss.sheet.data.setStyleBorderPublic(valueRi, valueCi, bss);
			xss.sheet.sheetResetPublic();
			
		}
	} else if (jsonObj.dtype == "subtable") {
		//子表
		$.simpleAlert("处理中...", "loading");
		setTimeout(function () {
			$("#simplealert").css("z-index", "9999999");
			$("#simplealert").css("opacity", "1");
			$("#window-mask").show();
			$("#window-mask").css("index", "9999");
			var arrayList = jsonObj.subTableList;
			var arrayHeaderList = jsonObj.subHeaderList;
			//判断子表是否已经存在
			var data = xss.getData();
			var sheetData = data.sheetData[currentSheetIndex];
			var sdata = JSON.stringify(sheetData);
			var vaildStr = "${" + jsonObj.boName + "." + arrayList[0] + "}";
			var currentSheetColsLen = xss.sheet.data.cols.len
			var currentSheetRowsLen = xss.sheet.data.rows.len
			var endColNum = arrayList.length;
			if (arrayList.length > currentSheetColsLen) {
				endColNum = currentSheetColsLen;
			}
			for (var i = 0; i < endColNum; i++) {
				var headers = arrayHeaderList[i];
				var bodys = "${" + jsonObj.boName + "." + arrayList[i] + "}";
				var keyRi = selectedCellRi;
				var keyCi = selectedCellCi + i;
				var valueRi = selectedCellRi + 1;
				var valueCi = selectedCellCi + i;
				var resultJson = getCellMerge(mergeArray, keyRi, keyCi, valueRi, valueCi);
				var keyCellIsMerge = resultJson.keyCellIsMerge;
				var keyCellIsMergeFirst = resultJson.keyCellIsMergeFirst;
				var keyMergeInfo = resultJson.keyMergeInfo;
				var valueCellIsMerge = resultJson.valueCellIsMerge;
				var valueCellIsMergeFirst = resultJson.valueCellIsMergeFirst;
				var valueMergeInfo = resultJson.valueMergeInfo;
				if (!keyCellIsMerge && valueCellIsMerge && valueCellIsMergeFirst) {
				} else if (!keyCellIsMerge && valueCellIsMerge && !valueCellIsMergeFirst) {
					valueRi = valueMergeInfo.firstR;
					valueCi = valueMergeInfo.firstC;
				} else if (keyCellIsMerge && valueCellIsMerge) {
					valueRi = keyRi + keyMergeInfo.rNum + 1;
					valueCi = keyCi;
				} else {
				}
				xss.cellText(keyRi, keyCi, headers, currentSheetIndex, true).reRender();
				xss.cellText(valueRi, valueCi, bodys, currentSheetIndex, true).reRender();
				//给单元格title赋值
				var tip = jsonObj.subTableName + "." + headers;
				xss.cellTextTip(valueRi, valueCi, tip, currentSheetIndex).reRender();
				var style = "thin";
				var color = "#000000";
				var bss = {
					bottom: [style, color],
					top: [style, color],
					left: [style, color],
					right: [style, color],
				};
				xss.sheet.data.setStyleBorderPublic(keyRi, keyCi, bss);
				xss.sheet.data.setStyleBorderPublic(valueRi, valueCi, bss);
				xss.sheet.sheetResetPublic();
			}
			$.simpleAlert("close");
		}, 300);
	} else if (jsonObj.dtype == "subtableitem") {
		//子表项
		var arrayList = jsonObj.subTableList;
		var arrayHeaderList = jsonObj.subHeaderList;
		//判断子表是否已经存在
		var data = xss.getData();
		var sheetData = data.sheetData[currentSheetIndex];
		var sdata = JSON.stringify(sheetData);
		var vaildStr = "${" + jsonObj.boName + "." + arrayList[0] + "}";
		for (var i = 0; i < arrayList.length; i++) {
			var headers = arrayHeaderList[i];
			var bodys = "${" + jsonObj.boName + "." + arrayList[i] + "}";
			var keyRi = selectedCellRi;
			var keyCi = selectedCellCi + i;
			var valueRi = selectedCellRi + 1;
			var valueCi = selectedCellCi + i;
			var resultJson = getCellMerge(mergeArray, keyRi, keyCi, valueRi, valueCi);
			var keyCellIsMerge = resultJson.keyCellIsMerge;
			var keyCellIsMergeFirst = resultJson.keyCellIsMergeFirst;
			var keyMergeInfo = resultJson.keyMergeInfo;
			var valueCellIsMerge = resultJson.valueCellIsMerge;
			var valueCellIsMergeFirst = resultJson.valueCellIsMergeFirst;
			var valueMergeInfo = resultJson.valueMergeInfo;
			if (!keyCellIsMerge && valueCellIsMerge && valueCellIsMergeFirst) {
			} else if (!keyCellIsMerge && valueCellIsMerge && !valueCellIsMergeFirst) {
				valueRi = valueMergeInfo.firstR;
				valueCi = valueMergeInfo.firstC;
			} else if (keyCellIsMerge && valueCellIsMerge) {
				valueRi = keyRi + keyMergeInfo.rNum + 1;
				valueCi = keyCi;
			} else {
			}
			xss.cellText(keyRi, keyCi, headers, currentSheetIndex, true).reRender();
			xss.cellText(valueRi, valueCi, bodys, currentSheetIndex, true).reRender();

			//给单元格title赋值
			var tip = jsonObj.subTableName+"."+ headers;
			xss.cellTextTip(valueRi, valueCi, tip, currentSheetIndex).reRender();
			var style = "thin";
			var color = "#000000";
			var bss = {
				bottom: [style, color],
				top: [style, color],
				left: [style, color],
				right: [style, color],
			};
			xss.sheet.data.setStyleBorderPublic(keyRi, keyCi, bss);
			xss.sheet.data.setStyleBorderPublic(valueRi, valueCi, bss);
			xss.sheet.sheetResetPublic();
		}
	}else if (jsonObj.dtype == "opinion") {
		//审批意见
		$.simpleAlert("处理中...", "loading");
		setTimeout(function () {
			$("#simplealert").css("z-index", "9999999");
			$("#simplealert").css("opacity", "1");
			$("#window-mask").show();
			$("#window-mask").css("index", "9999");
			var arrayList = jsonObj.optionList;
			var currentSheetColsLen = xss.sheet.data.cols.len
			var currentSheetRowsLen = xss.sheet.data.rows.len
			var endColNum = arrayList.length;
			if (arrayList.length > currentSheetColsLen) {
				endColNum = currentSheetColsLen;
			}
			for (var i = 0; i < endColNum; i++) {
				var headers = arrayList[i];
				var bodys = "{审批意见." + arrayList[i] + "}";
				var keyRi = selectedCellRi;
				var keyCi = selectedCellCi + i;
				var valueRi = selectedCellRi + 1;
				var valueCi = selectedCellCi + i;
				var resultJson = getCellMerge(mergeArray, keyRi, keyCi, valueRi, valueCi);
				var keyCellIsMerge = resultJson.keyCellIsMerge;
				var keyCellIsMergeFirst = resultJson.keyCellIsMergeFirst;
				var keyMergeInfo = resultJson.keyMergeInfo;
				var valueCellIsMerge = resultJson.valueCellIsMerge;
				var valueCellIsMergeFirst = resultJson.valueCellIsMergeFirst;
				var valueMergeInfo = resultJson.valueMergeInfo;
				if (!keyCellIsMerge && valueCellIsMerge && valueCellIsMergeFirst) {
				} else if (!keyCellIsMerge && valueCellIsMerge && !valueCellIsMergeFirst) {
					valueRi = valueMergeInfo.firstR;
					valueCi = valueMergeInfo.firstC;
				} else if (keyCellIsMerge && valueCellIsMerge) {
					valueRi = keyRi + keyMergeInfo.rNum + 1;
					valueCi = keyCi;
				} else {
				}
				xss.cellText(keyRi, keyCi, headers, currentSheetIndex, true).reRender();
				xss.cellText(valueRi, valueCi, bodys, currentSheetIndex, true).reRender();
				var style = "thin";
				var color = "#000000";
				var bss = {
					bottom: [style, color],
					top: [style, color],
					left: [style, color],
					right: [style, color],
				};
				xss.sheet.data.setStyleBorderPublic(keyRi, keyCi, bss);
				xss.sheet.data.setStyleBorderPublic(valueRi, valueCi, bss);
				xss.sheet.sheetResetPublic();
			}
			$("#opinionIsOpen").val(true);
			$.simpleAlert("close");
		}, 300);
	} else if (jsonObj.dtype == "qrcode") {
		//二维码数据链
		var text = "{二维码数据链}";
		xss.cellText(selectedCellRi, selectedCellCi, text, currentSheetIndex, true).reRender();
	}
	//当拖拽时
	$(".x-spreadsheet-overlayer").off('dragenter');
	
}

function setAndValidCell(type, ri, ci, text, sheetIndex) {
}

function saveSheetData() {
	var data = xss.getData();
	var paperSet = data.paperSet;
	// Bug #63356
	if (paperSet.waterMark.type == "text") {
		if (paperSet.waterMark.content.indexOf("data:image/") != -1 && paperSet.waterMark.content.indexOf("base64") != -1) {
			data.paperSet.waterMark.content = "";
		}
	} else if (paperSet.waterMark.type == "image") {
	}
	if (paperSet.header.isOpen) {
		var headerLine = document.querySelector('#header-line').value;
		if (parseInt(headerLine) > 1) {
			$.simpleAlert("页眉横线不允许超过1mm", "info", 2000);
			return false;
		}
		var headerX = paperSet.header.content.indexOf("{页码}");
		var headerY = paperSet.header.content.indexOf("{总页数}");
		if (headerX != -1 && headerY != -1 && headerY < headerX) {
			$.simpleAlert("请将页眉内容中的变量'{页码}'放在变量'{总页数}'之前", "info", 2000);
			return false;
		}
	}
	if (paperSet.footer.isOpen) {
		var footerLine = document.querySelector('#footer-line').value;
		if (parseInt(footerLine) > 1) {
			$.simpleAlert("页脚横线不允许超过1mm", "info", 2000);
			return false;
		}
		var footerX = paperSet.footer.content.indexOf("{页码}");
		var footerY = paperSet.footer.content.indexOf("{总页数}");
		if (footerX != -1 && footerY != -1 && footerY < footerX) {
			$.simpleAlert("请将页脚内容中的变量'{页码}'放在变量'{总页数}'之前", "info", 2000);
			return false;
		}
	}
	if (isEnterprise) {
		if (paperSet.waterMark.isOpen) {
			var waterMarkOpacity = document.querySelector('#waterMark-opacity').value;
			maxWaterMarkOpacity = parseFloat(maxWaterMarkOpacity);
			if (parseFloat(waterMarkOpacity) > maxWaterMarkOpacity) {
				$.simpleAlert("水印透明度不允许超过" + maxWaterMarkOpacity, "info", 2000);
				return false;
			}
		}
	}
	
	var paddingTop = paperSet.padding.top + "";
	var paddingBottom = paperSet.padding.bottom + "";
	var paddingLeft = paperSet.padding.left + "";
	var paddingRight = paperSet.padding.right + "";
	if (!paddingTop) {
		$.simpleAlert("页面上边距不允许为空", "info", 2000);
		return false;
	}
	if (!paddingBottom) {
		$.simpleAlert("页面下边距不允许为空", "info", 2000);
		return false;
	}
	if (!paddingRight) {
		$.simpleAlert("页面左边距不允许为空", "info", 2000);
		return false;
	}
	if (!paddingRight) {
		$.simpleAlert("页面右边距不允许为空", "info", 2000);
		return false;
	}
	var sheetData = JSON.stringify(data);
	//var sheetData = getSheetData();
	var opinionData = getOpinionData();
	var opinionStr = JSON.stringify(opinionData);
	var sid = $("#sid").val();
	var params = {
		id: templateId,
		content: sheetData,
		customOpinion: opinionStr
	};
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.formprint_save_design_data';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			$.simpleAlert("保存成功", responseObject['result']);
			isSave = true;
			oldTplContent =  xss.getData();
			oldTplContent = JSON.stringify(oldTplContent);
			//window.parent.postMessage("saveSuccess", "*");
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
	return false;
}

function resetSheetData() {
	var data = {
		"paperSet": {
			"size": {
				"type": "A4",
				"width": 210,
				"height": 297
			},
			"orientation": "landscape",
			"margin": {
				"top": 20,
				"bottom": 20,
				"left": 20,
				"right": 20
			}
		},
		"sheetData": [
			{
				"name": "sheet1",
				"freeze": "A1"
			}]
	};
	xss.loadData(data);//加载数据
}

function getSheetData() {
	var data = xss.getData();
	var sdata = JSON.stringify(data);
	return sdata;
}

function getOpinionData() {
	if(!opinionDlgIsOpen){
		return customOpinion;
	}
	var opinionObj = {};
	var opinionIsOpen = $("#opinionIsOpen").val();
	if (opinionIsOpen == "true") {
		opinionObj.isOpen = opinionIsOpen;
		opinionObj.node = $("#customOpinionNode").val();
		opinionObj.operate = $("#customOpinionOperate").val();
		opinionObj.unCommentOperate = $("#unCommentOperate").val();
		opinionObj.sign = $("#customOpinionSign").val();
	}
	return opinionObj;
}

function resizeFormPrintSheet() {
	var xssWidth = document.documentElement.clientWidth;
	var leftW = 0
	if ($(".design-tpl-left-panel").is(":visible") == true) {
		leftW = 200;
	}
	if (templateType == "1") {
		xssWidth = xssWidth - leftW - 5;
	} else {
		xssWidth = xssWidth - 5;
	}
	var xssHeight = document.documentElement.clientHeight;


	var view = {
		height: function () {
			return xssHeight;
		},
		width: function () {
			return xssWidth;
		}
	};
	xss.resize(view);

	$(".design-tpl-left-panel").css("height",xssHeight+"px");
	$(".awsui-sidebar-collapse").css("height",xssHeight+"px");

}


function filterInValidData() {
 	var newData = xss.getData().sheetData;
 	for (var i = 0; i < newData.length; i++) {
		var rowsArr = newData[i].rows;
		var cols = newData[i].cols.len;
		for (var r = 0; r < rowsArr.len; r++) {
			if (rowsArr[r] != undefined) {
				var eachRow = rowsArr[r];
				var cells = eachRow.cells
				for (var c = 0; c < cols; c++) {
					var eachCell = cells[c];
					if (eachCell != undefined  && (eachCell.text==""|| eachCell.text==undefined)) {
						delete eachCell.title;
 					}
				}
			}
		}
	}

}

var mergeArray = [];

function getMergeArray(sheetData) {
	var resultArray = [];
	for (var s = 0; s < sheetData.length; s++) {
		var rowsArr = sheetData[s].rows;
		var cols = sheetData[s].cols.len;
		for (var r = 0; r < rowsArr.len; r++) {
			if (rowsArr[r] != undefined) {
				var eachRow = rowsArr[r];
				var cells = eachRow.cells
				for (var c = 0; c < cols; c++) {
					var eachCell = cells[c];
					if (eachCell != undefined && eachCell.merge != undefined) {
						var merge = eachCell.merge;
						var rnum = merge[0];//3  4行2列
						var cnum = merge[1];//1
						for (var mr = 0; mr <= rnum; mr++) {
							for (var mc = 0; mc <= cnum; mc++) {
								var isMerge = true;
								var isFirst = false;
								if (mr == 0 && mc == 0) {
									isFirst = true;
								}
								var eachMerge = {ri: r + mr, ci: c + mc, isMerge: isMerge, isFirst: isFirst, firstR: r, firstC: c, rNum: rnum, cNum: cnum};
								resultArray.push(eachMerge);
							}
						}
					}
				}
			}
		}
	}
	mergeArray = resultArray;
	return resultArray;
}

function getMergeInfo(sheetData, si, ri, ci) {
	for (var s = 0; s < sheetData.length; s++) {
		if (si == s) {
			var rowsArr = sheetData[s].rows;
			var cols = sheetData[s].cols.len;
			for (var r = 0; r < rowsArr.len; r++) {
				if (ri == r) {
					if (rowsArr[r] != undefined) {
						var eachRow = rowsArr[r];
						var cells = eachRow.cells
						for (var c = 0; c < cols; c++) {
							if (ci == c) {
								var eachCell = cells[c];
								if (eachCell != undefined && eachCell.merge != undefined) {
									var merge = eachCell.merge;
									console.log(merge[0]);
									console.log(merge[1]);
								}
							}
						}
					}
				}
			}
		}
	}
}


function removeJsonDatasTitle(newData) {
	var allStr = "";
	//var orginData = xss.getData().sheetData;
	//var  newData = JSON.parse(JSON.stringify(orginData))
	for (var i = 0; i < newData.length; i++) {
		var rowsArr = newData[i].rows;
		var cols = newData[i].cols.len;
		for (var r = 0; r < rowsArr.len; r++) {
			if (rowsArr[r] != undefined) {
				var eachRow = rowsArr[r];
				var cells = eachRow.cells
				for (var c = 0; c < cols; c++) {
					var eachCell = cells[c];
					if (eachCell != undefined) {
						delete eachCell.title;
						allStr += JSON.stringify(eachCell);
					}
				}
			}
		}
	}
	//allStr = JSON.stringify(newData);
	return allStr;
}

function chargeFieldVarIsExist(newData, fieldVar) {
	var allStr = removeJsonDatasTitle(newData);
	if (allStr.indexOf(fieldVar) != -1) {
		return true;
	} else {
		return false;
	}
}

function chargeAllSourceData() {
	var orginData = xss.getData().sheetData;
	var newData = JSON.parse(JSON.stringify(orginData));
	var allStr = removeJsonDatasTitle(newData);
	$(".existcls").each(function (i, ele) {
		var fieldVar = $(ele).attr("fieldvar");
		var flag = false;
		if (allStr.indexOf(fieldVar) != -1) {
			flag = true;
		} else {
			flag = false;
		}
		if (flag) {
			$(ele).removeClass("existMarkHide");
			$(ele).addClass("existMarkShow");
		} else {
			$(ele).removeClass("existMarkShow");
			$(ele).addClass("existMarkHide");
		}
	});
}
