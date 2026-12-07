var dlg;
var buttons;
var boBottomTab;
$(document).ready(function() {
	$(window).layout({
		right : {
			target : "#center"
		},
		head : {
			target : '#header'
		}
	});
	boBottomTab = awsui.tabs.init($("#awsui-tabs"), {
		contentPanel : $("#tabs-panel"),
		tabPosition : "bottom"
	});
	initTabs();
	$('#title').html(groupName);
});
function initTabs() {
	for (var i = 0; i < tabArray.length; i++) {
		var tabNameAndType = tabArray[i].split("|");
		var tabName = tabNameAndType[0];
		if (tabName == '约束') {
			continue;
		}
		var pageType = tabNameAndType[1];
		var cmd = tabNameAndType[2];
		var url = encodeURI('./w?sid=' + sessionId + '&cmd=' + cmd + '&boDefId=' + frmMain.boDefId.value);
		var setting = {
			item : {
				title : tabName,
				index : "AWS_MetaData_Page_" + pageType
			}
		};
		var html = $("<iframe name='AWS_MetaData_Page_" + pageType + "' index='AWS_MetaData_Page_" + pageType + "' id='AWS_MetaData_Page_" + pageType + "' class='awsui-layout-iframe' frameborder=0 width=100% height=100% src='" + url + "'></iframe>").appendTo(boBottomTab.tabContentPanel);
		boBottomTab.addTab(setting);
		//点击tab时刷新iframe
	}
	//点击tab时刷新iframe
	$(".awsui-tabs-items[index]").on("click", function() {
		$("#" + $(this).attr("index")).attr("src", $("#" + $(this).attr("index")).attr("src"));
	});
	//tab初始化定位
	var obj = $(".awsui-tabs-items[index]").eq(1);
	boBottomTab.focusTab(obj);
}

var boMapGrid = null;
var boMapCurRow = null;

function openUIConfigDialog(title, url, rowIndx, gridLength, mapGrid) {
	boMapGrid = mapGrid;
	boMapCurRow = rowIndx;
	var buttons = [{
		text : 上一条,
		cls : "blue",
		handler : function() {
			openPreviousUIPage();
		}
	}, {
		text : 下一条,
		cls : "blue",
		handler : function() {
			openNextUIPage();
		}
	}];
	if (!isReadOnlyAppAuth) {
		buttons.push({
			text: 保存,
			handler: function () {
				saveConfig();
			}
		});
	}
	buttons.push({
		text : 关闭,
		handler : function() {
			FrmDialog.close();
		}
	});
	var height = $(window).height() - 80;
	dlg = FrmDialog.open({
		title : title,
		width : 800,
		height : height,
		url : url,
		data : {},
		buttons : buttons
	});
	//按钮处理置灰
	if (rowIndx == 0) {
		var buttons = dlg.wrap.dialog("option", "buttons").find(".button");
		$(buttons[0]).addClass("disable");
		$(buttons[1]).removeClass("disable");
		$(buttons[0]).off("click");
		$(buttons[1]).off('click').on('click', function() {
			openNextUIPage();
		});
	} 
	if (rowIndx == gridLength - 1) {
		var buttons = dlg.wrap.dialog("option", "buttons").find(".button");
		$(buttons[1]).addClass("disable");
		$(buttons[0]).removeClass("disable");
		$(buttons[1]).off("click");
		$(buttons[0]).off('click').on('click', function() {
			openPreviousUIPage();
		});
	}
	if(rowIndx == 0 && rowIndx == gridLength - 1){
		var buttons = dlg.wrap.dialog("option", "buttons").find(".button");
		$(buttons[1]).addClass("disable");
		$(buttons[0]).addClass("disable");
		$(buttons[1]).off("click");
		$(buttons[0]).off("click");
	}
}

function openNextUIPage() {
	var commonConfigWin = FrmDialog.win().document.getElementById("ui_config").contentWindow;
	var form = commonConfigWin.document.frmMain;
	var boDefId = form.boDefId.value;
	var mapId = form.mapId.value;
	getMetaDataRecordsTopOrDownMapId(boDefId, mapId, 1, form, commonConfigWin);
}

function openPreviousUIPage() {
	var commonConfigWin = FrmDialog.win().document.getElementById("ui_config").contentWindow;
	var form = commonConfigWin.document.frmMain;
	var boDefId = form.boDefId.value;
	var mapId = form.mapId.value;
	getMetaDataRecordsTopOrDownMapId(boDefId, mapId, 0, form, commonConfigWin);
}

/*获取上一条下一条mapId及状态*/
function getMetaDataRecordsTopOrDownMapId(boDefId, mapId, flag, form, commonConfigWin) {
	awsui.ajax.request({
		url : './jd',
		method : 'POST',
		data : {
			sid : sessionId,
			cmd : 'CONSOLE_M_BO_DESIGN_DISPLAY_TOPDOWN',
			boDefId : boDefId,
			mapId : mapId,
			flag : flag
		},
		success : function(response) {
			if(response.data) {
				var json = response.data.data;
				var msgobj = json;
				var type = msgobj['type'];
				var mapId = msgobj['mapId'];
				var selectGridRowNumber = msgobj['selectGridRowNumber'];
				var displayType = msgobj['displayType'];
				var dialogTitle = msgobj['dialogTitle'];

				//按钮处理置灰
				if (type == 'top') {
					var buttons = dlg.wrap.dialog("option", "buttons").find(".button");
					$(buttons[0]).addClass("disable");
					$(buttons[1]).removeClass("disable");
					$(buttons[0]).off("click");
					$(buttons[1]).off('click').on('click', function () {
						openNextUIPage();
					});
				} else if (type == 'bottom') {
					var buttons = dlg.wrap.dialog("option", "buttons").find(".button");
					$(buttons[1]).addClass("disable");
					$(buttons[0]).removeClass("disable");
					$(buttons[1]).off("click");
					$(buttons[0]).off('click').on('click', function () {
						openPreviousUIPage();
					});
				} else {
					var buttons = dlg.wrap.dialog("option", "buttons").find(".button");
					$(buttons[1]).removeClass("disable");
					$(buttons[0]).removeClass("disable");
					$(buttons[1]).off('click').on('click', function () {
						openNextUIPage();
					});
					$(buttons[0]).off('click').on('click', function () {
						openPreviousUIPage();
					});
				}

				//设置mapid
				FrmDialog.win().document.getElementById("ui_config").contentWindow.document.frmMain.mapId.value = mapId;
				FrmDialog.win().document.frmMain.mapId.value = mapId;

				//刷新配置属性页面
				//commonConfigWin.location = encodeURI("./w?sid="+ sessionId+ "&cmd=CONSOLE_M_BO_DESIGN_DISPLAY_VIEW&boDefId="+ form.boDefId.value + "&mapId=" + mapId + "&displayType="+ displayType);
				FrmDialog.win().selectTreeNode(displayType);
				//设置dialog title
				dlg.wrap.dialog("option", "title", dialogTitle);
				//改变map表行选中
				try {
					AWS_MetaData_Page_1.selectionRow(parseInt(selectGridRowNumber));
				} catch (e) {
					//兼容钉钉
					AWS_MetaData_Page_1.contentWindow.selectionRow(parseInt(selectGridRowNumber));
				}
			}
		}
	});
}

function saveConfig() {
	var commonConfigWin = FrmDialog.win().document.getElementById("ui_config").contentWindow;
	var detailConfigWin = FrmDialog.win().document.getElementById("ui_config").contentWindow.document.getElementById('DisplayFrame').contentWindow;
	var form = commonConfigWin.document.frmMain;
	form.cmd.value = 'CONSOLE_M_BO_DESIGN_DISPLAY_SAVE';
	form.target = "_self";
	if (form.needDisplay.value == "true") {
		var vvv = detailConfigWin.initEditor ? detailConfigWin.initEditor() : null;
		if (vvv === false) {
			return false;
		} else if (vvv != null) {
			form.componentSetting.value = vvv;
		} else {
			if (detailConfigWin.UIConfig == undefined || detailConfigWin.UIConfig.getConfigJson == undefined) {
				$.simpleAlert(UI组件配置界面未能正确实现JavaScript函数 + "，" + 请 + "<a target='blank' href='https://docs.awspaas.com/reference-guide/aws-paas-plugin-development-reference-guide/plugins/form-ui.html'>" + 参考文档 + "</a>" + 修改, "error");
				return false;
			}
			var componentSetting = detailConfigWin.UIConfig.getConfigJson();
			if(componentSetting==false){
				return false;
			}
			var resultJson = awsui.decode(componentSetting);
			if (resultJson.error) {
				$.simpleAlert(resultJson.error, "info", 2000);
				return false;
			}
			form.componentSetting.value = componentSetting;
		}
	}
	if (!validateLengthAndSpace(提示说明, form.tooltip.value, 225, true, false)) {
		return false;
	}
	if ($.trim(form.columnWidth.value).length == 0) {
		$.simpleAlert("[" + 查询列宽 + "]" + 不允许为空, "info", 2000);
		return false;
	}
	if (!validateLengthAndSpace(查询列宽, form.columnWidth.value, 3, false, true)) {
		return false;
	}
	if (!validateLengthAndSpace(参考值, form.componentSetting.value, 2000)) {
		return false;
	}
	
	var oldUI = boMapGrid.awsGrid("getRowData", boMapCurRow)["DISPLAY_TYPE"];
	var nv = form.componentId.value;
	var f = function() {
    	var displayRule = "";//注意，不设置显示规则的时候，别给赋值，也不能是{}
    	var displayRuleJson = {};
    	if ($(form).find("#orgsel").val() != "") {
    		displayRuleJson.type = "org";//目前是一种，如果后期增加，此处可进行相应取值
    		displayRuleJson.orgtype = $(form).find("#orgsel").val();
    		displayRule = awsui.encode(displayRuleJson);
    	}
    	awsui.ajax.request({
    		url : './jd',
    		method : 'POST',
    		alert : false,
    		data : {
    			sid : form.sid.value,
    			cmd: 'CONSOLE_M_BO_DESIGN_DISPLAY_SAVE',
    			boDefId: form.boDefId.value,
    			mapId: form.mapId.value,
    			columnWidth: form.columnWidth.value,
    			componentId: form.componentId.value,
    			componentSetting: BASE64.encoder(form.componentSetting.value),
    			componentExtendCode: BASE64.encoder(form.componentExtendCode.value),
    			tooltip: form.tooltip.value,
    			displayRule: displayRule
    		},
    		ok: function (r) {
    			$.simpleAlert(组件属性设置成功, "ok", 2000);
    			// 当切换外观时，为了显示完整的功能，在保存成功后刷新一下页面
    			commonConfigWin.location.href = commonConfigWin.location.href;
				try {
					AWS_MetaData_Page_1.reloadGrid(function () {
						if (boMapGrid != null) {
							boMapGrid.awsGrid("scrollY", boMapCurRow);
						}
					});
				} catch (e) {
					//兼容钉钉
					AWS_MetaData_Page_1.contentWindow.reloadGrid(function () {
						if (boMapGrid != null) {
							boMapGrid.awsGrid("scrollY", boMapCurRow);
						}
					});
				}
    		},
    		err: function (r) {
    			$.simpleAlert(r.msg + (r.data.desc ? "\n" + r.data.desc : ""), r.result, 2000);
    		}
    	});
    };
	if(oldUI=='AWSUI.HTMLEditor' || nv=='AWSUI.HTMLEditor'){
	    var options = {
		        title : "",
		        content : HTML组件改变会造成历史数据读取问题,
		        onConfirm: f
	    };
	    $.confirm(options);
	}else{
		f();
	}

}
