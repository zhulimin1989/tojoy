// 目标常量，确定打开位置
var OPEN_TARGET_INNER = "inner";
var OPEN_TARGET_DIALOG = "dialog";
var OPEN_TARGET_TAB = "tab";
var OPEN_TARGET_SIDE = "side";
var OPEN_TARGET_BLANKWIN = "blankwin";

/**
 * 创建对话框
 *
 * @param {}
 *            id 对话框的唯一标识
 * @param {}
 *            title 对话框标题
 * @param {}
 *            url 对话框显示url信息
 * @param {}
 *            width 高度
 * @param {}
 *            height 宽度
 */
function createDialog(id, title, url, width, height) {
	openDialog(id, title, url, width, height);
}

/**
 * 打开一个 常规/只读/修改 表单
 *
 * @param rowData
 *            一行数据
 * @param openType
 *            open(常规)/readOnly(只读)/modify(修改)
 * @param target
 *            展现方式 {type : "tab/dialog/inner/side/blankwin", width : "px/%",(px时直接写数字) height : "px/%",(px时直接写数字) title :
 *            "标题", isMode : true/false (侧边栏时是否遮罩) }
 * @param event
 *            boName（根据需要）
 * @param event
 *            processDefId（根据需要）
 * @param event
 *            activityDefId（根据需要）
 * @param event
 *            触发事件（根据需要）
 */
function openFormAPI(rowData, openType, target, processDefId, activityDefId, BOName, e) {
	if (rowData == null) {
		return;
	}
	if (openType == null || openType == "") {
		openType = "open";
	}
	if (target == null) {
		target = {
			type: OPEN_TARGET_TAB,
			title: ""
		}
	}
	processDefId = processDefId != null ? processDefId : processDefid;
	activityDefId = activityDefId != null ? activityDefId : activityDefid;
	BOName = BOName != null ? BOName : boName;
	var targetStr, title, w, h, sw, m;
	targetStr = target.type;
	switch (targetStr) {
		case OPEN_TARGET_TAB:
			title = target.title;
			break;
		case OPEN_TARGET_DIALOG:
			title = target.title;
			w = target.width;
			h = target.height;
			break;
		case OPEN_TARGET_SIDE:
			title = target.title;
			sw = target.width;
			m = target.isMode;
			break;
		case OPEN_TARGET_INNER:
			break;
		case OPEN_TARGET_BLANKWIN:
			break;
		default:
			targetStr = OPEN_TARGET_TAB;
			title = "";
			break;
	}
	var bindid = getGridFieldValue(rowData, 'BINDID');
	if (bindid == 'aws_dw_column_value_null') {
		return;
	}
	switch (openType) {
		case "open":
			openForm(rowData, targetStr, processDefId, activityDefId, bindid, boName, title, w, h, sw, m, e);
			break;
		case "readOnly":
			openReadonlyForm(rowData, targetStr, processDefId, activityDefId, bindid, boName, title, w, h, sw, m, e);
			break;
		case "modify":
			openModifyForm(rowData, targetStr, processDefId, activityDefId, bindid, boName, title, w, h, sw, m, e);
			break;
	}
}

/**
 * 打开一个 URL
 *
 * @param URL
 * @param target
 *            展现方式 {type : "tab/dialog/inner/side/blankwin", width : "px/%",(px时直接写数字) height : "px/%",(px时直接写数字) title :
 *            "标题", isMode : true/false (侧边栏时是否遮罩) }
 * @param id
 *            唯一标识(选填)
 */
function openCustomURL(url, target, id) {
	if (target == null) {
		target = {
			type: OPEN_TARGET_TAB,
			title: ""
		}
	}
	var targetStr, title, w, h, sw, m;
	targetStr = target.type;
	switch (targetStr) {
		case OPEN_TARGET_TAB:
			title = target.title;
			break;
		case OPEN_TARGET_DIALOG:
			title = target.title;
			w = target.width;
			h = target.height;
			break;
		case OPEN_TARGET_SIDE:
			title = target.title;
			sw = target.width;
			m = target.isMode;
			break;
		case OPEN_TARGET_INNER:
			break;
		case OPEN_TARGET_BLANKWIN:
			break;
		default:
			targetStr = OPEN_TARGET_TAB;
			title = "";
			break;
	}
	var targetWin = 'newMessageURL' + id;
	openPage(targetStr, targetWin, title, url, w, h, sw, m);
}

/**
 * 获取grid中一行的字段的值
 *
 * @param {}
 *            rowData 整行字段信息
 * @param {}
 *            columnName 列名称
 * @return {} 返回该列的值，该值是列的原始值，并不是渲染过后的值
 */
function getGridFieldValue(rowData, columnName) {
	if (rowData == null) {
		$.simpleAlert("请选择一行数据", "info", 2000);
		return 'aws_dw_column_value_null';
	}
	return rowData[columnName] != null ? rowData[columnName] : rowData["_" + columnName];
}

/**
 * 获取当前grid所选择行的索引（数组形式，并与所选行的数据相对应,顺序按选中的顺序）
 * @deprecated 废弃方法，不建议使用，由getGridSelectedRows和getGridUnSelectedRows替代
 */
function getGridSelectedRowIndxs() {
	return getCurrentRowIndex();
}

/**
 * 获取当前grid所选择行的数据（json数组形式,顺序按选中的顺序）
 * @deprecated 废弃方法，不建议使用，由getGridSelectedRows和getGridUnSelectedRows替代
 */
function getGridSelectedRowDatas() {
	var rows = getGridSelectedRows();
	var datas = [];
	for (var i = 0; i < rows.length; i++) {
		datas.push(rows[i]["rowData"]);
	}
	return datas;
}

/**
 * 获取当前所选中的行的索引值
 *
 * @return {} 行的索引值，当未有行被选中的时候，返回undefined
 * @deprecated 废弃方法，不建议使用，由getGridSelectedRows和getGridUnSelectedRows替代
 */
function getCurrentRowIndex() {
	var rows = getGridSelectedRows();
	var indxs = [];
	for (var i = 0; i < rows.length; i++) {
		indxs.push(rows[i]["rowIndx"]);
	}
	return indxs;
}

/**
 * 获取当前grid未选择行的索引（数组形式）
 * @deprecated 废弃方法，不建议使用，由getGridSelectedRows和getGridUnSelectedRows替代
 */
function getGridUnSelectedRowIndxs() {
	var rows = getGridUnSelectedRows();
	var indxs = [];
	for (var i = 0; i < rows.length; i++) {
		indxs.push(rows[i]["rowIndx"]);
	}
	return indxs;
}

/**
 * 获取当前未选中的行的数据
 *
 * @return 未选中行的数据
 * @deprecated 废弃方法，不建议使用，由getGridSelectedRows和getGridUnSelectedRows替代
 */
function getGridUnSelectedDatas() {
	var rows = getGridUnSelectedRows();
	var datas = [];
	for (var i = 0; i < rows.length; i++) {
		datas.push(rows[i]["rowData"]);
	}
	return datas;
}

/**
 * 获取当前选中的行的数据
 *
 * @return 选中行的数据
 */
function getGridSelectedRows() {
	if ($grid) {
		return $grid.awsGrid("getSelectedRow");
	} else if (window.DWdataList) {
		return window.DWPC ? DWPC.dataModel.getSelectedRow() : DWMobile.dataModel.getSelectedRow();
	}
}

/**
 * 获取当前未选中的行的数据
 *
 * @return 未选中行的数据
 */
function getGridUnSelectedRows() {
	var selects = getGridSelectedRows();
	var datas = getGridRowDatas();
	if (datas == null) {
		return [];
	}
	var un = [];
	for (var i = 0; i < datas.length; i++) {
		var isun = true;
		for (var j = 0; j < selects.length; j++) {
			if (i == getRowIndxPage(selects[j].rowIndx)) {
				isun = false;
				break;
			}
		}
		if (isun) {
			un.push({
				rowIndx: getRowIndx(i),
				rowPageIndx: i,
				rowData: datas[i]
			});
		}
	}
	return un;
}

/**
 * 刷新grid的数据和界面元素
 */
function reloadGridData() {
	$grid.awsGrid("refreshDataAndView");
}

/**
 * 刷新grid的界面
 */
function refreshGrid() {
	$grid.awsGrid("refresh");
}

/**
 * 获取Sid
 */
function getSID() {
	return sessionId;
}

// 返回当前页的数据索引
function getRowIndxPage(rowIndx) {
	if ($grid) {
		var PM = $grid.awsGrid("option", "pageModel");
		return rowIndx % PM.rPP;
	} else if (window.DWdataList) {
		return rowIndx;
	}
}

// 返回数据索引
function getRowIndx(rowPageIndx) {
	if ($grid) {
		var PM = $grid.awsGrid("option", "pageModel");
		return rowPageIndx + (PM.curPage - 1) * PM.rPP;
	} else if (window.DWdataList) {
		return rowPageIndx;
	}
}

/**
 * 根据列名获取配置
 */
function seacrhColconfigByName(name) {
	return $grid.awsGrid("getColumn", {dataIndx: name});
}

/**
 * 根据行索引和列名称获取显示规则的初始值
 */
function getDefaultValue(rowIndx, name) {
	var defaultData = gridobj.defaultData[rowIndx];
	return defaultData[name];
}

/**
 * 根据行索引和列名称获取现在值
 */
function getGridValue(rowIndx, name) {
	var data = getGridRowData(rowIndx);
	return data["ID"];
}

/**
 * 根据行索引和列名称获取整行数据（现在值）
 */
function getGridRowData(rowIndx) {
	var data = getGridRowDatas();
	return data[rowIndx];
}

/**
 * 根据行索引和列名称刷新单元格
 */
function refreshGridCell(rowIndx, dataIndx) {
	$grid.awsGrid("refreshCell", {
		rowIndx: rowIndx,
		dataIndx: dataIndx
	});
}

/**
 * 根据行索引和列名称设置单元格的值，并刷新
 */
function setGridCellValue(rowIndx, dataIndx, value) {
	var rowData = getGridRowData(rowIndx);
	rowData[dataIndx] = value;
	rowData.rowIndx = rowIndx;
	$grid.awsGrid("setEditData", rowData, {track: false, updateDB: false});
	refreshGridCell(rowIndx, dataIndx);
}

/**
 *  获取整行数据（现在值）
 */
function getGridRowDatas() {
	if ($grid) {
		return $grid.awsGrid("option").dataModel.data;
	} else if (window.DWdataList) {
		return window.DWPC ? DWPC.dataModel.getRowDatas() : DWMobile.dataModel.getRowDatas();
	}
}

/**
 * 根据列名设置样式(整列) style {fontSize,color,align,bgColor}
 *
 * function setStyleByName(name, style) { var colsCons = $grid.awsGrid("option").colModel; for (var i = 0; i <
 * colsCons.length; i++) { if (colsCons[i].dataIndx == name && !colsCons[i].hidden) { var colsCon = colsCons[i]; var
 * cellStyles = colsCon.cellStyles; colsCons[i].cellStyles = changeStyleStr(cellStyles, style); $grid.awsGrid("option", {
 * colModel : colsCons }); break; } } }
 */
/**
 * 根据列名设置样式(单元格) style {fontSize,color,align,bgColor}
 */
function setStyleByCell(dataIndx, rowIndxPage, style) {
	var rowData = $grid.awsGrid("getRowData", {rowIndxPage: rowIndxPage});
	rowData.pq_cellattr = rowData.pq_cellattr ? rowData.pq_cellattr : {};
	if (typeof style == "object") {
		var str = "";
		for (var key in style) {
			var k = key != "bgColor" ? key : "background-color";
			k = k != "fontSize" ? k : "font-size";
			k = k != "align" ? k : "text-align";
			str += k + ":" + style[key] + ";";
		}
		style = str;
	}
	if (rowData.pq_cellattr[dataIndx]) {
		rowData.pq_cellattr[dataIndx].style = style;
	} else {
		rowData.pq_cellattr[dataIndx] = {style: style};
	}
	//$grid.awsGrid("updateRow",{rowIndx:rowIndxPage, row:rowData, track: false , checkEditable: false ,source:"edit",refresh:false});
}

/**
 * 根据列名设置样式(整行) style {fontSize,color,align,bgColor}
 */
function setStyleByRow(rowIndx, style) {
	if (style == null) {
		return;
	}
	var rowData = $grid.awsGrid("getRowData", {
		rowIndxPage: rowIndx
	});
	var styleStr = jsonStyleTool.changeJsonToStyles(style);
	if (rowData.pq_cellattr) {
		rowData.pq_cellattr["allCell_Set"] = {style: styleStr};
	} else {
		rowData.pq_cellattr = {"allCell_Set": {style: styleStr}};
	}
	$grid.awsGrid("refreshRow", {rowIndxPage: rowIndx});
}

function changeStyleStr(cellStyles, style) {
	if (style.fontSize) {
		cellStyles = cellStyles.replace(/;font-size:.*?;/, ";");
		cellStyles += "font-size:" + style.fontSize + ";";
	}
	if (style.align) {
		cellStyles = cellStyles.replace(/;text-align:.*?;/, ";");
		cellStyles += "text-align:" + style.align + ";";
	}
	if (style.bgColor) {
		cellStyles = cellStyles.replace(/;background-color:.*?;/, ";");
		cellStyles += "background-color:" + style.bgColor + ";";
	}
	if (style.color) {
		cellStyles = cellStyles.replace(/;color:.*?;/, ";");
		cellStyles += "color:" + style.color + ";";
	}
	return cellStyles;
}

/*
 * 如果style的属性为null,则设置原来的属性
 */
function setDefaultProperties(colIndx, style) {
	var newStyle = {};
	if (style == null) {
		style = {};
	}
	var colsCon = seacrhColconfigByName(colIndx);
	var cellStyles = colsCon.cellStyles;
	if (!style.fontSize) {
		var reg = /;font-size:(.*?);/;
		reg.test(cellStyles);
		newStyle.fontSize = RegExp.$1;
	} else {
		newStyle.fontSize = style.fontSize;
	}
	if (!style.align) {
		var reg = /;text-align:(.*?);/;
		reg.test(cellStyles);
		newStyle.align = RegExp.$1;
	} else {
		newStyle.align = style.align;
	}
	if (!style.bgColor) {
		var reg = /;background-color:(.*?);/;
		reg.test(cellStyles);
		newStyle.bgColor = RegExp.$1;
	} else {
		newStyle.bgColor = style.bgColor;
	}
	if (!style.color) {
		var reg = /;color:(.*?);/;
		reg.test(cellStyles);
		newStyle.color = RegExp.$1;
	} else {
		newStyle.color = style.color;
	}
	return newStyle;
}

var jsonStyleTool = {
	specialKey: {
		"bgColor": "background-color",
		"align": "text-align",
		"fontSize": "font-size"
	},
	/*
		把style字符串转换成json格式
	 */
	changeStylesToJson: function (styles) {
		if (styles == null) {
			return {};
		}
		var styleJson = {};
		var styleArr = styles.split(";");
		for (var i = 0, size_i = styleArr.length; i < size_i; i++) {
			var s = styleArr[i];
			if (s != null && $.trim(s) != "") {
				var sarr = s.split(":");
				if (sarr.length == 2) {
					styleJson[$.trim(sarr[0])] = $.trim(sarr[1]);
				} else {
				
				}
			}
		}
		return styleJson;
	},
	/*
		把style字符串转换成json格式
	 */
	changeJsonToStyles: function (jsonStyles) {
		if (jsonStyles == null) {
			return "";
		}
		var styles = "";
		for (var k in jsonStyles) {
			var key = this.specialKey[k] ? this.specialKey[k] : k;
			styles += key + ":" + jsonStyles[k] + ";";
		}
		return styles;
	}
}

/*
 * 置空单元格
 */
function setCellEmpty(rowIndx,dataIndx){
	if(window.$grid){
		var rowData = $grid.awsGrid("getRowData", {rowIndxPage: rowIndx});
		rowData["COLUMNTYPE_"+dataIndx] = null;
		rowData[dataIndx] = "";
		$grid.awsGrid("refreshCell", {rowIndxPage: rowIndx, dataIndx: dataIndx});
	}
}

/*仅针对mobile*/
var DWMobileApi = {
	colseOpenedPage: function () {
		if (awsWebview.isMobileAWSApp()) {
			awsWebview.closeCurrentWebview();
		} else {
			var target = $("#dw_mobile_target");
			popWin.close({
				target: target
			});
			target.find("#dw_mobile_target_frame").attr("src", "");
		}
		DWMobile.dataModel.refreshData();
	}
}
var AWSImportDataApi = {
	addFormList: [],
	updateFormList: [],
	addImportFiles: {},
	updateImportFiles: {},
	isCheck: 0,
	isImport: 0,
	importId: "",
	header: "",
	modifyHeader: "",
	sheetHeader: "",
	defaultHeader: "",
	boDefNameMap: "",
	wholeValidateResult: "",
	errorMsgCurrentPage: 1,
	errorMsgHasNextPage: false,
	errorMsgPageSize: 15,
	maxFileSize: 5,
	step: '',
	blackFileArr: ["xls", "xlsx"],
	importStrategy: '',
	config: {},
	BPMHostName: "",
	importStrategyChange: function (tab, newTabId) {
		if (newTabId == "importDlg_update") {
			$(".update-tip").show();
		} else if (newTabId == "importDlg_add") {
			$(".update-tip").hide();
		}
	},
	importDataPop: function () {
		AWSImportDataApi.addImportFiles = {};
		AWSImportDataApi.updateImportFiles = {};
		AWSImportDataApi.addFormList = [];
		AWSImportDataApi.updateFormList = [];
		$("body").append(AWSImportDataApi.getImportDiv());
		initAWSUITab();
		initAWSUITabEvent();
		initAWSUITabCookie();
		AWSImportDataApi.getImportForms();
		var options = {
			width: 880,
			currentStep: 0,
			animate: true,
			height: 360,
			color: "#3383da",
			items: [
				{title: 上传},
				{title: 校验},
				{title: 导入}
			],
			onNext: function (options) {
				if (options.currentStep == 0) {
					if (!AWSImportDataApi.importValidate()) {
						return false;
					}
				} else if (options.currentStep == 1) {
					if (AWSImportDataApi.isCheck == 1) {
						$.simpleAlert("正在校验，请稍后操作");
						return false;
					}
					AWSImportDataApi.excuteImportEvent();
				}
				return true;
			},
			onPrev: function (options) {
				if (options.currentStep == 1) {
					AWSImportDataApi.importBack(1);
				}
				return true;
			},
			onFinish: function (options) {
				if (AWSImportDataApi.isImport == 1) {
					$.simpleAlert("正在导入，请稍后操作");
					return false;
				}
				AWSImportDataApi.closeImportDataPop();
				return true;
			}
		};
		if (!AWSImportDataApi.checkImportTask()) {
			$("#importDlg_DWID").find("#importstep_1").show();
		} else {
			if (AWSImportDataApi.step == "validate") {
				options.currentStep = 1;
			} else if (AWSImportDataApi.step == "import") {
				options.currentStep = 2;
			}
			AWSImportDataApi.restoreImportStep(AWSImportDataApi.step);
		}
		$("#importDlg-wizard").wizard(options);
		$("#importDlg-wizard").removeClass("awsui-public-border");
		$("#importDlg_DWID .awsui-public-box-close").on("click", function () {//点击dialog的关闭按钮后删除临时缓存
			if (AWSImportDataApi.importId != '') {
				if (AWSImportDataApi.isImport == 0 && AWSImportDataApi.isCheck == 0) {//不是正在导入
					AWSImportDataApi.removeImportCache();
				}
			}
		});
	}
	,
//导入dialog
	getImportDiv: function () {
		$("#importDlg_DWID").remove();
		if ($("#importDlg_DWID").length <= 0) {
			var importDlg = $('<div id="importDlg_DWID" style="display:none" title="'+导入数据+'"></div>');
			var importWizard = $('<div id="importDlg-wizard" class="awsui-wizard"></div>');
			var importContent = $('<div class="awsui-wizard-content"></div>');
			importDlg.append(importWizard.append(importContent));
			var import_step1 = $('<div id="importstep_1" class="awsui-wizard-content-item"></div>');
			var import_step1_content = $('<div style="margin:0 30px;padding-top:10px;text-align:center" class="awsui-simple-tab" onchange = "AWSImportDataApi.importStrategyChange" contentid="contenttemplate" id="content_template_tab"  cookie="false">' +
				'<a tit="importDlg_add" class="active" importStrategy = "add">'+批量新增+'</a><a tit="importDlg_update" style="display:none" importStrategy = "update">'+批量更新+'</a></div>' +
				'<div id="contenttemplate" style="margin:0 30px;height: auto;border-top: 0px;position: relative;">' +
				'<div style="margin-top:10px;">-&nbsp;'+推荐使用标准模板导入数据+'</div>' +
				'<div>-&nbsp;'+仅支持xls或xlsx格式的文件+'</div>' +
				'<div>-&nbsp;'+单个文件大小不超过+'5MB</div>' +
				'<div class="update-tip" style="display:none">-&nbsp;'+更新数据时只更新差异+'</div>' +
				'<div tit="importDlg_add" class="active" style="display:none;margin-top:10px;position:relative;border:1px dashed #dddddd;overflow:hidden">' +
				'<div class="addFormItemList" style="height:120px;text-align:center;position:relative;white-space:nowrap;" >' +
				'</div>' +
				'<div id="add-prevbtn" style="display:none;width:20px;height:100%;position:absolute;left:0px;top:0px;cursor:pointer;" onclick="AWSImportDataApi.prevFormItem(\'add\')"><div class="awsui-iconfont" style="position:relative;top:40%;font-size:25px;">&#xe715;</div></div>' +
				'<div id="add-nextbtn" style="display:none;width:20px;height:100%;position:absolute;right:0px;top:0px;cursor:pointer;" onclick="AWSImportDataApi.nextFormItem(\'add\')"><div class="awsui-iconfont" style="position:relative;top:40%;font-size:25px;">&#xe717;</div></div>' +
				'</div>' +
				'<div tit="importDlg_update" style="margin-top:10px;display:none;position:relative;border:1px dashed #dddddd;overflow:hidden">' +
				'<div class="updateFormItemList" style="width:100%;height:120px;text-align:center;position:relative;white-space:nowrap" ></div>' +
				'<div id="update-prevbtn" style="display:none;width:20px;height:100%;position:absolute;left:0px;top:0px;cursor:pointer;" onclick="AWSImportDataApi.prevFormItem(\'update\')"><div class="awsui-iconfont" style="position:relative;top:40%;font-size:25px;">&#xe715;</div></div>' +
				'<div id="update-nextbtn" style="display:none;width:20px;height:100%;position:absolute;right:0px;top:0px;cursor:pointer;" onclick="AWSImportDataApi.nextFormItem(\'update\')"><div class="awsui-iconfont" style="position:relative;top:40%;font-size:25px;">&#xe717;</div></div>' +
				'</div>');
			import_step1.append(import_step1_content);
			var import_step2 = $('<div id="importstep_2" style="display: none;" class="awsui-wizard-content-item"></div>');
			var import_step2_content = $('<div style="padding: 0px 15px;"></div>');
			var validateProcessBar = $('<div id="validateProcess" style="width:400px;margin:0 auto;"><div  style="position: relative; width: 100%;height:300px;"><div  style="margin-left: -264px; margin-top: -107.5px;width: 100%;position: absolute;left: 65%;top: 50%;text-align: center;"><img style="width:130px" src="../commons/js/jquery/themes/default/ui/images/messagePage/wait.png" alt=""></span><div  id = "validateProcessBar" style="width:400px;"><span style="display:inline-block;width: 130px;height: 130px;line-height: 130px;" ></div><span style="display:inline-block;line-height: 20px;color: #999;width: 100%;padding-top: 5px;font-size: 16px;">正在校验，请稍后...</span></div></div></div>');
			var importDlg_validate_result = $('<div id="import_validate_result" style="display:none;margin:0 30px"><div class="import_formlistcontainer"><span>表单名称：</span><select id = "import_formlist"></select></div><div id="validateresult" style="height:245px;margin:10px 0px;width:100%;overflow:auto">' +
				'</div></div>');
			import_step2_content.append(validateProcessBar).append(importDlg_validate_result);
			import_step2.append(import_step2_content);
			var import_step3 = $('<div id="importstep_3" style="display: none;" class="awsui-wizard-content-item"></div>');
			var importProcessBar = $('<div id="importProcess" style="width:400px;margin:0 auto;"><div  style="position: relative; width: 100%;height:300px;"><div  style="margin-left: -264px; margin-top: -107.5px;width: 100%;position: absolute;left: 65%;top: 50%;text-align: center;"><img style="width:130px" src="../commons/js/jquery/themes/default/ui/images/messagePage/wait.png" alt=""></span><div  id = "importProcessBar" style="width:400px;"><span style="display:inline-block;width: 130px;height: 130px;line-height: 130px;" ></div><span style="display:inline-block;line-height: 20px;color: #999;width: 100%;padding-top: 5px;font-size: 16px;">正在导入，请稍后...</span></div></div></div>');
			var import_step3_content = $('<div id="import_result" style="display:none;text-align:center">' +
				'<div style="height:80px;margin-top:50px;"><div class="awsui-iconfont" style="font-size:70px;color:#76c1bc">&#59035;</div></div>' +
				'</div>');
			import_step3.append(importProcessBar).append(import_step3_content);
			importContent.append(import_step1).append(import_step2).append(import_step3);
			var errorMsgDialog = $("<div id = 'errorMsg-dialog' style=\"width:510px;display:none;height:340px;z-index:200\"><div id='errorMsg' style=\"height:90%;overflow:auto\"></div><div id='errormorebtn' style='display:none;cursor:pointer;text-align:center;height:25px;line-height:25px;background-color:#fafafa;'>加载更多</div></div>");
			var subValidateDialog = $("<div id = 'subvalidate-dialog' style=\"width:510px;display:none;height:300px;z-index:100\"><div id='subvalidate' style='width:100%;overflow:auto;height:250px'></div></div>");
			importContent.append(errorMsgDialog);
			importContent.append(subValidateDialog);
			return importDlg;
		}
	},
//校验
	importValidate: function () {
		AWSImportDataApi.updateProcessBar(0, "validateProcessBar");
		var importStrategy = $("#importDlg_DWID").find("a[tit^=importDlg].active").attr("importStrategy");
		var formList = AWSImportDataApi.addFormList;
		if (importStrategy == "update") {
			formList = AWSImportDataApi.updateFormList;
		}
		if (importStrategy == "add") {
			//判断是否上传文件
			var hasRequiredTemplate = true;
			for (var formDefId in AWSImportDataApi.config) {
				if ((AWSImportDataApi.addImportFiles[formDefId] == undefined || AWSImportDataApi.addImportFiles[formDefId] == '') && AWSImportDataApi.config[formDefId].requiredImport) {
					hasRequiredTemplate = false;
				}
			}
			var hasTemplate = false;
			for (var formDefId in AWSImportDataApi.addImportFiles) {
				if ((AWSImportDataApi.addImportFiles[formDefId] != undefined && AWSImportDataApi.addImportFiles[formDefId] != '')) {
					hasTemplate = true;
				}
			}
			if (!(hasTemplate && hasRequiredTemplate)) {
				$.simpleAlert(请上传需要的Excel文件, "error");
				return false;
			}
		} else if (importStrategy == "update") {
			//判断是否上传文件
			var hasRequiredTemplate = false;
			for (var formDefId in AWSImportDataApi.updateImportFiles) {
				if (AWSImportDataApi.updateImportFiles[formDefId] != '') {
					hasRequiredTemplate = true;
				}
			}
			var hasTemplate = false;
			for (var formDefId in AWSImportDataApi.updateImportFiles) {
				if ((AWSImportDataApi.updateImportFiles[formDefId] != undefined && AWSImportDataApi.updateImportFiles[formDefId] != '')) {
					hasTemplate = true;
				}
			}
			if (!(hasTemplate && hasRequiredTemplate)) {
				$.simpleAlert(请上传需要的Excel文件, "error");
				return false;
			}
		}
		AWSImportDataApi.checkExcelFile(importStrategy);
		if (formList.length <= 1) {
			$("#importDlg_DWID").find(".import_formlistcontainer").hide();
		}
		$("#importDlg_DWID").find("#import_formlist").select2({data: formList, width: 200, minimumResultsForSearch: "Infinity"});
		$("#importDlg_DWID").find("#import_formlist").on("change", function (e) {
			AWSImportDataApi.createValidateResultTable($("#import_formlist").val());
		});
		//显示步骤2
		$("#importDlg_DWID").find('div[id ^= "importstep"]').hide();
		$("#importDlg_DWID").find("#importstep_2").show();
		return true;
	},
	importBack: function (step) {
		if (step == 1) {
			$("#importdlgbutton_back").hide();
			$("#importDlg_DWID").find('div[id ^= "importstep"]').hide();
			$("#importDlg_DWID").find("#importstep_1").show();
		}
		clearTimeout(timeout_ImportCheck);
		AWSImportDataApi.removeImportCache();
	},
	excuteImportEvent: function () {
		//显示步骤3
		$("#importDlg_DWID").find('div[id ^= "importstep"]').hide();
		$("#importDlg_DWID").find("#importstep_3").show();
		AWSImportDataApi.excuteImport();
	},
	closeImportDataPop: function () {
		AWSImportDataApi.addImportFiles = {};
		AWSImportDataApi.updateImportFiles = {};
		AWSImportDataApi.addFormList = [];
		AWSImportDataApi.updateFormList = [];
		AWSImportDataApi.removeImportCache();
		$("#importDlg_DWID").dialog("close");
	},
//停止导入
	stopImport: function () {
		$("#importDlg_DWID #import_stop").attr("disabled", true);
		awsui.ajax.request({
			url: "./jd",
			method: "POST",
			data: {
				sid: $("#sid").val(),
				id: AWSImportDataApi.importId,
				cmd: "CLIENT_DW_IMPORT_STOP",
				BPMHostName: AWSImportDataApi.BPMHostName
			},
			ok: function (r) {
				var result = r.data.result;
				if (result == "ok") {
					$.simpleAlert(终止导入成功, "loading", 2000);
				}
			},
			err: function (r) {
				$.simpleAlert(终止导入失败, "error", 1000);
			}
		});
	},
//获取导入表单信息
	getImportForms: function () {
		awsui.ajax.request({
			url: './jd',
			method: 'POST',
			dataType: 'json',
			async: false,
			data: {
				sid: $("#sid").val(),
				cmd: 'CLIENT_DW_IMPORT_GETFORMITEMS',
				appId: $("#appId").val(),
				processGroupId: processGroupId,
				dwViewId: dwViewId
			},
			success: function (r, options) {
				if (r.data.configArr) {
					AWSImportDataApi.BPMHostName = r.data.BPMHostName;
					var configArr = r.data.configArr;
					var addHtml = "";
					var updateHtml = "";
					var addcount = 0;
					var updatecount = 0;
					var config = {};
					var hasUpdate = false;
					for (var i = 0; i < configArr.length; i++) {
						var formName = configArr[i].formName;
						var formExcelShowName = configArr[i].formExcelShowName;
						var form = {};
						form.text = configArr[i].formName;
						form.id = configArr[i].formDefId;
						var configinfo = {};
						configinfo.requiredImport = configArr[i].requiredImport;
						var requiredSpan = "";
						if (configArr[i].requiredImport) {
							requiredSpan = "<span class=\"required\"></span>";
						}
						config[configArr[i].formDefId] = configinfo;
						AWSImportDataApi.config = config;
						var enableAddImport = configArr[i].enableAddImport;
						if (enableAddImport) {
							AWSImportDataApi.addFormList.push(form);
							addcount++;
							var addImportTemplateUrl = configArr[i].addImportTemplateUrl;
							addHtml += '<div class="formItem" style="display:inline-block;text-align:center;margin:10px 45px;">' +
								'<div class="formItemName" style="font-size:18px;width:182px;white-space:nowrap;text-overflow:ellipsis;overflow: hidden;" >' + formExcelShowName + '</div>' +
								'<div importStrategy = "add" formdefid = "' + configArr[i].formDefId + '" class="update_file"   style="position:relative;cursor:pointer;width:180px;height:35px;border:1px solid #c7c7c7;line-height:35px;margin:10px 0px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + requiredSpan + '<div class="awsui-iconfont" style="display:inline-block;font-size:14px;margin-right:3px;">&#59075;</div><div style="display:inline-block;font-size:14px;">上传Excel文件</div></div>' +
								'<a href="' + addImportTemplateUrl + '">下载标准模板</a>' +
								'</div>';
						}
						var enableUpdateimport = configArr[i].enableupdateimport;
						if (enableUpdateimport) {
							hasUpdate = true;
							AWSImportDataApi.updateFormList.push(form);
							updatecount++;
							var updateImportTemplateUrl = configArr[i].updateImportTemplateUrl;
							updateHtml += '<div class="formItem" style="display:inline-block;text-align:center;margin:10px 45px;">' +
								'<div class="formItemName" style="font-size:18px;width:182px;white-space:nowrap;text-overflow:ellipsis;overflow: hidden;">' + formExcelShowName + '</div>' +
								'<div importStrategy = "update" formdefid = "' + configArr[i].formDefId + '" class="update_file"   style="position:relative;cursor:pointer;width:180px;height:35px;border:1px solid #c7c7c7;line-height:35px;margin:10px 0px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + requiredSpan + '<div class="awsui-iconfont" style="display:inline-block;font-size:14px;margin-right:3px;">&#59075;</div><div style="display:inline-block;font-size:14px;">上传Excel文件</div></div>' +
								'<a href="' + updateImportTemplateUrl + '">下载标准模板</a>' +
								'</div>';
						}
					}
					if (!hasUpdate) {
						$("a[tit=\"importDlg_update\"]").hide();
					} else {
						$("a[tit=\"importDlg_update\"]").show();
					}
					$("#importDlg_DWID .addFormItemList").append(addHtml);
					$("#importDlg_DWID .updateFormItemList").append(updateHtml);
					if (addcount >= 4) {
						$("#importDlg_DWID #add-nextbtn").show();
					}
					if (updatecount >= 4) {
						$("#importDlg_DWID #update-nextbtn").show();
					}
					$("#importDlg_DWID .update_file").each(function () {
						AWSImportDataApi.bindUpFile($(this), $(this).attr("formdefid"), $(this).attr("importStrategy"));
					});
				} else {
					$.simpleAlert(r.data.msg, "error");
				}
			}
		});
	},
	bindUpFile: function ($obj, formDefId, importStrategy) {
		$obj.upfile({
			sid: $("#sid").val(),
			appId: "_bpm.platform",
			groupValue: "ide_import",
			fileValue: "ide_file",
			filesToFilter: [["Document (*.xls;*.xlsx;)", "*.xls;*.xlsx;"]],
			repositoryName: "tmp",
			numLimit: 1,
			done: function (e, data) {
				var filename = data['files'][0].name;
				$obj.html(filename + "<div class=\"awsui-iconfont upfileflag\" style=\"position:absolute;right:1px;top:1px;font-size:15px;line-height:15px;color:green\">&#59035;</div>");
				if (importStrategy == "add") {
					AWSImportDataApi.addImportFiles[formDefId] = filename;
				} else {
					AWSImportDataApi.updateImportFiles[formDefId] = filename;
				}
				$.mask();
			},
			add: function (e, data) {
				var flag = true;
				// 判断大小
				var sizeLimit = AWSImportDataApi.maxFileSize * 1024 * 1024;
				if (data.originalFiles.length > 0) {
					$.each(data.originalFiles, function (index, file) {
						if (file.size > 0) {
							if (sizeLimit != 0 && sizeLimit < file.size) {
								flag = false;
								var _sizeLimitStr = AWSFile.formatSize(sizeLimit);
								_sizeLimitStr = _sizeLimitStr.replace(".00", "");
								$.simpleAlert(文件大小不允许超过 + _sizeLimitStr, "info");
								return false;
							}
						} else {
							flag = false;
							$.simpleAlert(空文件不能上传, "info");
							return false;
						}
					});
				}
				// 判断后缀
				if (flag) {
					if (data.originalFiles.length > 0) {
						$.each(data.originalFiles, function (index, file) {
							var dotIndex = file.name.lastIndexOf(".");
							var fileType = file.name.substring(dotIndex + 1, file.name.length);
							if ($.inArray(fileType, AWSImportDataApi.blackFileArr) == -1) {
								flag = false;
								$.simpleAlert('后缀为' + fileType + '的文件不允许上传', "info");
								return false;
							}
						});
					}
				}
				return flag;
			}
		});
	},
//校验文件
	checkExcelFile: function (importStrategy) {
		var importFiles = AWSImportDataApi.addImportFiles;
		if (importStrategy == "update") {
			importFiles = AWSImportDataApi.updateImportFiles;
		}
		AWSImportDataApi.header = "";
		AWSImportDataApi.modifyHeader = "";
		$("#validateresult").html("");
		$("#validateProcess").show();
		$("#import_validate_result").hide();
		AWSImportDataApi.isCheck = 1;
		awsui.ajax.request({
			url: './jd',
			method: 'POST',
			dataType: 'json',
			async: false,
			data: {
				sid: $("#sid").val(),
				cmd: 'CLIENT_DW_IMPORT_CHECKEXCELFILE',
				appId: $("#appId").val(),
				processGroupId: processGroupId,
				dwViewId: dwViewId,
				importFiles: awsui.encode(importFiles),
				importStrategy: importStrategy,
				BPMHostName: AWSImportDataApi.BPMHostName
			},
			success: function (r, options) {
				AWSImportDataApi.importId = r.data.id;
				//读取校验进度
				setTimeout(function () {
					AWSImportDataApi.updateProcessBar(0, "validateProcessBar");
					AWSImportDataApi.getCheckPorgress();
				}, 1000);
			}
		});
	},
//获取校验进度
	getCheckPorgress: function () {
		awsui.ajax.request({
			url: "./jd",
			method: "POST",
			data: {
				sid: $("#sid").val(),
				id: AWSImportDataApi.importId,
				appId: $("#appId").val(),
				processGroupId: processGroupId,
				dwViewId: dwViewId,
				cmd: "CLIENT_DW_IMPORT_GETCHECKPROCESS",
				BPMHostName: AWSImportDataApi.BPMHostName
			},
			ok: function (r) {
				var progress = r.data.progress;
				timeout_ImportCheck = setTimeout(AWSImportDataApi.getCheckPorgress, 1000);	// 隔1m加载一次
				AWSImportDataApi.updateProcessBar(progress, "validateProcessBar");
				if (progress == 100) {
					AWSImportDataApi.isCheck = 0;
					clearTimeout(timeout_ImportCheck);
					$("#importdlgbutton_back").show();
					$("#validateProcess").hide();
					AWSImportDataApi.updateProcessBar(0, "validateProcessBar");
					$("#import_validate_result").show();
					//获取校验结果
					AWSImportDataApi.getCheckResult();
				}
			},
			err: function (r) {
				$.simpleAlert("获取校验EXCEL文件结果失败", "error", 1000);
			}
		});
	},
//更新进度条
	updateProcessBar: function (progress, processBar) {
		/*var divObj = $("#importDlg_DWID").find("#" + processBar);
		if (divObj.length > 0) {
			var spanObj = divObj.eq(0).find("span");
			spanObj.title = progress + "%";
			spanObj.text(progress + "%");
			var childrenDiv = divObj.eq(0).find("div");
			childrenDiv.animate({
				width: progress + "%"
			}, 100);
			return;
		}*/
		$.progress({
			elementId: processBar,
			percent: progress,
			color: "#6cca6a"
		})
	}
	,
//执行导入
	excuteImport: function () {
		AWSImportDataApi.isImport = 1;
		awsui.ajax.request({
			url: "./jd",
			method: "POST",
			data: {
				sid: $("#sid").val(),
				id: AWSImportDataApi.importId,
				appId: $("#appId").val(),
				processGroupId: processGroupId,
				dwViewId: dwViewId,
				cmd: "CLIENT_DW_IMPORT_EXECUTEIMPORTEVENT",
				BPMHostName: AWSImportDataApi.BPMHostName
			},
			ok: function (r) {
				var result = r.data.result;
				if (result == "ok") {
					//获取进度条数据和导入信息
					AWSImportDataApi.getImportInfoEvent();
					$(".awsui-wizard-bottom span[alt='finish']").each(function () {
						if ($(this).text() == "完成") {
							$(this).hide();
						}
					});
				}
			},
			err: function (r) {
				$.simpleAlert("执行导入操作失败", "error", 1000);
			}
		});
	},
	/**获取导入过程进度和结果数据*/
	getImportInfoEvent: function () {
		awsui.ajax.request({
			url: "./jd",
			method: "POST",
			data: {
				sid: $("#sid").val(),
				id: AWSImportDataApi.importId,
				appId: $("#appId").val(),
				processGroupId: processGroupId,
				dwViewId: dwViewId,
				cmd: "CLIENT_DW_IMPORT_GETIMPORTPROCESS",
				BPMHostName: AWSImportDataApi.BPMHostName
			},
			ok: function (r) {
				$(".awsui-wizard-bottom span[alt=\"next\"]").hide();
				var result = r.data.result;
				var progress = r.data.progress;
				var timeout_ImportProgressBar = setTimeout(AWSImportDataApi.getImportInfoEvent, 1000);	// 隔1m加载一次
				AWSImportDataApi.updateProcessBar(progress, "importProcessBar");
				if (progress == 100) {
					AWSImportDataApi.isImport = 0;
					clearTimeout(timeout_ImportProgressBar);
					$("#importdlgbutton_closed").show();
					$("#importdlgbutton_continue").hide();
					$("#importProcess").hide();
					AWSImportDataApi.updateProcessBar(0, "importProcessBar");
					$("#importDlg_DWID #importstep_3 .importprogressicon").html("&#59013;");
					$("#import_result").show();
					//获取校验结果
					AWSImportDataApi.getImportResult();
					$(".awsui-wizard-bottom span[alt='finish']").each(function () {
						if ($(this).text() == "完成") {
							$(this).show();
						}
					});
				} else {
				}
			},
			err: function (r) {
				$.simpleAlert("获取导入数据日志信息失败", "error", 1000);
			}
		});
	},
	//删除临时缓存
	removeImportCache: function () {
		awsui.ajax.request({
			url: "./jd",
			method: "POST",
			data: {
				sid: $("#sid").val(),
				id: AWSImportDataApi.importId,
				appId: $("#appId").val(),
				processGroupId: processGroupId,
				dwViewId: dwViewId,
				cmd: "CLIENT_DW_IMPORT_REMOVECACHE",
				BPMHostName: AWSImportDataApi.BPMHostName
			},
			ok:
				function (r) {
				}
			,
			err: function (r) {
			}
		})
	},
//获取校验结果
	getCheckResult: function () {
		var header = AWSImportDataApi.header;
		if (AWSImportDataApi.header != "") {
			header = awsui.encode(AWSImportDataApi.header);
		}
		awsui.ajax.request({
			url: "./jd",
			method: "POST",
			async: false,
			data: {
				sid: $("#sid").val(),
				id: AWSImportDataApi.importId,
				header: header,
				appId: $("#appId").val(),
				processGroupId: processGroupId,
				dwViewId: dwViewId,
				cmd: "CLIENT_DW_IMPORT_GETCHECKRESULT",
				BPMHostName: AWSImportDataApi.BPMHostName
			},
			ok:
				function (r) {
					var headerMap = r.data.headerMap;
					AWSImportDataApi.header = headerMap;
					AWSImportDataApi.modifyHeader = JSON.parse(JSON.stringify(headerMap));
					var defaultHeader = r.data.defaultHeader;
					if (defaultHeader) {
						AWSImportDataApi.defaultHeader = defaultHeader;
					}
					var sheetHeader = r.data.sheetHeader;
					if (sheetHeader) {
						AWSImportDataApi.sheetHeader = sheetHeader;
					}
					var boDefNameMap = r.data.boDefNameMap;
					if (boDefNameMap) {
						AWSImportDataApi.boDefNameMap = boDefNameMap;
					}
					var wholeValidateResult = r.data.wholeValidateResult;
					if (wholeValidateResult) {
						AWSImportDataApi.wholeValidateResult = wholeValidateResult;
					}
					AWSImportDataApi.createValidateResultTable($("#import_formlist").val());
					if (AWSImportDataApi.checkIfPass()) {
						if ($(".awsui-wizard-bottom #import_recheck").length > 0) {
							$(".awsui-wizard-bottom #import_recheck").hide();
						}
						$(".awsui-wizard-bottom span[alt='next']").show();
					} else {
						if ($(".awsui-wizard-bottom #import_recheck").length == 0) {
							$(".awsui-wizard-bottom").append('<span id="import_recheck" onclick="AWSImportDataApi.recheck()" class="button blue">重新校验</span>');
						}
						$(".awsui-wizard-bottom span[alt='next']").each(function () {
							if ($(this).text() == "下一步") {
								$(this).hide();
							}
						});
					}
					/*var validateMsg = r.data.validateMsg;
					var validateResult = r.data.validateResult;
					$("#validateresult").html(validateMsg);
					if (validateResult == 'ok') {
						$("#import_excute").show();
					} else {
						$("#import_excute").hide();
					}*/
				}
			,
			err: function (r) {
			}
		})
	},
//创建主表校验表格
	createValidateResultTable: function (formDefId) {
		$("#validateresult").html("");
		var header = AWSImportDataApi.header[formDefId];
		if (!header) {
			var formName = $("#importDlg_DWID").find("#import_formlist option:checked").text();
			$("#validateresult").html("<div style=\"text-align: center; height: 200px; cursor: pointer; background: url('../apps/com.actionsoft.apps.kms/img/no_content.png') center top  /50% 100%  no-repeat;\" >" +
				"<span style=\"display:inline-block;position:relative;top:200px;color:#C0C2C4\">请重新上传模板</span>\n" +
				"</div>");
			return;
		}
		if (AWSImportDataApi.boDefNameMap[formDefId]) {
			var mainBoDefName = AWSImportDataApi.boDefNameMap[formDefId][0].boDefName;
			var wholeValidateResult = AWSImportDataApi.wholeValidateResult[mainBoDefName];
			if (wholeValidateResult) {
				var wholeResultHtml = "";
				for (var i = 0; i < wholeValidateResult.length; i++) {
					if (wholeValidateResult[i].result == -1) {
						wholeResultHtml += wholeValidateResult[i].msg + "<br/>";
					}
				}
				if (wholeResultHtml != '') {
					var warningMsg = " <div  style=\"position: absolute; width: 60%;left: 20%;right: 20%; top: 30px; bottom: 0;\">" +
						" <div  style=\"margin-left: -264px; margin-top: -107.5px;width: 100%;position: absolute;left: 50%;top: 40%;text-align: center;\">" +
						" <span style=\"display:inline-block;width: 130px;height: 130px;line-height: 130px;\" message-type=\"warning\"><img style=\"width:130px\" src=\"../commons/js/jquery/themes/default/ui/images/messagePage/warning.png\" alt=\"\"></span>" +
						" <span style=\"max-height:140px;overflow:auto;display:inline-block;line-height: 20px;color: #999;width: 100%;padding-top: 5px;font-size: 16px;\">" + wholeResultHtml + "</span>" +
						" </div>" +
						" </div>";
					$("#validateresult").html($(warningMsg));
					return;
				}
			}
			var table = $("<table class=\"awsui-table awsui-table-bordered\" id=\"validateresult_table\"></table>");
			var header = AWSImportDataApi.header[formDefId];
			if (header) {
				var boList = AWSImportDataApi.boDefNameMap[formDefId];
				var defaultBoListData = [];
				for (var i = 1; i < boList.length; i++) {
					var temp = {};
					temp.id = boList[i].boDefName;
					temp.text = boList[i].boTitle;
					defaultBoListData.push(temp);
				}
				var mainHeader = header[mainBoDefName];
				var defaultMap = AWSImportDataApi.defaultHeader[formDefId][mainBoDefName];
				var defaultData = [];
				for (var i = 0; i < defaultMap.length; i++) {
					var defaultJson = {};
					defaultJson.id = defaultMap[i].name;
					defaultJson.text = defaultMap[i].title;
					defaultData.push(defaultJson);
				}
				var theadHtml = "<thead><tr><th width='85px'></th>";
				var tbodyHtml = $("<tbody></tbody>");
				var formField = $("<tr></tr>");
				formField.append($("<td >表单字段</td>"));
				var validateResult = "<tr><td >校验结果</td>";
				var preview_0 = "";
				var preview_1 = "";
				var preview_n = "";
				for (var i = 0; i < mainHeader.length; i++) {
					theadHtml += "<th width='135px' style='overflow: hidden;white-space: nowrap;text-overflow: ellipsis;'>" + mainHeader[i].sheetTitle + "</th>";
					var formFieldtd = $("<td></td>");
					var select = $("<select class='modifyHeader' sheettitle='" + mainHeader[i].sheetTitle + "' validateResultPer='" + mainHeader[i].validateResultPer + "'></select>");
					formFieldtd.append(select);
					formField.append(formFieldtd);
					formFieldtd.find("select").select2({width: 130, data: defaultData});
					formFieldtd.find("select").val(mainHeader[i].name).trigger("change");
					formFieldtd.find("select").on("change", function () {
						var mArr = [];
						$(".modifyHeader").each(function () {
							var m = {};
							m.name = $(this).val();
							m.sheetTitle = $(this).attr("sheettitle");
							m.title = $(this).find("option:checked").text();
							m.validateResultPer = $(this).attr("validateResultPer");
							mArr.push(m);
						});
						AWSImportDataApi.modifyHeader[formDefId][mainBoDefName] = mArr;
						if (AWSImportDataApi.checkHeaderIfModify()) {
							if ($(".awsui-wizard-bottom #import_recheck").length == 0) {
								$(".awsui-wizard-bottom").append('<span id="import_recheck" onclick="AWSImportDataApi.recheck()" class="button blue">重新校验</span>');
							} else {
								$(".awsui-wizard-bottom #import_recheck").show();
							}
							$(".awsui-wizard-bottom span[alt='next']").each(function () {
								if ($(this).text() == "下一步") {
									$(this).hide();
								}
							});
						} else {
							if ($(".awsui-wizard-bottom #import_recheck").length > 0) {
								$(".awsui-wizard-bottom #import_recheck").hide();
							}
							$(".awsui-wizard-bottom span[alt='next']").show();
						}
					});
					var validateResultPer = parseFloat(mainHeader[i].validateResultPer);
					if (validateResultPer == 100 && mainHeader[i].warnNum == 0) {
						validateResult += "<td><div class=\"awsui-iconfont\" style=\"display:inline-block;color:#6aac4d;;font-size:14px;\">&#59035;100%通过</div></td>"
					} else if (validateResultPer == 100 && mainHeader[i].warnNum > 0) {
						validateResult += "<td><a  style=\"color:#FFB90F\"  href='#' onclick=\"AWSImportDataApi.getErrorMsg('" + formDefId + "','" + mainBoDefName + "','" + mainHeader[i].name + "')\">" + "100%通过(有警告)</a></td>"
					} else {
						validateResult += "<td><a href='#'  style=\"color:red\" onclick=\"AWSImportDataApi.getErrorMsg('" + formDefId + "','" + mainBoDefName + "','" + mainHeader[i].name + "')\"><div class=\"awsui-iconfont\" style=\"display:inline-block;font-size:14px;color:red;\">&#59107;</div>" + (100 - validateResultPer).toFixed(2) + "%未通过</a></td>"
					}
					if (mainHeader[i].preview_0 != undefined) {
						preview_0 += "<td>" + mainHeader[i].preview_0 + "</td>";
					}
					if (mainHeader[i].preview_1 != undefined) {
						preview_1 += "<td>" + mainHeader[i].preview_1 + "</td>";
					}
					if (mainHeader[i].preview_n != undefined) {
						preview_n += "<td>" + mainHeader[i].preview_n + "</td>";
					}
				}
				if (defaultBoListData.length > 0) {
					for (var i = 0; i < defaultBoListData.length; i++) {
						if (AWSImportDataApi.defaultHeader[formDefId][defaultBoListData[i].id] != null) {
							theadHtml += "<th width='130px' title='" + defaultBoListData[i].text + "' style='overflow: hidden;white-space: nowrap;text-overflow: ellipsis;'>" + defaultBoListData[i].text + "</th>";
							var formFieldtd = $("<td></td>");
							var select = $("<select></select>");
							formFieldtd.append(select);
							formField.append(formFieldtd);
							formFieldtd.find("select").select2({width: 110, data: defaultBoListData, minimumResultsForSearch: "Infinity"});
							formFieldtd.find("select").val(defaultBoListData[i].id).trigger("change");
							if (AWSImportDataApi.checkIfPass(formDefId, defaultBoListData[i].id)) {
								if (AWSImportDataApi.checkIfHasWarn(formDefId, defaultBoListData[i].id)) {//有警告
									validateResult += "<td><div class=\"awsui-iconfont\" style=\"display:inline-block;font-size:14px;color:#FFB90F;\">&#58890;</div><a href='#' onclick=\"AWSImportDataApi.createSubValidateResultTable('" + formDefId + "','" + defaultBoListData[i].id + "','" + defaultBoListData[i].text + "')\">全部通过(有警告)</a></td>"
								} else {
									validateResult += "<td><div class=\"awsui-iconfont\" style=\"display:inline-block;font-size:14px;color:#6aac4d;\">&#59035;</div><a href='#' onclick=\"AWSImportDataApi.createSubValidateResultTable('" + formDefId + "','" + defaultBoListData[i].id + "','" + defaultBoListData[i].text + "')\">全部通过(点击查看)</a></td>"
								}
							} else {
								validateResult += "<td><a href='#' style=\"color:red\" onclick=\"AWSImportDataApi.createSubValidateResultTable('" + formDefId + "','" + defaultBoListData[i].id + "','" + defaultBoListData[i].text + "')\">未通过(点击查看)</a></td>"
							}
							if (preview_0 != '') {
								preview_0 += "<td></td>";
							}
							if (preview_1 != '') {
								preview_1 += "<td></td>";
							}
							if (preview_n != '') {
								preview_n += "<td></td>";
							}
						}
					}
				}
				theadHtml += "</tr></thead>";
				validateResult += "</tr>";
				tbodyHtml.append(formField).append(validateResult);
				if (preview_0 != '') {
					preview_0 = "<tr><td >第1行预览</td>" + preview_0 + "</tr>";
					tbodyHtml.append(preview_0);
				}
				if (preview_1 != '') {
					preview_1 = "<tr><td >第2行预览</td>" + preview_1 + "</tr>";
					tbodyHtml.append(preview_1);
				}
				if (preview_n != '') {
					preview_n = "<tr><td >最后1行预览</td>" + preview_n + "</tr>";
					tbodyHtml.append(preview_n);
				}
				table.append(theadHtml);
				table.append(tbodyHtml);
				$("#validateresult").html(table);
				if (wholeValidateResult) {
					var wholeWarnHtml = "";
					for (var i = 0; i < wholeValidateResult.length; i++) {
						if (wholeValidateResult[i].result == 0) {
							wholeWarnHtml += wholeValidateResult[i].msg + "<br/>";
						}
					}
					if (wholeWarnHtml != '') {
						$("#validateresult").append("<div style='margin-top:10px;color:#FFB90F'>" + wholeWarnHtml + "</div>");
					}
				}
			} else {
				var formName = $("#importDlg_DWID").find("#import_formlist option:checked").text();
				$("#validateresult").html("<div style=\"text-align: center; height: 200px; cursor: pointer; background: url('../apps/com.actionsoft.apps.kms/img/no_content.png') center top  /50% 100%  no-repeat;\" >" +
					"<span style=\"display:inline-block;position:relative;top:200px;color:#C0C2C4\">" + formName + "暂无校验结果，请上传模板</span>\n" +
					"</div>");
			}
		} else {
			var formName = $("#importDlg_DWID").find("#import_formlist option:checked").text();
			$("#validateresult").html("<div style=\"text-align: center; height: 200px; cursor: pointer; background: url('../apps/com.actionsoft.apps.kms/img/no_content.png') center top /50% 100%  no-repeat;\" >" +
				"<span style=\"display:inline-block;position:relative;top:200px;color:#C0C2C4\">" + formName + "暂无校验结果，请上传模板</span>\n" +
				"</div>");
		}
	},
//创建子表校验表格
	createSubValidateResultTable: function (formDefId, boDefName, boTitle) {
		var wholeValidateResult = AWSImportDataApi.wholeValidateResult[boDefName];
		if (wholeValidateResult) {
			var wholeResultHtml = "";
			for (var i = 0; i < wholeValidateResult.length; i++) {
				if (wholeValidateResult[i].result == -1) {
					wholeResultHtml += wholeValidateResult[i].msg + "<br/>";
					break;
				}
			}
			if (wholeResultHtml != "") {
				var warningMsg = " <div  style=\"position: absolute; width: 60%;left: 20%;right: 20%; top: 30px; bottom: 0;\">" +
					" <div  style=\"width: 100%;position: absolute;left: 0%;top: 20%;text-align: center;\">" +
					" <span style=\"display:inline-block;width: 130px;height: 130px;line-height: 130px;\" message-type=\"warning\"><img style=\"width:130px\" src=\"../commons/js/jquery/themes/default/ui/images/messagePage/warning.png\" alt=\"\"></span>" +
					" <span style=\"max-height:140px;overflow:auto;display:inline-block;line-height: 20px;color: #999;width: 100%;padding-top: 5px;font-size: 16px;\">" + wholeResultHtml + "</span>" +
					" </div>" +
					" </div>";
				$("#subvalidate").html(warningMsg);
				$("#subvalidate-dialog").dialog({"title": boTitle});
				return;
			}
		}
		var table = $("<table class=\"awsui-table awsui-table-bordered\" id=\"validateresult_table\"></table>");
		var header = AWSImportDataApi.modifyHeader[formDefId];
		var boList = AWSImportDataApi.boDefNameMap[formDefId];
		var defaultBoListData = [];
		var subHeader = header[boDefName];
		var defaultMap = AWSImportDataApi.defaultHeader[formDefId][boDefName];
		var defaultData = [];
		for (var i = 0; i < defaultMap.length; i++) {
			var defaultJson = {};
			defaultJson.id = defaultMap[i].name;
			defaultJson.text = defaultMap[i].title;
			defaultData.push(defaultJson);
		}
		var theadHtml = "<thead><tr><th width='100px'></th>";
		var tbodyHtml = $("<tbody></tbody>");
		var formField = $("<tr></tr>");
		formField.append($("<td>表单字段</td>"));
		var validateResult = "<tr><td>校验结果</td>";
		for (var i = 0; i < subHeader.length; i++) {
			theadHtml += "<th width='135px' style='overflow: hidden;white-space: nowrap;text-overflow: ellipsis;'>" + subHeader[i].sheetTitle + "</th>";
			var formFieldtd = $("<td></td>");
			var select = $("<select class='modifyHeader' sheettitle='" + subHeader[i].sheetTitle + "' validateResultPer='" + subHeader[i].validateResultPer + "'></select>");
			formFieldtd.append(select);
			formField.append(formFieldtd);
			formFieldtd.find("select").select2({width: 130, data: defaultData});
			formFieldtd.find("select").val(subHeader[i].name).trigger("change");
			formFieldtd.find("select").on("change", function () {
				var mArr = [];
				$("#subvalidate .modifyHeader").each(function () {
					var m = {};
					m.name = $(this).val();
					m.sheetTitle = $(this).attr("sheettitle");
					m.title = $(this).find("option:checked").text();
					m.validateResultPer = $(this).attr("validateResultPer");
					mArr.push(m);
				});
				AWSImportDataApi.modifyHeader[formDefId][boDefName] = mArr;
				if (AWSImportDataApi.checkHeaderIfModify()) {
					if ($(".awsui-wizard-bottom #import_recheck").length == 0) {
						$(".awsui-wizard-bottom").append('<span id="import_recheck" onclick="AWSImportDataApi.recheck()" class="button blue">重新校验</span>');
					} else {
						$(".awsui-wizard-bottom #import_recheck").show();
					}
					$(".awsui-wizard-bottom span[alt='next']").each(function () {
						if ($(this).text() == "下一步") {
							$(this).hide();
						}
					});
				} else {
					if ($(".awsui-wizard-bottom #import_recheck").length > 0) {
						$(".awsui-wizard-bottom #import_recheck").hide();
					}
					$(".awsui-wizard-bottom span[alt='next']").show();
				}
			});
			var validateResultPer = parseFloat(subHeader[i].validateResultPer);
			if (validateResultPer == 100 && subHeader[i].warnNum == 0) {
				validateResult += "<td><img src='../apps/_bpm.portal/img/dw/dwimport-dot-green.png'/>100%通过</td>"
			} else if (validateResultPer == 100 && subHeader[i].warnNum > 0) {
				validateResult += "<td><a  style=\"color:#FFB90F\"  href='#' onclick=\"AWSImportDataApi.getErrorMsg('" + formDefId + "','" + boDefName + "','" + subHeader[i].name + "')\">" + "100%通过(有警告)</a></td>"
			} else {
				validateResult += "<td><a  style=\"color:red\"  href='#' onclick=\"AWSImportDataApi.getErrorMsg('" + formDefId + "','" + boDefName + "','" + subHeader[i].name + "')\">" + (100 - validateResultPer).toFixed(2) + "%未通过(点击查看)</a></td>"
			}
		}
		theadHtml += "</tr></thead>";
		validateResult += "</tr>";
		tbodyHtml.append(formField).append(validateResult);
		table.append(theadHtml);
		table.append(tbodyHtml);
		$("#subvalidate").html(table);
		if (wholeValidateResult) {
			var wholeWarnHtml = "";
			for (var i = 0; i < wholeValidateResult.length; i++) {
				if (wholeValidateResult[i].result == 0) {
					wholeWarnHtml += wholeValidateResult[i].msg + "<br/>";
				}
			}
			if (wholeWarnHtml != "") {
				$("#subvalidate").append("<div style='margin-top:10px;color:#FFB90F'>" + wholeWarnHtml + "</div>");
			}
		}
		$("#subvalidate-dialog").dialog({"title": boTitle});
	},
//获取校验错误信息
	getErrorMsg: function (formDefId, boDefName, boItemName) {
		AWSImportDataApi.errorMsgCurrentPage = 1;
		AWSImportDataApi.hasNextPage = false;
		awsui.ajax.request({
			url: "./jd",
			method: "POST",
			async: false,
			data: {
				sid: $("#sid").val(),
				id: AWSImportDataApi.importId,
				appId: $("#appId").val(),
				processGroupId: processGroupId,
				dwViewId: dwViewId,
				formDefId: formDefId,
				boDefName: boDefName,
				boItemName: boItemName,
				pageSize: AWSImportDataApi.errorMsgPageSize,
				pageNo: AWSImportDataApi.errorMsgCurrentPage,
				cmd: "CLIENT_DW_IMPORT_GETERRORMSG",
				BPMHostName: AWSImportDataApi.BPMHostName
			},
			ok: function (r) {
				AWSImportDataApi.errorMsgCurrentPage = r.data.errorInfo.pageNo;
				AWSImportDataApi.hasNextPage = r.data.errorInfo.hasNextPage;
				var errorMsg = r.data.errorInfo.errorMsg;
				var errorHtml = "";
				for (var i = 0; i < errorMsg.length; i++) {
					if (errorMsg.result == -1) {
						errorHtml += "第" + errorMsg[i].rowNum + "行: 值  " + errorMsg[i].boItemValue + "；错误信息  <span style='color:red'>" + errorMsg[i].msg + "</span></br>";
					} else {
						errorHtml += "第" + errorMsg[i].rowNum + "行: 值  " + errorMsg[i].boItemValue + "；警告信息  <span style='color:#FFB90F'>" + errorMsg[i].msg + "</span></br>";
					}
				}
				$("#errorMsg").html(errorHtml);
				if (AWSImportDataApi.hasNextPage == "true") {
					$("#errorMsg-dialog #errormorebtn").off("click").on("click", function () {
						AWSImportDataApi.getErrorMsgNextPage(formDefId, boDefName, boItemName);
					});
					$("#errorMsg-dialog #errormorebtn").show();
				}
				$("#errorMsg-dialog").dialog();
			}
		});
	},
//获取校验错误信息下一页
	getErrorMsgNextPage: function (formDefId, boDefName, boItemName) {
		awsui.ajax.request({
			url: "./jd",
			method: "POST",
			async: false,
			data: {
				sid: $("#sid").val(),
				id: AWSImportDataApi.importId,
				appId: $("#appId").val(),
				processGroupId: processGroupId,
				dwViewId: dwViewId,
				formDefId: formDefId,
				boDefName: boDefName,
				boItemName: boItemName,
				pageSize: AWSImportDataApi.errorMsgPageSize,
				pageNo: AWSImportDataApi.errorMsgCurrentPage,
				cmd: "CLIENT_DW_IMPORT_GETERRORMSG",
				BPMHostName: AWSImportDataApi.BPMHostName
			},
			ok: function (r) {
				AWSImportDataApi.errorMsgCurrentPage = r.data.errorInfo.pageNo;
				AWSImportDataApi.hasNextPage = r.data.errorInfo.hasNextPage;
				var errorMsg = r.data.errorInfo.errorMsg;
				var errorHtml = "";
				for (var i = 0; i < errorMsg.length; i++) {
					if (errorMsg.result == -1) {
						errorHtml += "第" + errorMsg[i].rowNum + "行: 值  " + errorMsg[i].boItemValue + "；错误信息  <span style='color:red'>" + errorMsg[i].msg + "</span></br>";
					} else {
						errorHtml += "第" + errorMsg[i].rowNum + "行: 值  " + errorMsg[i].boItemValue + "；警告信息  <span style='color:#FFB90F'>" + errorMsg[i].msg + "</span></br>";
					}
				}
				$("#errorMsg").append(errorHtml);
				if (AWSImportDataApi.hasNextPage == "true") {
					$("#errorMsg-dialog #errormorebtn").show();
				} else {
					$("#errorMsg-dialog #errormorebtn").hide();
				}
			}
		});
	},
//检查表头映射是否改变
	checkHeaderIfModify: function () {
		var header = AWSImportDataApi.header;
		var modifyHeader = AWSImportDataApi.modifyHeader;
		for (var formDefId in header) {
			var d = header[formDefId];
			var m = modifyHeader[formDefId];
			for (var boDefName in d) {
				var d1 = d[boDefName];
				var m1 = m[boDefName];
				for (var i = 0; i < d1.length; i++) {
					if (m1[i].name != d1[i].name) {
						return true;
					}
				}
			}
		}
		return false;
	}
	,
//重新校验
	recheck: function () {
		if (AWSImportDataApi.checkIfRepeat()) {
			$("#importdlgbutton_back").hide();
			$("#validateresult").html("");
			$("#validateProcess").show();
			$("#import_validate_result").hide();
			AWSImportDataApi.isCheck = 1;
			awsui.ajax.request({
				url: './jd',
				method: 'POST',
				dataType: 'json',
				async: false,
				data: {
					sid: $("#sid").val(),
					cmd: 'CLIENT_DW_IMPORT_RECHECKEXCELFILE',
					appId: $("#appId").val(),
					processGroupId: processGroupId,
					dwViewId: dwViewId,
					id: AWSImportDataApi.importId,
					header: awsui.encode(AWSImportDataApi.modifyHeader)
				},
				success: function (r, options) {
					AWSImportDataApi.header = JSON.parse(JSON.stringify(AWSImportDataApi.modifyHeader));
					//读取校验进度
					setTimeout(function () {
						AWSImportDataApi.getCheckPorgress()
					}, 1000);
				}
			});
		}
	}
	,
	checkIfRepeat: function () {
		var flag = true;
		var arr = [];
		$("#validateresult_table select").each(function () {
			var name = $(this).val();
			if (arr.indexOf(name) > -1) {
				$.simpleAlert("存在重复列【" + $(this).find("option:checked").text() + "】");
				flag = false;
			}
			arr.push(name);
		});
		return flag;
	},
//是否全部通过检验
	checkIfPass: function (f, b) {
		var ifPass = true;
		if (f && b) {
			if (AWSImportDataApi.wholeValidateResult && AWSImportDataApi.wholeValidateResult != '') {
				var wholeValidateResult = AWSImportDataApi.wholeValidateResult[b];
				if (wholeValidateResult) {
					for (var i = 0; i < wholeValidateResult.length; i++) {
						if (wholeValidateResult[i].result == -1) {
							ifPass = false;
							break;
						}
					}
				}
			}
			var boItem = AWSImportDataApi.header[f][b];
			for (var i = 0; i < boItem.length; i++) {
				if (boItem[i].validateResultPer != 100) {
					ifPass = false;
				}
			}
		} else {
			var header = AWSImportDataApi.header;
			for (var formDefId in header) {
				var d = header[formDefId];
				for (var boDefName in d) {
					if (AWSImportDataApi.wholeValidateResult && AWSImportDataApi.wholeValidateResult != '') {
						var wholeValidateResult = AWSImportDataApi.wholeValidateResult[boDefName];
						if (wholeValidateResult) {
							for (var i = 0; i < wholeValidateResult.length; i++) {
								if (wholeValidateResult[i].result == -1) {
									ifPass = false;
									break;
								}
							}
						}
					}
					var d1 = d[boDefName];
					for (var i = 0; i < d1.length; i++) {
						if (d1[i].validateResultPer != 100) {
							ifPass = false;
						}
					}
				}
			}
		}
		return ifPass;
	}
	,
	checkIfHasWarn: function (f, b) {
		var ifHasWarn = false;
		if (f && b) {
			if (AWSImportDataApi.wholeValidateResult && AWSImportDataApi.wholeValidateResult != '') {
				var wholeValidateResult = AWSImportDataApi.wholeValidateResult[b];
				if (wholeValidateResult) {
					for (var i = 0; i < wholeValidateResult.length; i++) {
						if (wholeValidateResult[i].result == 0) {
							ifHasWarn = true;
							break;
						}
					}
				}
			}
			var boItem = AWSImportDataApi.header[f][b];
			for (var i = 0; i < boItem.length; i++) {
				if (boItem[i].validateResultPer == 100 && boItem[i].warnNum > 0) {
					ifHasWarn = true;
				}
			}
		}
		return ifHasWarn;
	},
//上一条表单
	prevFormItem: function (importStrategy) {
		if (importStrategy == "add") {
			var totalWidth = 0;
			$("#importDlg_DWID").find(".addFormItemList").find(".formItem").each(function () {
				totalWidth += $(this).outerWidth() + 90;
			});
			var oldPosition = $("#importDlg_DWID").find(".addFormItemList").position().left;
			var nowPosition = oldPosition + 272;
			$("#importDlg_DWID").find(".addFormItemList").css("left", nowPosition + "px");
			if (560 - nowPosition >= totalWidth) {
				$("#importDlg_DWID").find("#add-nextbtn").hide();
			} else {
				$("#importDlg_DWID").find("#add-nextbtn").show();
			}
			if (nowPosition >= 0) {
				$("#importDlg_DWID").find("#add-prevbtn").hide();
			} else {
				$("#importDlg_DWID").find("#add-prevbtn").show();
			}
		} else {
			var totalWidth = 0;
			$("#importDlg_DWID").find(".updateFormItemList").find(".formItem").each(function () {
				totalWidth += $(this).outerWidth() + 90;
			});
			var oldPosition = $("#importDlg_DWID").find(".updateFormItemList").position().left;
			var nowPosition = oldPosition + 272;
			$("#importDlg_DWID").find(".updateFormItemList").css("left", nowPosition + "px");
			if (560 - nowPosition >= totalWidth) {
				$("#importDlg_DWID").find("#update-nextbtn").hide();
			} else {
				$("#importDlg_DWID").find("#update-nextbtn").show();
			}
			if (nowPosition >= 0) {
				$("#importDlg_DWID").find("#update-prevbtn").hide();
			} else {
				$("#importDlg_DWID").find("#update-prevbtn").show();
			}
		}
	}
	,
//下一条表单
	nextFormItem: function (importStrategy) {
		if (importStrategy == "add") {
			var totalWidth = 0;
			$("#importDlg_DWID").find(".addFormItemList").find(".formItem").each(function () {
				totalWidth += $(this).outerWidth() + 90;
			});
			var oldPosition = $("#importDlg_DWID").find(".addFormItemList").position().left;
			var nowPosition = oldPosition - 272;
			$("#importDlg_DWID").find(".addFormItemList").css("left", nowPosition + "px");
			if (816 - nowPosition >= totalWidth) {
				$("#importDlg_DWID").find("#add-nextbtn").hide();
			} else {
				$("#importDlg_DWID").find("#add-nextbtn").show();
			}
			if (nowPosition >= 0) {
				$("#importDlg_DWID").find("#add-prevbtn").hide();
			} else {
				$("#importDlg_DWID").find("#add-prevbtn").show();
			}
		} else {
			var totalWidth = 0;
			$("#importDlg_DWID").find(".updateFormItemList").find(".formItem").each(function () {
				totalWidth += $(this).outerWidth() + 90;
			});
			var oldPosition = $("#importDlg_DWID").find(".updateFormItemList").position().left;
			var nowPosition = oldPosition - 272;
			$("#importDlg_DWID").find(".updateFormItemList").css("left", nowPosition + "px");
			if (816 - nowPosition >= totalWidth) {
				$("#importDlg_DWID").find("#update-nextbtn").hide();
			} else {
				$("#importDlg_DWID").find("#update-nextbtn").show();
			}
			if (nowPosition >= 0) {
				$("#importDlg_DWID").find("#update-prevbtn").hide();
			} else {
				$("#importDlg_DWID").find("#update-prevbtn").show();
			}
		}
	}
	,
//获取导入结果
	getImportResult: function () {
		awsui.ajax.request({
			url: './jd',
			method: 'POST',
			dataType: 'json',
			async: false,
			data: {
				sid: $("#sid").val(),
				cmd: 'CLIENT_DW_IMPORT_GETIMPORTRESULT',
				appId: $("#appId").val(),
				processGroupId: processGroupId,
				dwViewId: dwViewId,
				id: AWSImportDataApi.importId,
				BPMHostName: AWSImportDataApi.BPMHostName
			},
			success: function (r, options) {
				var result = r.data.result;
				var resultInfoHtml = $("<div style='display:inline-block;'></div>");
				if (result.importBeforeException) {
					var importBeforeExceptionHtml = "";
					var importBeforeException = result.importBeforeException;
					for (var key in importBeforeException) {
						importBeforeExceptionHtml += importBeforeException[key] + "<br/>";
					}
					resultInfoHtml.append(importBeforeExceptionHtml);
				}
				if (result.importAfterException) {
					var importAfterExceptionHtml = "";
					var importAfterException = result.importAfterException;
					for (var key in importAfterException) {
						importAfterExceptionHtml += importAfterException[key] + "<br/>";
					}
					resultInfoHtml.append(importAfterExceptionHtml);
				}
				if (result.importResult) {
					var importResultHtml = "<br/>";
					var importResult = result.importResult;
					for (var i = 0; i < importResult.length; i++) {
						importResultHtml += importResult[i] + "<br/>";
					}
					resultInfoHtml.append(importResultHtml);
					if (importResult.length > 0) {
						refreshData();
					} else {
						if($("#noImportDataTip").length == 0){
							resultInfoHtml.append("<span id='noImportDataTip'>没有导入任何数据</span>");
						}
					}
				} else {
					if($("#noImportDataTip").length == 0){
						resultInfoHtml.append("<span id='noImportDataTip'>没有导入任何数据</span>");
					}
				}
				if (result.importWholeResult) {
					var importResultHtml = "<br/>";
					var importWholeResult = result.importWholeResult;
					for (var i = 0; i < importWholeResult.length; i++) {
						importResultHtml += importWholeResult[i] + "<br/>";
					}
					resultInfoHtml.append(importResultHtml);
				}
				$("#importDlg_DWID #import_result").append(resultInfoHtml);
			}
		});
	}
	,
//检查是否存在正在进行的导入任务
	checkImportTask: function () {
		var hasImportTask = false;
		awsui.ajax.request({
			url: './jd',
			method: 'POST',
			dataType: 'json',
			async: false,
			data: {
				sid: $("#sid").val(),
				cmd: 'CLIENT_DW_IMPORT_GETIMPORTTASKBYIP',
				appId: $("#appId").val(),
				processGroupId: processGroupId,
				dwViewId: dwViewId,
				BPMHostName: AWSImportDataApi.BPMHostName
			},
			success: function (r) {
				if (r.data && r.data.importInfo) {
					AWSImportDataApi.importId = r.data.importInfo.importId;
					AWSImportDataApi.step = r.data.importInfo.step;
					AWSImportDataApi.importStrategy = r.data.importInfo.importStrategy;
					if (r.data.importInfo.header && r.data.importInfo.header != '') {
						AWSImportDataApi.header = JSON.parse(r.data.importInfo.header);
					}
					hasImportTask = true;
				}
			}
		});
		return hasImportTask;
	}
	,
//恢复导入进度
	restoreImportStep: function (step) {
		if (step == "validate") {
			//恢复到校验进度
			var importStrategy = AWSImportDataApi.importStrategy;
			var formList = AWSImportDataApi.addFormList;
			if (importStrategy == "update") {
				formList = AWSImportDataApi.updateFormList;
			}
			if (formList.length <= 1) {
				$("#importDlg_DWID").find(".import_formlistcontainer").hide();
			}
			$("#importDlg_DWID").find("#import_formlist").select2({data: formList, width: 200, minimumResultsForSearch: "Infinity"});
			$("#importDlg_DWID").find("#import_formlist").on("change", function (e) {
				AWSImportDataApi.createValidateResultTable($("#import_formlist").val());
			});
			$("#importdlgbutton_back").hide();
			$("#validateresult").html("");
			$("#validateProcess").show();
			$("#import_validate_result").hide();
			//显示步骤2
			$("#importDlg_DWID").find('div[id ^= "importstep"]').hide();
			$("#importDlg_DWID").find("#importstep_2").show();
			AWSImportDataApi.getCheckPorgress();
		} else if (step == "import") {
			//恢复到导入进度
			$("#importDlg_DWID").find('div[id ^= "importstep"]').hide();
			$("#importDlg_DWID").find("#importstep_3").show();
			AWSImportDataApi.getImportInfoEvent();
		}
	}
}
var AWSBatchPrintQrApi = {
	batchPrintQrPop: function () {
		var appId = $("#appId").val();
		var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_DW_BATCH_PRINT_CONFIG_PAGE&dwViewId=" + dwViewId + "&processGroupId=" + processGroupId + "&appId=" + appId;
		var dlg = FrmDialog.open({
			id:"qrcodeprintconfig",
			title: "打印纸张设置",
			width: 900,
			height: 480,
			url: url,
			data: {},
			buttons: [
				{
					text: '确定', cls: "qrpdfblue blue", handler: function () {
						if (!FrmDialog.win().validate()) {
							return;
						}
						//$.simpleAlert("读取数据, 数据正在读取中", "loading");
						var params = FrmDialog.win().getQrPrintSettingParams();
						var paramsOrgian = FrmDialog.win().getQrPrintSettingParams();
						var qrText = FrmDialog.win().getQrText();
						var qrTextEncode = FrmDialog.win().getQrTextEncode();
						var qrVarArr = AWSBatchPrintQrApi.matchQrTextArr(qrText);//解析出 $[XXXXX]
						var qrVarConstantArr = AWSBatchPrintQrApi.matchQrTextConstantArr(qrText);//解析出 %_XXXXX_%
						var paramStr = JSON.stringify(params);
						params = JSON.parse(params);
						var dataScope = params.dataScope;//0 勾选 1全部
						var formDefId = params.formDefId;//dw批量打印配置中 选定的formDefId
						var bindIdColumn = params.bindIdColumn;//dw批量打印配置中 sql数据源指定的bindId列
						var qrTextType = params.qrTextType;// 0 自定义 1 table
						function parseQrText(info, eachQrText) {
							function parseDisplayRule(value, eachName) {
								if (eachName.indexOf("_") == 0) {
									eachName = eachName.substring(1);
								}
								if (info[eachName + "_SHOW_RULE_SUFFIX"] != undefined) {
									value = info[eachName + "_SHOW_RULE_SUFFIX"];
									if (typeof value == "object") {
										var typeS = value["typeS"];
										if (typeS && typeS == "AWS_OBJ_ORG_USER") {
											value = value["username"];
										}
									}
								}
								if (qrTextType == 1) {
									value = BASE64.encoder(value);
								}
								return value;
							}
							
							if (qrVarArr != null && qrVarArr.length > 0) {
								for (var k = 0; k < qrVarArr.length; k++) {
									var eachName = qrVarArr[k].replace("$[", "").replace("]", "");
									var value = info[eachName];
									value = AWSBatchPrintQrApi.formatQrUnComonValue(info, eachName, value);
									value = parseDisplayRule(value, eachName);
									eachQrText = eachQrText.replace(qrVarArr[k], value);
								}
							}
							if (qrVarConstantArr != null && qrVarConstantArr.length > 0) {
								for (var j = 0; j < qrVarConstantArr.length; j++) {
									var eachName = qrVarConstantArr[j].replace("%_", "").replace("_%", "");
									var value = info[eachName];
									value = AWSBatchPrintQrApi.formatQrUnComonValue(info, eachName, value);
									value = parseDisplayRule(value, eachName);
									eachQrText = eachQrText.replace(qrVarConstantArr[j], value);
								}
							}
							if (qrVarArr == null && qrVarConstantArr == null) {
								eachQrText = qrTextEncode;
							}
							return eachQrText;
						}
						
						//获取参数配置数据后 先去后台查数据列表
						if (dataScope == "0") {
							//1 获取勾选
							var selectedItems = getGridSelectedRows();
							if (selectedItems.length == 0) {
								$.simpleAlert("请先勾选要打印的数据");
								return false;
							} else {
								var qrTextStr = "";
								var bindIdStr = "";
								for (var i = 0; i < selectedItems.length; i++) {
									var info = selectedItems[i]["rowData"];
									var eachBindId = "";
									if (bindIdColumn != "") {
										//sql数据源
										eachBindId = info[bindIdColumn];
									} else {
										eachBindId = info["_BINDID"];
									}
									bindIdStr += eachBindId + "@@@@,";
									var eachQrText = parseQrText(info, qrText);
									qrTextStr += eachQrText + "@@@@,"
								}
								//dlg.close();
								AWSBatchPrintQrApi.nextStep(dlg,paramStr, paramsOrgian, bindIdStr, formDefId, qrTextStr);
							}
						} else if (dataScope == "1") {
							//2 查全部
							var obj = $grid.awsGrid("option");
							var data = {
								cmd: "CLIENT_DW_DATA_GRIDJSON",
								sid: $("#sid").val(),
								isDesign :  typeof DWDesigner != "undefined",
								appId: $("#appId").val(),
								pageNow: 1,
								dwViewId: dwViewId,
								processGroupId: processGroupId,
								processGroupName: processGroupName,
								condition: DWGrid.sortRemote(obj, condition),
								extend: "{urlLimit: 10000}"
							};
							awsui.ajax.request({
								method: "POST",
								url: './jd',
								data: data,
								ok: function (r) {
									if (r.result == "ok") {
										var maindata = r.data.maindata;
										var items = maindata.items;
										var qrTextStr = "";
										var bindIdStr = "";
										if (items.length) {
											for (var i = 0; i < items.length; i++) {
												var info = items[i];
												var eachBindId = "";
												if (bindIdColumn != "") {
													//sql数据源
													eachBindId = info[bindIdColumn];
												} else {
													eachBindId = info["_BINDID"];
												}
												bindIdStr += eachBindId + "@@@@,";
												var eachQrText = parseQrText(info, qrText);
												qrTextStr += eachQrText + "@@@@,"
											}
										} else {
											$.simpleAlert("没有查询到数据！");
										}
										//dlg.close();
										AWSBatchPrintQrApi.nextStep(dlg,paramStr, paramsOrgian, bindIdStr, formDefId, qrTextStr);
										
									}
								},
								err: function (r) {
									$.simpleAlert("查询失败", "error", 1000);
								}
							});
							//（当前条件筛选的结果，如果超过1万条，只处理前1万条）
						}
						//根据数据列表和配置生成html(打印时页面遮罩等待，生成一个PDF，用DIV大窗浏览器直接显示，可关闭DIV)
						//往后台发送请求生成pdf
						//pdf路径返回后打开
					}
				},
				{
					text: '取消', handler: function () {
						dlg.close();
					}
				}
			]
		});
		$(".button.qrpdfblue").attr("disabled", true);
		$(".button.qrpdfblue").addClass("disable");
	},
	nextStep: function (dlg,params, paramsOrgian, bindIdStr, formDefId, qrText) {
		if (bindIdStr.length > 0) {
			$(".button.qrpdfblue").attr("disabled", true);
			$(".button.qrpdfblue").addClass("disable");
			$(".generagePdfText").remove();
			$(".qrpdfblue").before("<div class='generagePdfText'></div>");
			var loadingTxt= "正在生成PDF，请稍候...";
			$(".generagePdfText").html(loadingTxt);
			//$.simpleAlert(loadingTxt, "loading");
			dlg.win().showLoading(loadingTxt);
			var pcontent = "";
			var data = {
				cmd: "CLIENT_DW_QRCODE_EXPORT_PDF",
				sid: $("#sid").val(),
				param: paramsOrgian,
				bindIdStr: bindIdStr,
				formDefId: formDefId,
				dwViewId: dwViewId,
				appId: $("#appId").val(),
				processGroupId: processGroupId,
				qrText: qrText,
				pageContent: pcontent
			};
			awsui.ajax.request({
				method: "POST",
				url: './jd',
				data: data,
				ok: function (r) {
					$(".button.qrpdfblue").removeAttr("disabled");
					$(".button.qrpdfblue").removeClass("disable");
					dlg.win().closeLoading();
					//$.simpleAlert("close");
					if (r.result == "ok") {
						if (r.data.flag) {
							var pdfUrl = r.data.pdfUrl;
							var fileName = r.data.fileName;
							var html = "<a href='#' onclick=\"downloadQrPdf('" + pdfUrl + "');return false;\"><span>点击下载：" + fileName + "</span></a>";
							$(".generagePdfText").html(html);
							var option = {
								callback: function () {
									downloadQrPdf(pdfUrl);
								}
							};
							$.simpleAlert("生成成功", "ok", 2000, option);
							
						} else {
							$.simpleAlert("生成失败", "error", 2000);
						}
					}
				}, err: function (r) {
					dlg.win().closeLoading();
					$.simpleAlert("生成失败", "error", 2000);
				}
			});
		}
	},
	matchQrTextArr: function (str) {
		var arr1 = [];
		//解析出 $[XXXXX]
		var regex = /\$\[(.+?)\]/g;
		arr1 = str.match(regex);
		return arr1;
	},
	matchQrTextConstantArr: function (str) {
		var arr1 = [];
		//解析出 %_XXXXX_%
		var regex = /\%\_(.+?)\_\%/g;
		arr1 = str.match(regex);
		return arr1;
	},
	formatQrUnComonValue: function (info, eachName, value) {
		var ColumnType = getGridFieldValue(info, 'COLUMNTYPE_' + eachName);
		var ColumnExtType = getGridFieldValue(info, 'COLUMNTYPE_EXT_' + eachName);
		if (ColumnExtType != null && ColumnExtType != "" && ColumnExtType != undefined) {
			ColumnType = ColumnExtType;
		}
		switch (ColumnType) {
			/*
			case "multiline":
				value = "";
				break;
			case "AdvancedTypeset":
				value = "";
				break;
			*/
			case "slider":
				var config = formatColumnValue(info, eachName, value);
				var ColumnExtType = getGridFieldValue(info, 'COLUMNTYPE_EXT_' + eachName);
				if (ColumnExtType != null && ColumnExtType != "" && ColumnExtType != undefined) {
					if (!this.isJSON(config)) {
						return config;
					}
				}
				if (typeof config == "string") {
					config = JSON.parse(config);
				}
				var showValue = config.value != null ? parseInt(config.value, 10) : 0;
				value = showValue;
				break;
			/*
			case "currency":
				value = "货币";
				break;
			case "file":
				value = "附件";
				break;
			*/
			case "buttons":
				value = "按钮";
				break;
			case "XCode":
				var uiSetting = value;
				var codeInfo = uiSetting.codeInfo;
				value = codeInfo;
				break;
			case "LogoP":
				value = "图片标识";
				break;
			default:
				break;
		}
		return value;
	}
	
}

function downloadQrPdf(pdfUrl) {
	if (pdfUrl.indexOf("./df") == 0) {
		pdfUrl += "&isInline=false";
		$("#DWdownFileFrame").attr("src", pdfUrl);
	}
}

/*
 * 表单外链
 */
var AWSShareLinkQrCodeApi = {
	managementDialog:function(){
		var appId = $("#appId").val();
		var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_DW_SHARE_LINK_CONFIG_PAGE&processGroupId=" + processGroupId + "&processDefId=" + processDefid+ "&appId=" + appId;
		$.openSidebar({
			url : url,
			title : "管理和设置外链",
			closeText : "收起",
			width : "80%",
			isMode : false,
			duration : "slow",
			color:"#fff",
			iframeId : "dwShareLinkSidebar",
			onClose : function(){
				//console.log("I was closed.");
			}
		});
	}
};
var AWSBatchPrintFormTplApi = {
	intId: "",
	showConfigDialog: function () {
		awsui.ajax.request({
			url: './jd',
			method: 'POST',
			dataType: 'json',
			async: false,
			data: {
				sid: $("#sid").val(),
				cmd: 'CLIENT_DW_FORMPRINT_GET_TPL_LIST',
				appId: $("#appId").val(),
				processGroupId: processGroupId,
				dwViewId: dwViewId
			},
			success: function (r, options) {
				var tplList = r.data.tplList;
				var select2Opt = {
					data: tplList,
					width: '240'
				}

				if(tplList.length == 0){
					$("#checkedData").check("disable");
					$("#allData").check("disable");
				}else{
					$("#checkedData").check("enable");
					$("#allData").check("enable");
				}
				AWSBatchPrintFormTplApi.showBatchFormPrintDlg(tplList);
				if(tplList.length == 0){
 					$("#batch-formprint-dlg .button").attr("disabled", true);
					$("#batch-formprint-dlg .button").addClass("disable");
					$(".formprint-tpllist-tr-cls").hide();
					$(".formprint-notpllist-tr-cls").show();
				}else if(tplList.length ==1){
					$(".formprint-tpllist-tr-cls").hide();
					$(".formprint-notpllist-tr-cls").hide();
				}else{
					$(".formprint-tpllist-tr-cls").show();
					$(".formprint-notpllist-tr-cls").hide();
				}
				$("#formPrintTplList").select2(select2Opt);
			}
		});
	},
	showBatchFormPrintDlg: function (tplList) {
		$("#batch-formprint-dlg").dialog({
			title: "批量打印", model: true, draggable: true, width: 400, height: 170,
			buttons: [{
				text: "生成PDF", cls: "qrpdfblue blue", handler: function () {
					AWSBatchPrintFormTplApi.AWSDWBatchPrintFormTplData();
				}
			},
				{
					text: "关闭", handler: function () {
						$("#batch-formprint-dlg").dialog("close");
					}
				},
				{
					text: "查看任务", cls: "leftaligncls", handler: function () {
						AWSBatchPrintFormTplApi.showExportDataHistoryForFormPrint();
					}
				}
			]
		});
		$(".leftaligncls").css("float", "left");
		$(".awsui-dialog .dlg-content").css("margin", "0px");
		$(".awsui-dialog .dlg-content").css("border", "none");
		$(".awsui-dialog .dlg-title").css("margin-bottom", "5px");


			var selectedItems = getGridSelectedRows();
			if (selectedItems.length > 0) {
				$("#checkedData").check("check");
				if(tplList.length != 0){
					$(".button.qrpdfblue").removeAttr("disabled");
					$(".button.qrpdfblue").removeClass("disable");
				}
			} else {
				$("#allData").check("check");
				if(tplList.length != 0){
					$(".button.qrpdfblue").removeAttr("disabled");
					$(".button.qrpdfblue").removeClass("disable");
				}
			}


		$("#checkedData").on("ifChanged", function () {
			var selectedItems = getGridSelectedRows();
			if ($(this).prop("checked") && selectedItems.length == 0) {
				$.simpleAlert("请先勾选要打印的数据");
				$(".button.qrpdfblue").attr("disabled", true);
				$(".button.qrpdfblue").addClass("disable");
				return false;
			} else {
				$(".button.qrpdfblue").removeAttr("disabled");
				$(".button.qrpdfblue").removeClass("disable");
			}
		});
		$("#allData").on("ifChanged", function () {
			if(tplList.length != 0){
				$(".button.qrpdfblue").removeAttr("disabled");
				$(".button.qrpdfblue").removeClass("disable");
				$(".button.qrpdfblue").removeClass("disable");
			}
		});
	},
	showExportDataHistoryForFormPrint: function () {
		var params = {
			cmd: "CLIENT_DW_FORMPRINT_EXPORT_HISTORY",
			appId: $("#appId").val(),
			dwViewId: dwViewId,
			processGroupId: processGroupId
		}
		AWSBatchPrintFormTplApi.doExportAjaxForFormprint(params);
	},
	doExportAjaxForFormprint: function (params) {
		disableAll();
		params = params ? params : {};
		params['sid'] = sessionId;
		awsui.ajax.request({
			type: "POST", url: "./jd", data: params, dataType: "json", alert: false,
			success: function (r) {
				enableAll();
				if (r.result == "ok") {
					if (r.msg != null && r.msg != "") {
						$.simpleAlert(r.msg, "info", r.msg.length < 8 ? 1000 : 2000);
					}
					window.clearInterval(intId);
					if ($('#fileExportInfos').length > 0) {
						$('#fileExportInfos').remove();
					}
					if (r.data.html == "") {
						$.simpleAlert(暂无任务, "info", 2000);
						return;
					}
					$('body').append(r.data.html);
					$('#fileExportInfos').dialog({
						width: 800,
						title: 数据导出任务列表,
						onClose: function () {
							$.mask("close", true);
							window.clearInterval(intId);
						},
						buttons: [{
							text: 关闭,
							cls: 'blue',
							handler: function () {
								$('#fileExportInfos').dialog('close');
								//$("#window-mask").remove();
								$.mask("close", true);
							}
						}]
					});
					if (r.data.cacheId == null) {
						return;
					}
					params["cacheId"] = r.data.cacheId;
					params["cmd"] = "CLIENT_DW_FORMPRINT_EXPORT_CHECK";
					intId = self.setInterval(function () {
						AWSBatchPrintFormTplApi.doExportAjaxCheckShow(params, intId);
					}, 1000);
				} else if (r.result == "error") {
					$.simpleAlert(导出失败 + "：" + r.msg, r.result);
				} else {
				}
			},
			error: function (data, ioArgs) {
				$.simpleAlert(数据加载失败, "error", 2000, {
					model: true
				});
			}
		});
	},
	AWSDWBatchPrintFormTplData: function () {
		var bindIdStr = "";
		var dataScope = "0";//0 勾选 1全部
		if ($("#checkedData").prop("checked")) {
			dataScope = 0;
		}
		if ($("#allData").prop("checked")) {
			dataScope = 1;
		}
		if (dataScope == "0") {
			//1 获取勾选
			var selectedItems = getGridSelectedRows();
			if (selectedItems.length == 0) {
				$.simpleAlert("请先勾选要打印的数据");
				return false;
			} else {
				var bindIdStr = "";
				var taskIdStr = "";
				for (var i = 0; i < selectedItems.length; i++) {
					var info = selectedItems[i]["rowData"];
					var eachBindId = info["_BINDID"];
					var eachTaskId = info["_TASKID"];
					bindIdStr += eachBindId + "@@@@,";
					taskIdStr += eachTaskId + "@@@@,";
				}
				AWSBatchPrintFormTplApi.nextStep(bindIdStr, taskIdStr);
			}
		} else if (dataScope == "1") {
			//2 查全部
			var obj = $grid.awsGrid("option");
			var data = {
				cmd: "CLIENT_DW_DATA_GRIDJSON",
				sid: $("#sid").val(),
				isDesign :  typeof DWDesigner != "undefined",
				appId: $("#appId").val(),
				pageNow: 1,
				dwViewId: dwViewId,
				processGroupId: processGroupId,
				processGroupName: processGroupName,
				condition: DWGrid.sortRemote(obj, condition),
				extend: "{urlLimit: 10000}"
			};
			awsui.ajax.request({
				method: "POST",
				url: './jd',
				data: data,
				ok: function (r) {
					if (r.result == "ok") {
						var maindata = r.data.maindata;
						var items = maindata.items;
						var bindIdStr = "";
						var taskIdStr = "";
						if (items.length) {
							for (var i = 0; i < items.length; i++) {
								var info = items[i];
								var eachBindId = info["_BINDID"];
								var eachTaskId = info["_TASKID"];
								bindIdStr += eachBindId + "@@@@,";
								taskIdStr += eachTaskId + "@@@@,";
							}
							AWSBatchPrintFormTplApi.nextStep(bindIdStr, taskIdStr);
						} else {
							$.simpleAlert("没有查询到数据！");
						}
					}
				},
				err: function (r) {
					$.simpleAlert("查询失败", "error", 1000);
				}
			});
			//（当前条件筛选的结果，如果超过1万条，只处理前1万条）
		}
	},
	nextStep: function (bindIdStr, taskIdStr) {
		var formDefId = $("#formPrintTplList").val();
		if (!formDefId) {
			$.simpleAlert('[模板]不允许为空', "info", 2000);
			return false;
		}
		var params = {
			sid: sessionId,
			cmd: "CLIENT_DW_FORMPRINT_EXPORT_PDF",
			appId: $("#appId").val(),
			processGroupId: processGroupId,
			dwViewId: dwViewId,
			bindIdStr: bindIdStr,
			taskIdStr: taskIdStr,
			formDefId: formDefId
		};
		AWSBatchPrintFormTplApi.doExportAjaxForFormprint(params);
	},
	// 导出检测(界面化)
	doExportAjaxCheckShow: function (params, intId) {
		params = params ? params : {};
		params["type"] = "interface";
		var cacheId = params["cacheId"];
		var p = {
			type: "POST",
			url: "./jd",
			data: params,
			timeout: 600000,
			dataType: "json",
			success: function (r) {
				if (r.result == "error") {
					window.clearInterval(intId);
					$.simpleAlert(导出失败 + "：" + r.msg, "error");
				} else {
					var tds = $("#" + cacheId).find("td");
					if (r.data.complete == true) {
						window.clearInterval(intId);
						var urljson = r.data.urljson;
						if (urljson.result == "error") {
							$.simpleAlert(导出失败 + "：" + urljson.msg, "error");
							// tds.eq(0).html(r.data.fileName);
							tds.eq(2).html(导出失败);
							tds.eq(3).html("<a title=\"" + 删除 + "\" onclick=\"AWSBatchPrintFormTplApi.removeExportForFormPrint('" + cacheId + "')\"><img src=\"../commons/img/instance/task/delete16.png\"/></a>");
						} else if (urljson.result == "warning") {
							$.simpleAlert(urljson.msg, "warning", 2000);
							tds.eq(2).html("<font color='red' style='cursor:help;' onclick='$.simpleAlert(\"" + urljson.msg + "\",\"error\")'>" + 导出失败 + "</font>");
							tds.eq(3).html("<a title=\"" + 删除 + "\" onclick=\"AWSBatchPrintFormTplApi.removeExportForFormPrint('" + cacheId + "')\"><img src=\"../commons/img/instance/task/delete16.png\"/></a>");
						} else {
							// tds.eq(0).html(r.data.fileName);
							tds.eq(2).html(完成);
							var buttons = "<a title=\"" + 下载 + "\" onclick=\"AWSBatchPrintFormTplApi.downLoadExportForFormPrint('" + cacheId + "','" + urljson.msg + "')\"><img src=\"../commons/js/jquery/themes/default/ui/images/download.png\"/></a>" + "&nbsp;&nbsp;<a title=\"" + 删除 + "\" onclick=\"AWSBatchPrintFormTplApi.removeExportForFormPrint('" + cacheId + "')\"><img src=\"../commons/img/instance/task/delete16.png\"/></a>"
							tds.eq(3).html(buttons);
							AWSBatchPrintFormTplApi.downLoadExportForFormPrint(cacheId, urljson.msg, true);
						}
					} else {
						if (r.data.state == "loading") {
							tds.eq(2).html(正在准备数据);
							tds.eq(3).html("<a title=\"" + 删除任务 + "\" onclick=\"AWSBatchPrintFormTplApi.removeExportForFormPrint('" + cacheId + "')\"><img src='../commons/img/instance/process/terminate16.png'/></a>");
						} else if (r.data.state == "writing") {
							// tds.eq(2).tooltip({text:"文件正在写入服务器（" + r.data.total + "）"});
							tds.eq(2).html(正在写入文件);
							tds.eq(3).html("");
						} else {
							var proBarHtml = getProBarHtml(tds.eq(2), r.data.nownum, r.data.total);
							if (proBarHtml != null) {
								tds.eq(2).html(proBarHtml);
							}
						}
					}
				}
			},
			error: function (data, ioArgs) {
				window.clearInterval(intId);
				$.simpleAlert(数据加载失败, "error", 2000, {
					model: true
				});
			}
		}
		awsui.ajax.request(p);
	},
	removeExportForFormPrint: function (id) {
		$.confirm({
			title: 提示,
			content: 确定要删除此下载记录吗,
			model: true,
			onConfirm: function () {
				window.clearInterval(intId);
				var params = {
					cmd: "CLIENT_DW_FORMPRINT_EXPORT_CHECK",
					sid: sessionId,
					appId: $("#appId").val(),
					processGroupId: processGroupId,
					cacheId: id,
					order: "stop"
				}
				var p = {
					type: "POST",
					url: "./jd",
					data: params,
					timeout: 600000,
					dataType: "json",
					success: function (r) {
						if (r.result == "error") {
							$.simpleAlert(删除失败 + "：" + r.msg, "error");
						} else {
							$("#" + id).remove();
							$.mask("close");
							$.mask("close");
							if ($("#fileAllInfos tr").length <= 1) {
								$('#fileExportInfos').dialog('close');
							}
							setTimeout(function () {
								$.simpleAlert(任务已删除, "ok", 2000);
							}, 1);
						}
					},
					error: function (data, ioArgs) {
						$.simpleAlert(数据加载失败, "error", 2000, {
							model: true
						});
					}
				}
				awsui.ajax.request(p);
			},
			onClose: function () {
				$.mask();
				$("#window-mask").css("z-index", 133);
				return true;
			},
			onCancel: function () {
				$.mask();
				$("#window-mask").css("z-index", 133);
				return true;
			}
		});
		$("#window-mask").css("z-index", 500);
	},
// 下载导出任务
	downLoadExportForFormPrint: function (id, urljsonstr, openFlag) {
		if (urljsonstr.indexOf("./df") == 0) {
			//生成完毕后可点击下载，如果用户一直停留等待，完毕可自动下载PDF，新窗口浏览器打开
			if (openFlag != undefined && openFlag) {
				window.open(urljsonstr);
			} else {
				$("#DWdownFileFrame").attr("src", urljsonstr + "&isInline=false");
			}
		}
		try {
			urljsonstr = unescape(urljsonstr);
			urljsonstr = JSON.parse(urljsonstr);
		} catch (e) {
			urljsonstr = null;
		}
		if (urljsonstr != null && urljsonstr.result == "error") {
			$.simpleAlert(下载错误执行导出时失败 + "，" + urljson.msg, "error");
		} else {
			var tds = $("#" + id).find("td").eq(2).html(完成);
			// removeExport(id);
		}
	}
};