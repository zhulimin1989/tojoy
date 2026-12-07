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
			type : OPEN_TARGET_TAB,
			title : ""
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
			type : OPEN_TARGET_TAB,
			title : ""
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
 * 获取当前grid所选择行的数据（json数组形式,顺序按选中的顺序）
 */
function getGridSelectedRowDatas() {
	var selectedItems = $grid.awsGrid("getRows");
	return selectedItems;
}

/**
 * 获取当前grid所选择行的索引（数组形式，并与所选行的数据相对应,顺序按选中的顺序）
 */
function getGridSelectedRowIndxs() {
	var selectedRowIndx = $grid.awsGrid("getSelectRowIndx");
	return selectedRowIndx;
}

/**
 * 获取当前所选中的行的索引值
 * 
 * @return {} 行的索引值，当未有行被选中的时候，返回undefined
 */
function getCurrentRowIndex() {
	return $grid.awsGrid("getSelectRowIndx");
}

/**
 * 获取当前grid未选择行的索引（数组形式）
 */
function getGridUnSelectedRowIndxs() {
	return $grid.awsGrid("getUnSelectRowIndx");
}

/**
 * 获取当前未选中的行的数据
 * 
 * @return 未选中行的数据
 */
function getGridUnSelectedDatas() {
	return $grid.awsGrid("getUnSelectedRow");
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
	var ui = $grid.awsGrid("option");
	var rpp = ui.dataModel.rPP;
	return rowIndx % rpp;
}

/**
 * 根据列名获取配置
 */
function seacrhColconfigByName(name) {
	var colsCons = $grid.awsGrid("option").colModel;
	for (var i = 0; i < colsCons.length; i++) {
		if (colsCons[i].dataIndx == name) {
			return colsCons[i];
		}
	}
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
	var data = $grid.awsGrid("option").dataModel.data;
	return data[rowIndx];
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
function setStyleByCell(name, rowIndx, style) {
	var colIndx = $grid.awsGrid("getColIndxFromDataIndx", name);
	var $td = $grid.awsGrid("getCell", {
		rowIndxPage : rowIndx,
		colIndx : colIndx
	});
	var newStyle = setDefaultProperties(colIndx, style);
	$($td).css({
		textAlign : newStyle.align,
		backgroundColor : newStyle.bgColor
	});
	var aobj = $(this).find("a");
	if (aobj.length > 0) {
		newStyle.color = newStyle.color == "black" ? "#004177" : newStyle.color
		aobj.css({
			fontSize : newStyle.fontSize,
			color : newStyle.color
		});
	}
	$($td).find("span").css({
		fontSize : newStyle.fontSize,
		color : newStyle.color
	});
}

/**
 * 根据列名设置样式(整行) style {fontSize,color,align,bgColor}
 */
function setStyleByRow(rowIndx, style) {
	var $tr = $grid.awsGrid("getRow", {
		rowIndxPage : rowIndx
	});
	var t = 0;
	if (gridobj.numberCell) {
		t++;
	}
	if (gridobj.colModel[0] != null && gridobj.colModel[0].dataIndx == "$fx1") {
		t++;
	}
	$($tr).find("td").each(function(i) {
		if (i < t) {
			return true;
		}
		var newStyle = setDefaultProperties($(this).attr("pq-col-indx"), style);
		$(this).css({
			textAlign : newStyle.align,
			backgroundColor : newStyle.bgColor
		});
		var aobj = $(this).find("a");
		if (aobj.length > 0) {
			newStyle.color = newStyle.color == "black" ? "#004177" : newStyle.color
			aobj.css(style);
		}
		$(this).find("span").css(style);
	});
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
	var colsCons = $grid.awsGrid("option").colModel;
	var cellStyles = colsCons[colIndx].cellStyles;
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
