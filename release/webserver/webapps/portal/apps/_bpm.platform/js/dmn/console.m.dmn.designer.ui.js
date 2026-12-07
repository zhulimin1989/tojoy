/** 该js中存放与设计器ui相关的方法*/
var searchTr = 0; //记录查找的当前行号+1
var searchTd = 1; //记录查找的当前列号+1
var vHOffsetStatus = false; //记录版本历史框是否需要偏移
var mlOffsetStatus = false; //记录更多框是否需要偏移
$(document).ready(function() {
	var dmnDefId = $("#dmnDefId").val();
	var sid = $("#sid").val();
	var appId = $("#appId").val();
	var dmnDefName = $("#dmnDefName").val();
	if (typeof (extendInfo) != "") {
		var info = awsui.decode(extendInfo);
		if(info.versionStatus == 2 || isReadOnlyAppAuth){
			setDesignerReadonly(false);
		}
	}
	initToolbarButtonEvent(sid,appId,dmnDefId,dmnDefName);
})

function initToolbarButtonEvent(sid,appId,dmnDefId,dmnDefName) {
	//基本信息设置按钮
	$("#toolbar-globalproperties").click(function () {
		var url = "./w?sid=" + sid + "&cmd=CONSOLE_M_DMN_DESIGNER_PROPERTIES_PAGE&dmnDefId=" + dmnDefId + "&appId=" + appId;
		$("#globalPropertiesDlg").dialog({
			width: 750,
			height: 450,
			title: "基本属性",
			scrollDiv:$("#globalPropertiesDlg"),
			buttons: [{
				text: "确定", cls: "blue", handler: function () {
					DMNBiz.saveDmnProperties();
				}
			}, {
				text: "关闭", handler: function () {
					$("#globalPropertiesDlg").dialog("close");
				}
			}
			]
		});
		$("#dmn_properties_page_frame").attr("src", url);
		$("#globalPropertiesDlg .dlg-button").append("<span class='IDSpan' style='float: left'>ID:<input type='text' class='IDInput' onclick='$(this).select();' readonly='readonly' value='" + dmnDefId + "' /></span>");
	});
	
	//版本管理按钮
	$("#toolbar-version-history").popBox({
		content: "<div id='dmnVersionListContent'></div>",
		position: 'bottom-left',
		width: 307,
		height: 287,
		cache:false,
		callback: function (item) {
			DMNBiz.getDmnVersionList(sid,appId,dmnDefId);
			//第一次加载需要修改版本列表的popbox样式
			if(!vHOffsetStatus){
				$(item).css("padding", "0px");
				var historyLeft = $(item).css("left");
				if (historyLeft.indexOf("px") > -1) {
					historyLeft = historyLeft.replace("px", "");
				}
				historyLeft = Number(historyLeft) + 30;
				$(item).css("left", historyLeft + "px");
				var arrowLeft = $(item).find(".arrow").css("left");
				if (arrowLeft.indexOf("px") > -1) {
					arrowLeft = arrowLeft.replace("px", "");
				}
				arrowLeft = Number(arrowLeft) - 30;
				$(item).find(".arrow").css("left", arrowLeft + "px");
				$(item).find(".awsui-public-box-content").css("padding-top", "0px");
				vHOffsetStatus = true;
			}
		}
	});
	
	//决策表查找按钮
	$("#table_search").click(function () {
		var content = $("#decisionTableSearch").val();
		if (content != "") {
			var isSearched = false;
			var currentView = dmnModeler.getActiveViewer()._container;
			var trList = $(currentView).find("table >tbody").children("tr");
			if (searchTr > 0) {
				var tdArr = trList.eq(searchTr - 1).find("td");
				for (var y = searchTd; y < tdArr.length; y++) {
					var td = tdArr.eq(y).find("div.content-editable");
					if (typeof (td) != "undefined") {
						var tdText = td.text();
						if (typeof (tdText) != 'undefined' && tdText == content) {
							searchTd = y + 1;
							$(td).click();
							isSearched = true;
							break;
						}
					}
				}
			}
			if (!isSearched) {
				var isBreak = false;
				for (var i = searchTr; i < trList.length; i++) {
					var tdArr = trList.eq(i).find("td");
					for (var y = 0; y < tdArr.length; y++) {
						var td = tdArr.eq(y).find("div.content-editable");
						if (typeof (td) != "undefined") {
							var tdText = td.text();
							if (typeof (tdText) != 'undefined' && tdText == content) {
								searchTr = i + 1;
								searchTd = y + 1;
								$(td).click();
								isBreak = true;
								break;
							}
						}
					}
					if (isBreak) {
						break;
					}
				}
				//全部查找完，从头查找
				if (!isBreak) {
					searchTr = 0;
					searchTd = 1;
				}
			}
		}
	});
	
	//决策表替换按钮
	$("#table_replace").click(function () {
		isSave = false;
		var replaceContent = $("#decisionTableReplace").val();
		var currentView = dmnModeler.getActiveViewer()._container;
		var trList = $(currentView).find("table >tbody").children("tr");
		if (searchTr > 0 && searchTd > 0) {
			var currentElement = dmnModeler._activeView.element;
			if (typeof (currentElement) != "undefined" && dmnModeler._activeView.type == 'decisionTable') {
				var rule = currentElement.decisionLogic.rule[searchTr - 1];
				var ruleLength = rule.inputEntry.length;
				if (ruleLength > searchTd - 2) {
					var inputEntry = rule.inputEntry[searchTd - 2];
					if(replaceContent == ""){
						inputEntry.text = "";
					}else {
						var input = currentElement.decisionLogic.input[searchTd - 2];
						if(typeof(input.inputExpression.typeRef) !='undefined' && input.inputExpression.typeRef =='string' ){
							inputEntry.text = filterStringDoubleQuotes(replaceContent);
						}else {
							inputEntry.text = replaceContent;
						}
					}
				} else {
					var outputIndex = searchTd - ruleLength - 2;
					if(outputIndex > rule.outputEntry.length - 1){ //最后一列注释列
						rule.description = replaceContent;
					}else {
						var outputEntry = rule.outputEntry[outputIndex];
						if(replaceContent == ""){
							outputEntry.text = "";
						}else {
							outputEntry.text = '"'+ replaceContent + '"';
						}
					}
				}
			}
			var tdArr = trList.eq(searchTr - 1).find("td");
			var td = tdArr.eq(searchTd - 1).find("div.content-editable");
			if (typeof (td) != "undefined") {
				$(td).text(replaceContent);
			}
		}
		$("#table_search").click();
	});
	
	//决策表全部替换按钮
	$("#table_all_replace").click(function () {
		isSave = false;
		var searchContent = $("#decisionTableSearch").val();
		if(searchContent != ""){
			var replaceContent = $("#decisionTableReplace").val();
			var currentView = dmnModeler.getActiveViewer()._container;
			var trList = $(currentView).find("table >tbody").children("tr");
			for (var i = 0; i < trList.length; i++) {
				var tdArr = trList.eq(i).find("td");
				for (var y = 1; y < tdArr.length; y++) {
					var td = tdArr.eq(y).find("div.content-editable");
					if (typeof (td) != "undefined") {
						var tdText = td.text();
						if (typeof (tdText) != 'undefined' && tdText == searchContent) {
							var currentElement = dmnModeler._activeView.element;
							if (typeof (currentElement) != "undefined" && dmnModeler._activeView.type == 'decisionTable') {
								var rule = currentElement.decisionLogic.rule[i];
								var ruleLength = rule.inputEntry.length;
								if (ruleLength > y - 1) {
									var inputEntry = rule.inputEntry[y - 1];
									if(replaceContent == ""){
										inputEntry.text = "";
									}else {
										var input = currentElement.decisionLogic.input[y - 1];
										if(typeof(input.inputExpression.typeRef) !='undefined' && input.inputExpression.typeRef =='string' ){
											inputEntry.text = filterStringDoubleQuotes(replaceContent);
										}else {
											inputEntry.text = replaceContent;
										}
									}
								} else {
									var outputIndex = y - ruleLength - 1;
									if(outputIndex > rule.outputEntry.length - 1){ //最后一列注释列
										rule.description = replaceContent;
									}else {
										var outputEntry = rule.outputEntry[outputIndex];
										if(replaceContent == ""){
											outputEntry.text = "";
										}else {
											outputEntry.text = '"'+ replaceContent + '"';
										}
									}
								}
							}
							$(td).text(replaceContent);
						}
					}
				}
			}
		}
	});
	
	//左侧决策表更多下拉框按钮
	$("#toolbar-moremenu").popBox({
		content: "<div id='decisionTableMenuContent'></div>",
		position: 'bottom-right',
		width: 271,
		height: 243,
		cache:false,
		callback: function (item) {
			DMNBiz.getDmnMoreMenuList();
			//第一次加载需要修改版本列表的popbox样式
			if(!mlOffsetStatus){
				$(item).css("padding", "0px");
				var historyLeft = $(item).css("left");
				if (historyLeft.indexOf("px") > -1) {
					historyLeft = historyLeft.replace("px", "");
				}
				historyLeft = Number(historyLeft) - 2;
				$(item).css("left", historyLeft + "px");
				var arrowLeft = $(item).find(".arrow").css("left");
				if (arrowLeft.indexOf("px") > -1) {
					arrowLeft = arrowLeft.replace("px", "");
				}
				arrowLeft = Number(arrowLeft) + 2;
				$(item).find(".arrow").css("left", arrowLeft + "px");
				$(item).find(".awsui-public-box-content").css("padding-top", "0px");
				mlOffsetStatus = true;
			}
		}
	});
	
	//运行按钮
	$("#toolbar-run").on("click", function(){
		var dmnXml = "";
		dmnModeler.saveXML({ format: true }, function(err, xml) {
			dmnXml = xml;
		});
		var validateFlag = DMNDesigner.validateDiagram(dmnXml,openRunTestSidebar);
		if(!validateFlag){
			$.simpleAlert("close");
			return false;
		}else{
			DMNDesigner.closePromptConsole();
		}
	});
	
	$(".designer-tabs-items-prev").on("click", function(){
		var left = $(".designer-tabs-items-prev").offset().left;
		var current_left = $("#designer_bottom_tab").find("div:first").offset().left;
		var firstWidth = $("#designer_bottom_tab").find("div:first").outerWidth();
		if (parseFloat(current_left) >= parseFloat(left)) {
			$(".designer-tabs-items-prev").addClass("hide");
			return;
		}else {
			$(".designer-tabs-items-next").removeClass("hide");
			var tabLeft = $("#designer_bottom_tab").css("left").replace("px","")
			left = parseFloat(tabLeft) + firstWidth;
			if(left >= 0){
				$(".designer-tabs-items-prev").addClass("hide");
				$("#designer_bottom_tab").css("left",0);
			}else {
				$("#designer_bottom_tab").css("left",left);
			}
		}
	});
	
	$(".designer-tabs-items-next").on("click", function(){
		var left = $(".designer-tabs-items-next").offset().left;
		var current_left = $("#designer_bottom_tab").find("div:last").offset().left;
		var lastWidth = $("#designer_bottom_tab").find("div:last").outerWidth();
		if (parseFloat(current_left + lastWidth) <= parseFloat(left)) {
			$(".designer-tabs-items-next").addClass("hide");
			return;
		}else {
			$(".designer-tabs-items-prev").removeClass("hide");
			var tabLeft = $("#designer_bottom_tab").css("left").replace("px","");
			left = parseFloat(tabLeft) - lastWidth;
			$("#designer_bottom_tab").css("left",left);
		}
	});
	
	var tabHtml = "<div id=\""+dmnDefId+"\" class=\"tab open\" onclick='DMNDesigner.changeDesignerView(\""+dmnDefId+"\")'>"+dmnDefName+"</div>";
	$("#designer_bottom_tab").append(tabHtml);
}

//停用版只读
function setDesignerReadonly(isMask) {
	$("#designer_left_toolbar").hide();
	$("#designer_right_toolbar").hide();
	if (isMask) {
		$.mask();
		$("#window-mask").css("opacity", "0");
	}
}


//过滤修改下输入列字符串的英文逗号
//2,3变为"2","2"
//not(2,3)变为not("2","3")
function filterStringDoubleQuotes(value) {
	var textStr = "";
	if (value != '' && value.substring(0, 4) != 'not(') {
		var values = value.split(',');
		values.forEach(function (value) {
			textStr += '"' + value + '",';
		});
		textStr = textStr.substring(0, textStr.length - 1);
	} else {
		var matches = value.match(/^\s*not\((.*)\)\s*$/);
		if (matches) {
			var values = matches[1].split(',');
			values.forEach(function (value) {
				textStr += '"' + value + '",';
			});
			textStr = 'not(' + textStr.substring(0, textStr.length - 1) + ')';
		}
	}
	return textStr;
}

function openRunTestSidebar() {
	var dmnXml = "";
	dmnModeler.saveXML({ format: false }, function(err, xml) {
		dmnXml = xml;
	});
	dmnXml = dmnXml.replace(/[\n\r]/g,"");
	dmnXml = dmnXml.replace(/\'/g,"\\'");
	var activeView = dmnModeler.getActiveView();
	var dmnDefId = $("#dmnDefId").val();
	var sid = $("#sid").val();
	var appId = $("#appId").val();
	var params = {dmnDefId:dmnDefId,appId:appId,activeViewId:activeView.id};
	var url = './w';
	var html = "";
	html += '<html>';
	html += '<head>';
	html += '<title>loading...</title>';
	html += '<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">';
	html += '<body style="overflow:hidden;">';
	html += '<div id="propertiesMaker" style="position:absolute;top:0px;left:0px;height:100%;width:100%;background-color: #fff;z-index:789;user-select: none;"><div style="position: absolute;top: 45%;left: 47%;"><img src=\'../commons/img/waiting.gif\' style="width:60px;"/></div></div>'
	html += "<form action='" + url + "' method='post' target='_self' id='postData_form'>";
	html += "<input id='sid' name='sid' type='hidden' value='" + sid + "'/>";
	html += "<input id='cmd' name='cmd' type='hidden' value='CONSOLE_M_DMN_DECISION_TABLE_RUN_HOME'/>";
	html += "<input id='params' name='params' type='hidden' value='" + BASE64.encoder(escape(JSON.stringify(params))) + "'/>";
	html += "<textarea id='dmnXml' name='dmnXml' type='hidden'/>";
	html += "</form>";
	html += '</body>';
	html += '</html>';
	try {
		parent.parent.parent.$.openSidebar({
			url : "",
			title : activeView.name,
			closeText : "收起",
			width : "40%",
			isMode : true,
			color : "#ffffff",
			duration : "slow",
			topZone:"show",
			iframeId : "decision_table_run_content",
			onClose : function() {
				$.mask("close");
			},
			complete : function() {
				parent.parent.parent.$("#decision_table_run_content").prop('contentWindow').document.write(html);
				parent.parent.parent.$("#decision_table_run_content").prop('contentWindow').document.getElementById('dmnXml').value = dmnXml;
				setTimeout(function () {
					parent.parent.parent.$("#decision_table_run_content").prop('contentWindow').document.getElementById('postData_form').submit();
				}, 100);
			}
		});
		parent.parent.parent.$("#sidebar_content").parent().parent().css("z-index","299");
		//弹出框的遮罩部分点击时关闭侧边栏并且关闭遮罩
		$("#window-mask").click(function () {
			//触发父页面的遮罩点击事件，否则会有关闭弹出框，父页面还有遮罩的问题
			parent.parent.parent.$("#window-mask").click();
		});
	} catch (e) {
		openCurrentIframeRunTestSidebar();
	}
}


function openCurrentIframeRunTestSidebar() {
	var dmnXml = "";
	dmnModeler.saveXML({ format: false }, function(err, xml) {
		dmnXml = xml;
	});
	dmnXml = dmnXml.replace(/[\n]/g,"");
	var activeView = dmnModeler.getActiveView();
	var dmnDefId = $("#dmnDefId").val();
	var sid = $("#sid").val();
	var appId = $("#appId").val();
	var params = {dmnDefId:dmnDefId,appId:appId,activeViewId:activeView.id};
	var url = './w';
	var html = "";
	html += '<html>';
	html += '<head>';
	html += '<title>loading...</title>';
	html += '<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">';
	html += '<body style="overflow:hidden;">';
	html += '<div id="propertiesMaker" style="position:absolute;top:0px;left:0px;height:100%;width:100%;background-color: #fff;z-index:789;user-select: none;"><div style="position: absolute;top: 45%;left: 47%;"><img src=\'../commons/img/waiting.gif\' style="width:60px;"/></div></div>'
	html += "<form action='" + url + "' method='post' target='_self' id='postData_form'>";
	html += "<input id='sid' name='sid' type='hidden' value='" + sid + "'/>";
	html += "<input id='cmd' name='cmd' type='hidden' value='CONSOLE_M_DMN_DECISION_TABLE_RUN_HOME'/>";
	html += "<input id='params' name='params' type='hidden' value='" + BASE64.encoder(escape(JSON.stringify(params))) + "'/>";
	html += "<textarea id='dmnXml' name='dmnXml' type='hidden'/>";
	html += "</form>";
	html += '</body>';
	html += '</html>';
	$.mask();
	$.openSidebar({
		url : "",
		title : activeView.name,
		closeText : "收起",
		width : "40%",
		isMode : true,
		color : "#ffffff",
		duration : "slow",
		topZone:"show",
		iframeId : "decision_table_run_content",
		onClose : function() {
			$.mask("close");
		},
		complete : function() {
			$("#decision_table_run_content").prop('contentWindow').document.write(html);
			$("#decision_table_run_content").prop('contentWindow').document.getElementById('dmnXml').value = dmnXml;
			setTimeout(function () {
				$("#decision_table_run_content").prop('contentWindow').document.getElementById('postData_form').submit();
			}, 100);
		}
	});
	try {
		$("#sidebar_content").parent().parent().css("z-index","299");
	} catch (e) {
	}
	//弹出框的遮罩部分点击时关闭侧边栏并且关闭遮罩
	$("#window-mask").click(function () {
		//触发父页面的遮罩点击事件，否则会有关闭弹出框，父页面还有遮罩的问题
		$("#window-mask").click();
	});
}

//为易鲸云提供打开属性窗口
function showModelProperties() {
	var dmnDefId = $("#dmnDefId").val();
	var sid = $("#sid").val();
	var appId = $("#appId").val();
	//基本信息设置按钮
	var url = "./w?sid=" + sid + "&cmd=CONSOLE_M_DMN_DESIGNER_PROPERTIES_PAGE&dmnDefId=" + dmnDefId + "&appId=" + appId;
	$("#globalPropertiesDlg").dialog({
		width: 750,
		height: 450,
		title: "基本属性",
		scrollDiv: $("#globalPropertiesDlg"),
		buttons: [{
			text: "确定", cls: "blue", handler: function () {
				DMNBiz.saveDmnProperties();
			}
		}, {
			text: "关闭", handler: function () {
				$("#globalPropertiesDlg").dialog("close");
			}
		}
		]
	});
	$("#dmn_properties_page_frame").attr("src", url);
	$("#globalPropertiesDlg .dlg-button").append("<span class='IDSpan' style='float: left'>ID:<input type='text' class='IDInput' onclick='$(this).select();' readonly='readonly' value='" + dmnDefId + "' /></span>");
}

//为易鲸云提供获取图标
function getIconfont() {
	var iconJson = {"code": "&#xe8b2;", "color": "#3380E6"};
	return iconJson;
}

//为易鲸云提供修改决策模型名称
function modifyModelDefName(name) {
	if (typeof (name) != "undefined" && name != "") {
		$("#dmnDefName").val(name);
		$("#toolbar-drd-title").text(name);
		$(".dmn-definitions .dmn-definitions-name").text(name);
		var currentDefinitions = dmnModeler.getDefinitions();
		currentDefinitions.name = name;
		dmnModeler._setDefinitions(currentDefinitions);
		dmnModeler._updateViews();
		$("#designer_bottom_tab div").each(function (index, item) {
			if (item.id == $("#dmnDefId").val()) {
				item.innerText = name;
			}
		});
	}
}