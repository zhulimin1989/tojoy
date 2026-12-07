$(document).ready(function () {
	initDesignView();
	if (cmd != '') {
		var cmds = cmd.split(',');
		for (var i = 0; i < cmds.length; i++) {
			$("#" + cmds[i]).atFormula({
				sid: frmMain.sid.value
			});
		}
	}
	selectNode(selId == "" ? false : selId);
	//由于浏览器加载机制问题,如果有滚动条需重新初始化
	initLayout();
	$(window).on('resize', function (e) {
		initLayout();
	});
	$(".nodeDiv").css("max-height", $("#leftDiv").height() - 30 - 20);
	sortEvent();
	if (typeof isReadOnlyAppAuth != "undefined" && isReadOnlyAppAuth) {
		$("#saveDataSchemeBtn,#addDataSchemeBtn").remove();
		$("td[id^=nodename] font").removeAttr("onclick");
	}
});

function sortEvent() {
	$("img[name=dwdown],img[name=dwup]").bind("mouseover", function () {
		if (this.name == "dwdown") {
			this.src = "../commons/js/jquery/themes/default/ui/images/dw_downd.png";
		} else {
			this.src = "../commons/js/jquery/themes/default/ui/images/dw_upd.png";
		}
	});
	$("img[name=dwup],img[name=dwdown]").bind("mouseout", function () {
		if (this.name == "dwdown") {
			this.src = "../commons/js/jquery/themes/default/ui/images/dw_down.png";
		} else {
			this.src = "../commons/js/jquery/themes/default/ui/images/dw_up.png";
		}
	});
}

// 布局
var newWin;
var deletedActivityDefId;
var templeStepId;
var cmdtempleStepId;
var isDelete = false;
var isNew = false;
var propertiesJSON = "";

function initLayout() {
	if ($("#leftDiv").height() < $("#leftDiv").get(0).scrollHeight) {
		$("#leftDiv").width($("#leftDiv").width(293));
	} else {
		$("#leftDiv").width($("#leftDiv").width(280));
	}
	$(window).layout({
		head: {
			target: "#headDiv",
			height: "40px"
		},
		left: {
			target: "#leftDiv",
			closable: false
		},
		right: {
			target: "#rightDiv"
		}
	});
}

function initDesignView() {
	initLayout();
	$("#saveDataSchemeBtn").bind("click", function () {
		saveNode();
	});
	$("#addDataSchemeBtn").bind("click", function () {
		handleAdd();
	});
	$("#openProcessPropertyBtn").bind("click", function () {
		handleAttribute();
	});
	$("#debugBtn").bind("click", function () {
		handleWfRun();
	});
	$("#enterDWBtn").bind("click", function () {
		inDataWindow();
	});
	var engineType = document.getElementById("engineType").value;
	if (engineType == "1") {
		$("#workFlowTypeTBDiv").show();
	}
}

//添加节点
function handleAdd() {
	$("#addDataScheme_Dialog").dialog({
		buttons: [{
			text: 确定,
			cls: "blue",
			handler: function () {
				var dataplan = document.getElementById("dataplan").value;
				var expressioncontent = document.getElementById("expressioncontent").value;
				if (dataplan == "") {
					$.simpleAlert("[" + 数据方案名称 + "]" + 不允许为空, "info", 2000);
					return false;
				} else {
					if (/[\|\'\"\+\*\/\%\^\=\\\!\&\:\;\~\`\#\<\>\$]+/.test(dataplan)) {
						$.simpleAlert("[" + 数据方案名称 + "]" + 不能包含 + "|'\"+*/%^=\\!&:;~`#<>$" + 等字符, "info", 2000);
						return false;
					}
					createNode(dataplan, expressioncontent);
				}
			}
		}, {
			text: 关闭,
			handler: function () {
				$("#addDataScheme_Dialog").dialog('close');
				//window.location = encodeURI("./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_M_DW_DESIGN_DATASCHEME_PAGE&processGroupName=" + frmMain.processGroupName.value + "&title=" + viewTitle + "&processGroupId=" + frmMain.processGroupId.value + "&processDefId=" + frmMain.processDefId.value);
			}
		}]
	});
	$("#expressioncontent").atFormula({
		sid: frmMain.sid.value
	});
	$("#expressioncontent").addClass("awsui-at");
	var txt2 = document.getElementById("expressioncontent");
	txt2.style.height = "60px";
	txt2.style.overflow = "auto";
	return true;
}

// 创建数据窗口模型
function inDataWindow() {
	try {
		var sid = $("#sid").val();
		var appId = $("#appId").val();
		var processDefId = $("#processDefId").val();
		var url = "./w?sid=" + sid + "&cmd=CONSOLE_M_DW_DESIGN_PAGE&processDefId=" + processDefId + "&processGroupName=" + processGroupName + "&processGroupId=" + processGroupId + "&title=" + viewTitle + "&appId=" + $("#appId").val();
		parent.createViewTab("DataWindow" + processDefId, "<i class='awsui-iconfont' style='color:#5bc376;font-size: 16px;padding-right: 5px;'>&#59804;</i> " + viewTitle, "", url);
	} catch (e) {
		$.simpleAlert(当前设计窗口不支持该操作, "info", 2000);
	}
}

// 新建节点
function createNode(nodeName, expressioncontent) {
	var processDefId = document.getElementById('processDefId').value;
	var activityDefId = "";
	var nodeNO = document.getElementById('nodeNo').value;
	disableAll();
	$.simpleAlert(正在提交数据请稍候 + "...", "loading");
	awsui.ajax.request({
		url: './jd',
		type: 'POST',
		dataType: "json",
		alert: false,
		data: {
			sid: document.getElementById('sid').value,
			cmd: "CONSOLE_M_DW_DESIGN_NODE_CREATE",
			appId: $("#appId").val(),
			nodeName: nodeName,
			processDefId: processDefId,
			activityDefId: activityDefId,
			expressioncontent: expressioncontent,
			nodeno: parseInt(nodeNO) + 1,
			proccessProperties: JSON.stringify(processProperties)
		},
		success: function (ro) {
			$.simpleAlert("close");
			var cmds = ro.data.cmds.split(',');
			var newstepId;
			// 用做来或者新增加的方案的ID
			if (cmds.length > 0) {
				$.simpleAlert(添加成功, "ok", 2000);
				newstepId = cmds[cmds.length - 1].replace(/^ExtendCode/g, "");
				document.getElementById("delid").value = newstepId;
				enableAll();
				refreshHtml(true, newstepId);
				return false;
			}
		}
	});
}

// 删除节点
function handledelete(elementId, e) {
	var len = jQuery("div[class*='xboxcontent']").length;
	if (len == 1) {
		$.simpleAlert(最后一个数据方案不能删除, "info", 2000);
		return;
	}
	awsui.MessageBox.confirm(提示, 是否删除所选的数据方案 + "？", function () {
		$.simpleAlert(正在提交数据请稍候 + "...", "loading");
		var activityDefId;
		activityDefId = elementId;
		var processDefId = document.getElementById('processDefId').value;
		if (activityDefId == '') {
			$.simpleAlert(请选择要删除的数据方案, "info", 2000);
			return false;
		}
		isDelete = true;
		awsui.ajax.request({
			url: './jd',
			type: 'POST',
			dataType: "json",
			alert: false,
			data: {
				sid: document.getElementById('sid').value,
				cmd: "CONSOLE_M_DW_DESIGN_NODE_REMOVE",
				processDefId: processDefId,
				appId: $("#appId").val(),
				activityDefId: activityDefId
			},
			success: function (ro) {
				$.simpleAlert("close");
				if (ro.msg == '0') {
					$.simpleAlert(最后一个数据方案不能删除, "info", 2000);
					return false;
				} else {
					f = true;
					parent.$.simpleAlert(删除成功, "ok", 2000);
					var obj = $("#content_" + elementId);
					if (obj.hasClass("selected")) {
						refreshHtml(true);
					}
					obj.remove();
					sortEvent();
				}
			},
			alert: false
		});
	});
	cancelEvent(e);
	return false;
}

function refreshNodeList(processDefId, inNew) {
	var processGroupName = document.getElementById('processGroupName').value;
	awsui.ajax.request({
		url: './w',
		type: 'POST',
		data: {
			sid: document.getElementById('sid').value,
			cmd: "CONSOLE_M_DW_DESIGN_LEFTVIEW_HTML",
			processGroupName: processGroupName,
			title: "",
			processDefId: processDefId
		},
		success: function (msg) {
			if (msg == 'ajax_fail') {
				$.simpleAlert("【' + categoryName + '】" + 模型分类已存在, "error", "no");
				return false;
			}
			document.getElementById('nodelist1').innerHTML = msg;
			//让新增的数据方案处于选中的状态
			var divObjs = document.getElementsByTagName('div');
			for (var i = 0; i < divObjs.length; i++) {
				if (divObjs[i].getAttribute("name") == document.getElementById("delid").value) {
					$(divObjs[i]).find('b.b3')[0].style.background = '#FBEEC3';
					$(divObjs[i]).find('b.b4')[0].style.background = '#FBEEC3';
					$(divObjs[i]).find("*[class=contentb]")[0].style.background = '#FBEEC3';
				}
			}
			commonCmd();
		}
	});
}

function refreshPage(processDefId) {
	var processGroupName = document.getElementById('processGroupName').value;
	awsui.ajax.request({
		url: './w',
		type: 'POST',
		data: {
			cmd: "CONSOLE_M_DW_DESIGN_DATASCHEME_PAGE",
			processGroupName: processGroupName,
			processGroupId: processGroupId,
			title: "",
			processDefId: processDefId
		},
		success: function (msg) {
			if (msg == 'ajax_fail') {
				$.simpleAlert("【' + categoryName + '】" + 模型分类已存在, "error", "no");
				return false;
			}
		}
	});
}

//全局属性
function handleAttribute() {
	var buttons = [];
	if (!isReadOnlyAppAuth) {
		buttons.push({
			text: 确定,
			cls: "blue",
			handler: function () {
				saveData();
			}
		})
	}
	buttons.push({
		text: 取消,
		handler: function () {
			$("#processPropertyp_Dialog").dialog('close');
		}
	});
	var heigthdoc = $(document).height();
	heigthdoc -= 100;
	heigthdoc = heigthdoc > 600 ? 600 : heigthdoc;
	//$("#processPropertyp_Dialog").height(heigthdoc);
	$("#processPropertyp_Dialog").dialog({
		width: 950,
		height: heigthdoc,
		buttons: buttons,
		title: 属性配置
	});
	$("#processPropertyp_Dialog").find(".dialog-wrap").css("border", "0");
	var sessionId = $('#sid').val();
	var processDefId = $('#processDefId').val();
	var extendParamJson = JSON.stringify({
		processDefId: processDefId,
		processName: processDefTitle,
		processGroupName: $("#processGroupName").val(),
		categoryName: categoryName,
		processProperties: processProperties,
		nodeList: nodeUserTaskList
	});
	var html = "<form action='./w' method='post' target='_self' id='postData_form1'>";
	html += "<input id='sid' name='sid' type='hidden' value='" + sessionId + "'/>";
	html += "<input id='appId' name='appId' type='hidden' value='" + $("#appId").val() + "'/>";
	html += "<input id='cmd' name='cmd' type='hidden' value='CONSOLE_M_DW_PROCESS_DESIGN_GLOBAL_OPEN'/>";
	html += "<input id='processDefId' name='processDefId' type='hidden' value='" + processDefId + "'/>";
	html += "<input id='extendParamJson' name='extendParamJson' type='hidden' value='" + extendParamJson + "'/>";
	html += "</form>";
	$("#processPropertyp_iframe")[0].contentWindow.document.write(html);
	$("#processPropertyp_iframe")[0].contentWindow.document.getElementById("postData_form1").submit();
}

function saveData() {
	var jsonStr;
	var tempJson = getJSONProperties();
	if (!tempJson) {
		return false;
	}
	jsonStr = tempJson;
	//页面保存后的json
	var processDefId = $("#processDefId").val();
	var sid = $("#sid").val();
	awsui.ajax.request({
		url: './jd',
		type: 'POST',
		dataType: "json",
		alert: false,
		data: {
			sid: sid,
			appId: $("#appId").val(),
			cmd: "CONSOLE_M_DW_PROCESS_DESIGN_GLOBAL_SAVE",
			processDefId: processDefId,
			targetParamJson: jsonStr,
			sourceParamJson: JSON.stringify(processProperties)
		},
		success: function (ro) {
			if (ro.data.flag) {
				processProperties = ro.data.source;
				setTimeout(function () {
					$.simpleAlert(保存成功, "ok", 2000);
				}, 1);
				$("#processPropertyp_Dialog").dialog('close');
			}
		}
	});
	propertiesJSON = jsonStr;
}

function getJSONProperties() {
	var obj = document.getElementById("processPropertyp_iframe").contentWindow;
	//基本属性
	var processName = $.trim(obj.$("#processName").val());
	if (processName == "") {
		$.simpleAlert("[" + 名称 + "]" + 不允许为空, "info", 2000);
		return false;
	}
	//校验是否存在引号
	if (processName.indexOf('\"') > -1 || processName.indexOf('\'') > -1) {
		$.simpleAlert("[" + 名称 + "]" + 不允许包含英文单引号和双引号, "info", 2000);
		return false;
	}
	var processAdministrator = $.trim(obj.$("#processAdministrator").val());
	//校验用户名是否合法 是否存在
	if (processAdministrator != "") {
		var r = checkUser(processAdministrator);
		if (r == false) {
			return false;
		}
	} else {
		$.simpleAlert("[" + 流程管理员 + "]" + 不允许为空, "info", 2000);
		return false;
	}
	var taskOpenType = $.trim(obj.$("#taskOpenType").val());
	try {
		obj.initRT();
	} catch (e) {
	}
	try {
		obj.initDataTrigger();
	} catch (e) {
	}
	try {
		obj.initVar();
	} catch (e) {
	}
	try {
		obj.initButton();
	} catch (e) {
	}
	try {
		obj.initImpExp();
	} catch (e) {
	}
	try {
		obj.initMessage();
	} catch (e) {
	}
	try {
		obj.setExtendProperty();
	} catch (e) {
	}
	try {
		obj.setTaskName();
	} catch (e) {
	}
	var formInputArray = obj.document.getElementById('frmMain').elements;
	var returnjson = obj.getJsonStr(formInputArray);
	return returnjson;
}

//检测用户名是否有效
function checkUser(userIds) {
	var re = true;
	var sid = $("#sid").val();
	var params = {
		sid: sid,
		cmd: "CONSOLE_M_PROCESS_DESIGNER_CHECKUSER",
		userIds: userIds
	};
	$.ajax({
		url: "./jd",
		async: false,
		data: params,
		success: function (r) {
			var data = r.data;
			var msg = r.msg;
			var result = r.result;
			if (data.isExist == false) {
				$.simpleAlert(msg, result, 2000);
				re = false;
			}
		}
	});
	return re;
}

// 运行
function handleWfRun() {
	var sessionId = document.getElementById('sid').value;
	var processDefId = document.getElementById('processDefId').value;
	var url = encodeURI("./w?sid=" + sessionId + "&cmd=CLIENT_BPM_WORKLIST_MAIN&processGroupId=" + processGroupId + "&boxTitle=" + processGroupName);
	try {
		parent.createViewTab(processDefId, processGroupName + "-Worklist", "", url, "WorkFlowRunFrame_" + processDefId);
	} catch (e) {
		$.simpleAlert(当前设计窗口不支持该操作, "info", 2000);
	}
}

function edit(node, evt) {
	//如果正在编辑
	if ($("#inputdata").length > 0) {
		cancelEvent(evt);
		return;
	}
	var nodename = $(node).text();
	var nodeNo = $("#" + node.parentNode.id.replace("nodename", "content_")).attr("no");
	if (nodeNo == "1") {
		nodename = nodename.replace(/\(默认\)$/, "");
	}
	var HigherLevelNode = node.parentNode;
	node.parentNode.innerHTML = "<input type='text' value='" + nodename + "' id='inputdata' style='width:160px;' maxlength='100'  class ='awsui-textbox' onblur ='missBlur(this,event," + nodeNo + ")' onclick='cancelEvent(event)' onkeydown ='keydown(this,event)'>";
	HigherLevelNode.childNodes[0].focus();
	HigherLevelNode.childNodes[0].select();
	cancelEvent(evt);
}

function showTriesLimit(node, evt) {
	if (node.parentNode.parentNode.childNodes[0].childNodes[1].checked == false) {
		node.parentNode.parentNode.childNodes[0].childNodes[1].checked = false;
		node.parentNode.parentNode.childNodes[1].style.display = "none";
	} else {
		node.parentNode.parentNode.childNodes[0].childNodes[1].checked == true;
		node.parentNode.parentNode.childNodes[1].style.display = 'block';
	}
	cancelEvent(evt);
}

// 选中节点
function selectNode(elementId) {
	if (!elementId) {
		elementId = jQuery("div[class='xboxcontent']:first").attr("elementId");
	}
	$(".xboxcontent").each(function () {
		$(this).removeClass("selected");
	});
	var node = $("#content_" + elementId);
	node.addClass("selected");
	var elementName = $("#content_" + elementId).attr("elementName");
	var no = $("#content_" + elementId).attr("no");
	document.getElementById("delid").value = elementId;
	var processDefId = document.getElementById('processDefId').value;
	if (isDelete) {
		isDelete = false;
	} else {
		var elementProperties = getElementsPropertiesById(elementId);
		elementProperties = escape(JSON.stringify(elementProperties));
		var extendParamJson = JSON.stringify({
			processDefId: processDefId,
			processName: processDefTitle,
			elementName: elementName,
			processProperties: processProperties,
			elementProperties: elementProperties,
			nodeList: nodeUserTaskList,
			no: no,
			type: 'dw'
		});
		var url = './w';
		var sessionId = jQuery("#sid").val();
		var html = '';
		html = "<form action='" + url + "' method='post' target='_self' id='postData_form'>";
		html += "<input id='sid' name='sid' type='hidden' value='" + sessionId + "'/>";
		html += "<input id='appId' name='appId' type='hidden' value='" + $("#appId").val() + "'/>";
		html += "<input id='cmd' name='cmd' type='hidden' value='CONSOLE_M_PROCESS_DESIGNER_PROPERTIES_PAGE'/>";
		html += "<input id='propertyType' name='propertyType' type='hidden' value='userTask'/>";
		html += "<input id='operateType' name='operateType' type='hidden' value='edit'/>";
		html += "<input id='processDefId' name='processDefId' type='hidden' value='" + processDefId + "'/>";
		html += "<input id='elementId' name='elementId' type='hidden' value='" + elementId + "'/>";
		html += "<input id='extendParamJson' name='extendParamJson' type='hidden' value='" + escape(extendParamJson) + "'/>";
		html += "</form>";
		jQuery("#properties_frame")[0].contentWindow.document.write(html);
		jQuery("#properties_frame")[0].contentWindow.document.getElementById("postData_form").submit();
	}
}

function getElementsPropertiesById(elementId) {
	var jsonArray = elementsPropertiess;
	for (var i = 0; i < jsonArray.length; i++) {
		var json = jsonArray[i];
		if (json.id == elementId) {
			return json;
		}
	}
}

function downNode(e, id) {
	var thisDiv = $("#" + id);
	var thisNo = thisDiv.attr("no");
	var toNo = (parseInt(thisNo, 10) + 1);
	var exchangeDiv = $("div .xboxcontent[no=" + toNo + "]");
	exchangeDiv.after(thisDiv);
	resestNo();
	cancelEvent(e);
	return false;
}

function upNode(e, id) {
	var thisDiv = $("#" + id);
	var thisNo = thisDiv.attr("no");
	var toNo = (parseInt(thisNo, 10) - 1);
	var exchangeDiv = $("div .xboxcontent[no=" + toNo + "]");
	exchangeDiv.before(thisDiv);
	resestNo();
	cancelEvent(e);
	return false;
}

function resestNo() {
	var divs = $("div.xboxcontent");
	var usize = divs.size();
	divs.each(function (i) {
		$(this).attr("no", (i + 1));
		if (usize > 1) {
			var btd = $(this).find("td[name=buttonTd]");
			btd.find("img[name=dwup]").remove();
			btd.find("img[name=dwdown]").remove();
			var userTaskId = $(this).attr("id");
			if (i < usize - 1) {
				btd.prepend("<img  name=\"dwdown\" class=\"deleteimg\" src=\"../commons/js/jquery/themes/default/ui/images/dw_down.png\" onclick=\"downNode(event,'" + userTaskId + "')\">");
			}
			if (i > 0) {
				btd.prepend("<img name=\"dwup\" class=\"deleteimg\" src=\"../commons/js/jquery/themes/default/ui/images/dw_up.png\" onclick=\"upNode(event,'" + userTaskId + "')\">");
			}
		}
	});
	sortEvent();
}

// 保存
function saveNode() {
    debugger
	//如果正在编辑则不保存
	if ($("#inputdata").length > 0) {
		return;
	}
	var thisConfig = {};
	var otherConfig = [];
	var nc = false;
	$("#leftDiv div.nodeDiv div").each(function () {
		var node = $(this);
		var config = {};
		config.elementId = node.attr("id").replace("content_", "");
		// 节点的名称
		config.stepName = $("#nodename" + config.elementId).text();
		config.stepName = node.attr("no") == "1" ? config.stepName.replace(/\(默认\)$/, "") : config.stepName;
		config.no = node.attr("no");
		// 是否打印
		config.isPrint = node.find("#formPrint").prop("checked") ? '1' : '0';
		// 打印的次数
		var printTime = node.find("input[name='triesLimit']").val();
		if (printTime == "") {
			$.simpleAlert("[" + 次数限制 + "]" + 不允许为空, "info", 2000);
			nc = true;
			return false;
		}
		if (!/^\-{0,1}[0-9]*$/.test(printTime)) {
			$.simpleAlert("[" + 次数限制 + "]" + 不允许输入非整数, "info", 2000);
			nc = true;
			return false;
		}
		if (parseInt(printTime, 10) < -1) {
			printTime = -1;
		}
		config.printTime = printTime;
		// 扩展属性的值
		config.extendId = $("#ExtendCode" + config.elementId).val();
		//node.hasClass("selected") ? thisConfig = config : otherConfig.push(config);
		//otherConfig 携带所有数据
		if (node.hasClass("selected")) {
			thisConfig = config;
		}
		otherConfig.push(config);
	});
	if (nc) {
		return false;
	}
	saveModifyWithAjax(thisConfig, otherConfig);
}

function cancelEvent(evt) {
	var e = (evt) ? evt : window.event;
	if (window.event) {
		e.cancelBubble = true;
	} else {
		e.stopPropagation();
	}
}

BPMN_TYPE_USER_TASK = "userTask"; //定义属性
function saveModifyWithAjax(thisConfig, otherConfig) {
	var elementId = thisConfig.elementId;
	var stepName = thisConfig.stepName;
	var isPrint = thisConfig.isPrint;
	var printTime = thisConfig.printTime;
	var extendId = thisConfig.extendId;
	var pframe = jQuery("#properties_frame").get(0).contentWindow;
	pframe.saveProperties();
	var awsProperties = jQuery("#properties_frame").contents().find("#bussess").val();
	var jsonstr = propertiesJSON == "" ? JSON.stringify(processProperties) : propertiesJSON;
	var params = {
		sid: $('#sid').val(),
		cmd: 'CONSOLE_M_DW_DESIGN_NODE_SAVE',
		appId: $("#appId").val(),
		processDefId: $('#processDefId').val(),
		usertaskId: elementId,
		stepName: stepName,
		isPrint: isPrint,
		otherConfig: escape(JSON.stringify(otherConfig)),
		printTimes: printTime,
		extendId: extendId,
		AWSProperties: awsProperties,
		proccessProperties: jsonstr
	};
	awsui.ajax.request({
		url: './jd',
		type: 'POST',
		dataType: "json",
		data: params,
		alert: false,
		success: function (ro) {
			if (ro.result == "ok") {
			    var isCurrentWindowOpen = false;
				try {
					parent.$.simpleAlert(保存成功, "ok", 2000);
				} catch (e) {
					$.simpleAlert(保存成功, "ok", 2000);
                    isCurrentWindowOpen = true;
				}
				if(isCurrentWindowOpen){
                    setTimeout(function () {
                        refreshHtml();
                    }, 2100);
                }else {
                    refreshHtml();
                }
			} else {
				$.simpleAlert(保存失败, "error", 2000);
			}
		}
	});
}

function missBlur(param, evt, no) {
	var value = param.value;
	if (value.trim() == "") {
		$.simpleAlert("[" + 数据方案名称 + "]" + 不允许为空, "info", 2000);
		param.focus();
		return false;
	}
	var pframe = jQuery("#properties_frame").get(0).contentWindow;
	if (!pframe.checkValue(value, "[" + 数据方案名称 + "]" + 不能包含 + "|'\"+*/%^=\\!&:;~`#<>$" + 等字符, pframe.checkNumberField("name"))) {
		return false;
	}
	//if (no == "1") {
	//	value += "(默认)";
	//}
	param.parentNode.innerHTML = "<font size='2px' onclick='edit(this)'>" + value + "</font>";
	cancelEvent(evt);
}

function keydown(param, evt) {
	if (event.keyCode == 13) {
		var nodename = param.parentNode.childNodes[0].value;
		param.parentNode.innerHTML = "<font size='2px' style='margin:0px 0px 0px 10px;' onclick='edit(this)'>" + nodename + "</font>";
	}
	cancelEvent(evt);
}

function checkValue1(obj, evt) {
	if (obj.value == "-1") {
		return;
	}
	if (obj.value != '') {
		if (isNaN(obj.value)) {
			$.simpleAlert(请输入数字, "info", 2000);
		}
	}
	cancelEvent(evt);
}

function commonCmd() {
	try {
		var cmds = cmd.split(',');
		for (var i = 0; i < cmds.length; i++) {
			var txt = document.getElementById(cmds[i]);
			txt.style.width = "195px";
			txt.style.height = "40px";
			txt.style.overflow = "auto";
		}
	} catch (e) {
	}
}

function refreshHtml(noSel, selId) {
	var href = window.location.href.replace(/&selId=.{36}/g, "");
	if (noSel) {
		window.location = href + (selId ? ("&selId=" + selId) : "");
		return;
	}
	var selDiv = $("#leftDiv div.nodeDiv div.selected");
	var param = "";
	if (selDiv.length > 0) {
		param = "&selId=" + selDiv.attr("id").replace("content_", "");
	}
	window.location = href + param;
}
