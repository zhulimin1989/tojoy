// 存储当前的打开的目标
var currentTarget;
// dialog宽高
var WIDTH = "700";
var HEIGHT = "400";
$(document).ready(function () {
	if ($("#dw_centerGrid .awsui-message-page").length > 0) {
		$("#dw_centerGrid .awsui-message-page").css("position", "inherit");
		return;
	}
	//处理其他模式
	if (window.DWdataList && viewType.lastIndexOf("LayoutD") == -1 && viewType.lastIndexOf("LayoutC") == -1 && viewType.lastIndexOf("LayoutE") == -1) {
		DWPC.init();
	}
	// 初始化内嵌iframe
	dragseparater();
	//初始化搜索按钮
	$("#searchertoolbar input[name=xcond]").on("keydown", function (evt) {
		var keycode = (evt.keyCode ? evt.keyCode : evt.which);
		if (keycode == $.ui.keyCode.ENTER) {
			// getFixedValue($(this).attr('id'), false);
			//搜索与查询保持一致
			advancedSearchSubmitFunction();
		}
	});
	initSelect2Condition();
	// 初始化导出按钮
	$("input[name=dwexportradio]").on("ifChecked", function () {
		changeExportType();
	});
	$("#exportSelected").on("ifChanged", function () {
		if ($(this).prop("checked")) {
			$("#maxNum").attr("disabled", true);
		} else {
			$("#maxNum").removeAttr("disabled");
		}
	});
	//initExportNoButton();
	if (!$grid) {
		$("#exportNo2,#exportNo1").hide()
	}
	if (dsearch == 2) {
		setBtnState();
		if (window.advancedSearchSubmitFunction != null) {
			advancedSearchSubmitFunction();
		} else if ($("#searchertoolbar").length == 1 || $("button[name=DW_toobar_searcher]").length > 0) {
			doSearch();
		}
	} else if (dsearch == 1) {
		if (window.advancedSearchSubmitFunction != null) {
			advancedSearchSubmitFunction();
		} else {
			doSearch();
		}
	}
	$("li[name=DWorders]").on("ifClicked", function () {
		setQueryOrder(this);
		doSearch(condition, true);
	});
	if (window.DW_Calendar_Conf) {
		DW_Calendar_Conf.target = $(".dwcalendar");
		DW_Calendar_Conf.customSetPoints = function (obj) {
			DWCalendarHelper.getCalendarRangeData(obj);
		}
		DW_Calendar_Conf.dayClick = function (obj) {
			var advanceCondition = window.getAdvancedSearchSubmitFunction ? getAdvancedSearchSubmitFunction() : {};
			var qn = getFixedValAll();
			advanceCondition.qk = qn.qk;
			advanceCondition.xCond = qn.xCond;
			DWPC.dataModel.clearSelects();
			doSearch(advanceCondition, null, null, null, {isCalendar: true});
		}
		window.DW_Calendar_Conf.calendar = new DWCalendar(DW_Calendar_Conf);
	}
	if ((dwType == 0 || dwType == 1) && window.navtab == null) {
		resizeDwGrid();
	}
	printTool.init();
	DWSearcher.init();
});
var DWSearcher = {
	init: function () {
		this.requiredFields = window.DW_Searcher_Required;
		this.buildRequired();
		var conditionXcond = $("#searchertoolbar").find("input[name=\"xcond\"]");
		var conditionXcondDiv = $("#searchertoolbar").find(".sfdiv");
		if (conditionXcond.length == 1 && conditionXcondDiv.length == 1) {
			conditionXcondDiv.css("margin-left", "12px");
		}
	},
	buildRequired: function () {
		if (this.requiredFields) {
			var isPop = $("#popbox").length > 0;
			for (var i = 0, size_i = this.requiredFields.length; i < size_i; i++) {
				var requiredField = this.requiredFields[i];
				var $inputDiv = null;
				if (requiredField.type == "级联") {
					$inputDiv = $("[name='" + $.escapeSelector(requiredField.id).toLowerCase() + "']").eq(0).parent().parent();
				} else if (requiredField.type == "复选组") {
					$inputDiv = $("[name='" + $.escapeSelector(requiredField.asField) + "']").eq(0).parent().parent().parent().parent().parent().css("display", "inline-flex");
				} else if (requiredField.type == "列表") {
					$inputDiv = $("#" + $.escapeSelector(requiredField.asField)).parent().parent();
				} else if (requiredField.type == "范围") {
					$inputDiv = $("#" + $.escapeSelector(requiredField.asField)).parent().parent();
				} else {
					$inputDiv = $("#" + $.escapeSelector(requiredField.asField)).parent();
				}
				if (isPop) {
					$inputDiv.prev().addClass("required");
				} else {
					$inputDiv.parent().addClass("required");
				}
			}
		}
	},
	check: function (condition) {
		if (this.requiredFields) {
			// var rFields = JSON.parse(JSON.stringify(this.requiredFields));
			// var likeC = condition.likeC;
			// for (var i = 0, size_i = likeC.length; i < size_i; i++) {
			// 	var likeCElement = likeC[i];
			// 	if (rFields[likeCElement.Field] != null && likeCElement.ConditionValue != "") {
			// 		delete rFields[likeCElement.Field];
			// 	}
			// }
			var msgs = [];
			for (var i = 0, size_i = this.requiredFields.length; i < size_i; i++) {
				var requiredField = this.requiredFields[i];
				if (requiredField.type == "复选组") {
					if ($("[name='" + $.escapeSelector(requiredField.asField) + "']:checked").length == 0) {
						msgs.push("[", requiredField.title, "]" + 不允许为空 + "<br>");
					}
				} else {
					var valueObj = null;
					if (requiredField.type == "树形数据字典") {
						valueObj = $("#" + $.escapeSelector(requiredField.asField)).eq(0);
					} else if (requiredField.type == "级联") {
						valueObj = $("[name='" + $.escapeSelector(requiredField.id).toLowerCase() + "']").eq(0);
					} else {
						valueObj = $("[id^='" + $.escapeSelector(requiredField.asField) + "']").eq(0);
					}
					valueObj.each(function () {
						if ($(this).val() == "") {
							msgs.push("[", requiredField.title, "]" + 不允许为空 + "<br>");
							return false;
						}
					});
				}
			}
			if (msgs.length > 0) {
				$.simpleAlert(msgs.join(""), "info", 2000);
				return true;
			}
		}
		return false;
	}
}
// 处理普遍行为
var formatShow = function (ui, ty) {
	var rowIndx = ui.rowIndxPage;
	var dataIndxStr = ui.dataIndx;
	var data = ui.dataModel.data;
	var columnTitle = ui.column.title;
	var rowData = ui.rowData;
	if (rowData.noData) {
		return "***";
	}
	var styleInfo = getGridFieldValue(rowData, 'AWS_DW_FIXED_COLUMN_STYLE');
	if (styleInfo == null)
		return '';
	formaterTool.value = getGridFieldValue(rowData, dataIndxStr);
	// return formaterTool.value;
	var ColumnType = getGridFieldValue(rowData, 'COLUMNTYPE_' + dataIndxStr);
	var ColumnExtType = getGridFieldValue(rowData, 'COLUMNTYPE_EXT_' + dataIndxStr);
	if (ColumnExtType != null && ColumnExtType != "" && ColumnExtType != undefined) {
		ColumnType = ColumnExtType;
	}
	formaterTool.rowData = rowData;
	formaterTool.rowIndx = rowIndx;
	formaterTool.column = ui.column;
	formaterTool.dataIndxStr = dataIndxStr;
	formaterTool.behaviorTarget = 'tab';
	formaterTool.tooltip = getGridFieldValue(rowData, 'AWS_DW_FIXED_COLUMN_TOOLTIP');
	formaterTool.finalCallEvent = ty == "rd" ? getFinalCallEvent(rowData, rowIndx, dataIndxStr, ui.colIndx) : "";
	formaterTool.finalStyle = formatColumnStyle(formaterTool.value, rowData, styleInfo, ui, dataIndxStr, formaterTool.finalCallEvent != '' || ColumnType == "multiline" || ColumnType == "AdvancedTypeset");
	if (styleInfo.isT) { // 如果是统计
		return formaterTool.countH(ui);
	}
	formaterTool.styleInfo = styleInfo;
	var show = '';
	var isSys = false;
	switch (dataIndxStr) {
		case "_STATUS_IMG":
			show = formaterTool.status_img();
			isSys = true;
			break;
		case "_ISUNDO":
			show = formaterTool.undo();
			isSys = true;
			break;
		case "_TRACK":
			show = formaterTool.track();
			isSys = true;
			break;
		case "_PRESS":
			show = formaterTool.press();
			isSys = true;
			break;
		case "_REVOKE":
			show = formaterTool.revoke();
			isSys = true;
			break;
		case "_PRIORITY":
			show = formaterTool.priority();
			isSys = true;
			break;
		case "_COSTTTIME":
			show = formaterTool.costtime(ty);
			isSys = true;
			break;
	}
	if (show != '' || isSys)
		return '<div>' + show + '</div>';
	switch (ColumnType) {
		case "multiline":
			show = formaterTool.multiline(ty);
			break;
		case "AdvancedTypeset":
			show = formaterTool.AdvancedTypeset(ty);
			break;
		case "slider":
			show = formaterTool.slider(ty);
			break;
		case "currency":
			show = formaterTool.currency(ty, formaterTool.finalStyle);
			break;
		case "file":
			show = formaterTool.file(ty);
			break;
		case "buttons":
			show = formaterTool.buttons(ty);
			break;
		case "XCode":
			show = formaterTool.XCode(ty, columnTitle);
			break;
		case "LogoP":
			show = formaterTool.LogoP(ty);
			break;
		default:
			show = formaterTool.normal();
			break;
	}
	return show;
};

function formatColumnStyle(value, rowData, styleInfo, ui, dataIndx, isAlink) {
	var cellStylesJson = {}, thisColModel = ui.column, mergeCellAttr = ui.pq_cellattr, attr = mergeCellAttr ? mergeCellAttr[dataIndx] : null, style = attr ? attr.style : null;
	var styleJson = jsonStyleTool.changeStylesToJson(style);
	//删除默认值
	if (styleJson.color && styleJson.color != "black") {
		cellStylesJson.color = styleJson.color;
	}
	if (styleJson["font-size"] && styleJson["font-size"] != "12px") {
		cellStylesJson["font-size"] = styleJson["font-size"];
	}
	if (isAlink && cellStylesJson.color == null) {
		cellStylesJson.color = "#3380E6";
	}
	if (styleInfo.isReaded == 0) {
		cellStylesJson["font-weight"] = "bold";
	}
	return jsonStyleTool.changeJsonToStyles(cellStylesJson);
	// if(isAlink){
	// 	if(style && style.replace(/\-color/g,"").indexOf("color") > -1){ //-color 防止 back ground-color混淆
	// 		var reg = /color:(.*?);/;
	// 		if(reg.test( style.replace(/\-color/g,""))){
	// 			cellStyles += "color:"+RegExp.$1+";";
	// 			iscustomColor = true;
	// 		}
	// 	}
	// }
	// //有全局样式占用font-size
	// if(rowData.pq_cellattr && rowData.pq_cellattr[dataIndx] && rowData.pq_cellattr[dataIndx].style && rowData.pq_cellattr[dataIndx].style.indexOf("font-size") > -1  ){
	// 	//行样式优先
	// 	var reg = /;font-size:(.*?);/;
	// 	if(reg.test( rowData.pq_cellattr[dataIndx].style)){
	// 		cellStyles += "font-size:"+RegExp.$1+";";
	// 	}
	// }else if(thisColModel.attr.style.indexOf("font-size:12px;") == -1){
	// 	//整体样式
	// 	var reg = /;font-size:(.*?);/;
	// 	if(reg.test(thisColModel.attr.style)){
	// 		cellStyles += "font-size:"+RegExp.$1+";";
	// 	}
	// }
	// cellStyles += isAlink ? (iscustomColor ? "" : "color:#0a8cd2;" ): "";
	// cellStyles += styleInfo.isReaded == 0 ? 'font-weight:bold;' : '';
	// return cellStyles;
}

// 对数据进行显示处理的工具对象
var formaterTool = {
	rowData: null, // 行数据
	excuteEvent: [], //执行click
	rowIndx: null, // 行数
	value: "", // 此行列的值
	dataIndxStr: "", // 此行列的名称
	column: null, // 配置信息
	styleInfo: null, // 此行列的行为过滤
	tooltip: "", // 提示
	finalStyle: "", // 最终显示的样式
	behaviorTarget: "", // 弹出方式
	finalCallEvent: "", // 方法事件
	cache: {},
	multiline: function (ty) {
		var ID = getGridFieldValue(this.rowData, 'ID');
		var BINDID = getGridFieldValue(this.rowData, 'BINDID');
		var AWS_DW_FIXED_COLUMN_TASKID = getGridFieldValue(this.rowData, 'AWS_DW_FIXED_COLUMN_TASKID');
		var taskstate = this.styleInfo.taskstate == null ? "" : this.styleInfo.taskstate;
		// 标识类型及是否修改
		var downIsReadflag = "multiline" + ty;
		var fixedValue = this.rowData[this.dataIndxStr + "_SHOW_RULE_SUFFIX"];
		// 如果没有附件则判断是只读还是编辑
		var text = this.normal(fixedValue ? fixedValue : this.value);
		var emptyFlag = "dnf";
		if (this.value == '' && (fixedValue == null || fixedValue == '')) {
			if (ty == 'rd') {
				return '<span style="' + this.finalStyle + '" ></span>';
			} else {
				text = 添加信息;
			}
			emptyFlag = "";
		}
		text = text.replace(/\n/g, "<br>");
		return '<a  href=\'#\' style=\'' + this.finalStyle + '\' onclick="openColumn(\'' + taskstate + '\',\'\',\'' + ID + '\',\'' + BINDID + '\',\'' + AWS_DW_FIXED_COLUMN_TASKID + '\',\'null\',\'' + this.dataIndxStr + '\',null,\'' + emptyFlag + '\',\'' + downIsReadflag + '\',\'' + this.rowIndx + '\');return false;">' + text + '</a>';
	},
	AdvancedTypeset: function (ty) {
		var ID = getGridFieldValue(this.rowData, 'ID');
		var BINDID = getGridFieldValue(this.rowData, 'BINDID');
		var AWS_DW_FIXED_COLUMN_TASKID = getGridFieldValue(this.rowData, 'AWS_DW_FIXED_COLUMN_TASKID');
		var taskstate = this.styleInfo.taskstate == null ? "" : this.styleInfo.taskstate;
		// 标识类型及是否修改
		var downIsReadflag = "AdvancedTypeset" + ty;
		// 如果没有附件则判断是只读还是编辑
		var text = ty == 'rd' ? 详细信息 : 编辑信息;
		var emptyFlag = "dnf";
		if (this.value == '') {
			if (ty == 'rd') {
				return '<span style="' + this.finalStyle + '" ></span>';
			} else {
				text = 添加信息;
			}
			emptyFlag = "";
		}
		return '<a  href="#" style="' + this.finalStyle + '" onclick="openColumn(\'' + taskstate + '\',\'\',\'' + ID + '\',\'' + BINDID + '\',\'' + AWS_DW_FIXED_COLUMN_TASKID + '\',null,\'' + this.dataIndxStr + '\',null,\'' + emptyFlag + '\',\'' + downIsReadflag + '\',\'' + this.rowIndx + '\');return false;">' + text + '</a>';
	},
	slider: function () {
		var config = formatColumnValue(this.rowData, this.dataIndxStr, this.value);
		var ColumnExtType = getGridFieldValue(this.rowData, 'COLUMNTYPE_EXT_' + this.dataIndxStr);
		if (ColumnExtType != null && ColumnExtType != "" && ColumnExtType != undefined) {
			if (!this.isJSON(config)) {
				return config;
			}
		}
		if (typeof config == "string") {
			config = JSON.parse(config);
		}
		var showValue = config.value != null ? parseInt(config.value, 10) : 0;
		var max = parseInt(config.max, 10);
		var per = parseFloat(showValue / max * 100, 2).toFixed(2);
		var borderRadius = per != 100 ? "border-radius:3px 0px 0px 3px" : "border-radius: 3px;";
		// 计算进度条宽度
		var width = parseInt(this.column.width, 10) - 12;
		if (this.finalCallEvent == "") {
			return "<div class= \"iae-progressBar\" style=\"width:" + width + "px\"><div style=\"width: " + per + "%;" + borderRadius + "\"><span style=\"width:" + width + "px;\">" + showValue + "</span></div></div>";
		} else {
			return "<div class= \"iae-progressBar\" style=\"cursor: pointer;width:" + width + "px\" onclick=\"" + this.finalCallEvent + "\"><div style=\"width: " + per + "%;" + borderRadius + "\"><span style=\"width:" + width + "px\">" + showValue + "</span></div></div>";
		}
	},
	currency: function (ty, finalStyle) {
		if (this.rowData[this.dataIndxStr + "_SHOW_RULE_SUFFIX"] != null) {
			return this.rowData[this.dataIndxStr + "_SHOW_RULE_SUFFIX"];
		}
		var thatvalue = this.rowData[this.dataIndxStr + "_SHOW_CONFIG"];
		var thatoldvalue = this.rowData[this.dataIndxStr];
		if (typeof (thatvalue) == "object") {
			thatvalue.value = thatvalue.value == null ? thatoldvalue : thatvalue.value;
		}
		this.value = this.formatterObject(thatvalue, finalStyle);
		return this.normal(this.value);
	},
	XCode: function (ty, columnTitle) {
		var uiSetting = this.value;
		var codeType = uiSetting.codeType;
		var codeInfo = uiSetting.codeInfo;
		var ID = getGridFieldValue(this.rowData, 'ID');
		var BINDID = getGridFieldValue(this.rowData, 'BINDID');
		var TASKID = getGridFieldValue(this.rowData, 'AWS_DW_FIXED_COLUMN_TASKID');
		var taskstate = this.styleInfo.taskstate == null ? "" : this.styleInfo.taskstate;
		var param = "\"" + taskstate + "\",\"\", \"" + ID + "\",\"" + BINDID + "\", \"" + TASKID + "\", null";
		param += ",\"" + this.dataIndxStr + "\", null, \"" + codeInfo + "\", \"XCode\", \"" + this.rowIndx + "\", \"" + columnTitle + "\"";
		if (uiSetting.gridShowType == "value") {
			// return "<a href=# style='cursor:pointer;' onclick='openColumn(" +
			// param + ");return false;'>" + codeInfo
			// + "</a>";
			return codeInfo;
			// 展示原值的的时候，不显示链接
		}
		if (codeType == "qrCode") {
			return "<a href=# style='cursor:pointer;' onclick='openColumn(" + param + ");return false;'>" + "<img src='../apps/_bpm.platform/img/ui/AWSUI.XCode.png' style='cursor:pointer'></a>";
		} else {
			return "<a href=# style='cursor:pointer;' onclick='openColumn(" + param + ");return false;'>" + "<img src='../apps/_bpm.platform/img/ui/AWSUI.BarXCode.png' style='cursor:pointer;width:16px'></a>";
		}
	},
	LogoP: function (ty) {
		var uiSetting = this.value;
		var url = uiSetting.url;
		var boItemDefName = this.dataIndxStr;
		var BINDID = getGridFieldValue(this.rowData, 'BINDID');
		//var imgHeightAndWidth = getImgNavHW(src);
		var type = "LogoP";
		if (ty == 'rd') {
			type += "rd";
			if (uiSetting.src == "../commons/img/photo.png") {
				return "<img style='width:16px;height:16px;'   src='" + uiSetting.src + "'>";
			}
		}
		var param = "openColumn(null, null, null, \"" + BINDID + "\", null, \"null\",\"" + boItemDefName + "\", null, \"" + url + "\", \"" + type + "\", " + this.rowIndx + ")";
		// var className = boDefName + "_" + boItemDefName + "_" + url;
		var className = "DW_CLIENT_" + boItemDefName + "_" + url;
		return "<img style='width:16px;height:16px;cursor:pointer;' class='" + className + "' onclick='" + param + "' src='" + uiSetting.src + "'>";
	},
	file: function (ty) {
		var ID = getGridFieldValue(this.rowData, 'ID');
		var BINDID = getGridFieldValue(this.rowData, 'BINDID');
		var AWS_DW_FIXED_COLUMN_TASKID = getGridFieldValue(this.rowData, 'AWS_DW_FIXED_COLUMN_TASKID');
		var taskstate = this.styleInfo.taskstate == null ? "" : this.styleInfo.taskstate;
		// 标识类型及是否修改
		var downIsReadflag = "download" + ty;
		// 如果没有附件则判断是只读还是编辑
		var text = ty == 'rd' ? 下载附件 : 编辑附件;
		var emptyFlag = "dnf";
		if (this.value == '') {
			if (ty == 'rd') {
				return '<span style="' + this.finalStyle + '" >-</span>';
			} else {
				text = 上传附件;
			}
			emptyFlag = "";
		}
		return '<a  href="#" style="' + this.finalStyle + '" onclick="openColumn(\'' + taskstate + '\',\'\',\'' + ID + '\',\'' + BINDID + '\',\'' + AWS_DW_FIXED_COLUMN_TASKID + '\',\'null\',\'' + this.dataIndxStr + '\',null,\'' + emptyFlag + '\',\'' + downIsReadflag + '\',\'' + this.rowIndx + '\');return false;">' + text + '</a>';
	},
	buttons: function () {
		var thatvalue = this.value;
		var blayout = thatvalue.blayout;
		var dataIndxStr = this.dataIndxStr;
		var rowIndx = this.rowIndx;
		var bindevent = (blayout == "sile" ? "" : "onmouseout=buttonout(this,'" + dataIndxStr + "','" + rowIndx + "') onmouseover=buttonover(this,'" + dataIndxStr + "','" + rowIndx + "')");
		var html = "";
		var bodyChild = "";
		var ulid = "DW_GRID_INNER_BUTTON_" + this.dataIndxStr + this.rowIndx;
		var cls = blayout == "tile" ? "dw-grid-button tile" : "dw-grid-button list";
		var isCache = this.cache["btn" + ulid];
		if (!isCache) {
			if (typeof (thatvalue) == "object") {
				for (var i = 0, size_i = thatvalue.buttons.length; i < size_i; i++) {
					var button = thatvalue.buttons[i];
					// cls = button.cls == null ? cls : button.cls;
					var ref = refConfig[button.reffun];
					var clickstr = ref != null ? ref.replace(/^onclick=/, "").replace(/^ondblclick=/, "") : "";
					if (!clickstr) {
						clickstr = "";
					}
					if (clickstr.indexOf("()") == -1) {
						clickstr = clickstr.replace(/\)$/, ",$grid.awsGrid('option').dataModel.data[" + this.rowIndx + "])");
					} else {
						clickstr = clickstr.replace(/\)$/, "$grid.awsGrid('option').dataModel.data[" + this.rowIndx + "])");
					}
					if (blayout == "list") {
						if (i == 1) {
							bodyChild += "<ul style='display:none;position:absolute;z-index:9' id='" + ulid + "' class='dw-grid-ul' >";
						}
						if (i != 0) {
							bodyChild += (i == 1 ? "" : "</li>");
							bodyChild += "<li style='text-align:center;" + this.finalStyle + button.cls + "' onclick=\"" + clickstr + "\" >" + button.name;
						} else {
							html += "<button  type='button' " + bindevent + " onclick=\"" + clickstr + "\" style='" + this.finalStyle + button.cls + "' class=\"" + cls + "\">" + button.name + "</button>";
						}
					} else if (blayout == "tile") {
						if (i != 0) {
							html += "&nbsp;";
						}
						html += "<button  type='button' onclick=\"" + clickstr + "\" style='" + this.finalStyle + button.cls + "' class=\"" + cls + "\">" + button.name + "</button>";
					}
				}
				if (blayout == "list") {
					bodyChild += "</li></ul>";
					$("#" + ulid).remove();
					$("body").append(bodyChild);
					$("#" + ulid).off("mouseout").mouseout(function (a, b, c) {
						buttonout(a, dataIndxStr, rowIndx);
					});
					$("#" + ulid).off("mouseover").mouseover(function () {
						buttonover(null, dataIndxStr, rowIndx);
					});
				}
				this.cache["btn" + ulid] = html;
				this.value = html;
			}
		} else {
			return this.normal(this.cache["btn" + ulid], true);
		}
		return this.normal(this.value, true);
	},
	status_img: function () {
		var show = this.styleInfo.statusImg != null ? this.styleInfo.statusImg : "";
		if (this.finalCallEvent == "") {
			return show;
		} else {
			return "<a href='#' onclick=\"" + this.finalCallEvent + "\">" + show + "</a>";
		}
	},
	undo: function () {
		var undo = getGridFieldValue(this.rowData, "_ISUNDO");
		var isCancelTask = this.styleInfo.isCancelTask;
		var taskTitle = getGridFieldValue(this.rowData, "_TASKTITLE");
		var taskId = getGridFieldValue(this.rowData, "_TASKID");
		var show = "";
		if (undo == "1" && isCancelTask) {
			show = "<a onclick=\"WorklistTEDW.openRevoke('" + taskId + "','" + taskTitle + "');return false;\"><span class=\"icon-16 icon-revoke\" title=\"" + titleRevoke + "\"></span></a>";
		}
		return show;
	},
	track: function () {
		var BINDID = getGridFieldValue(this.rowData, 'BINDID');
		if (BINDID == 'aws_dw_column_value_null') {
			return;
		}
		return '<a style="cursor: pointer;"   onclick="WorklistTEDW.openTrack(\'' + BINDID + '\');return false;"><span class="icon-16 icon-track" title="' + titleTrack + '"></span></a>';
	},
	press: function () {
		var isHaveSMS = this.styleInfo.isHaveSMS;
		var isShortProcess = this.styleInfo.shortProcess;
		var end = this.styleInfo.isEnd;
		var taskId = this.styleInfo.taskId;
		var BINDID = getGridFieldValue(this.rowData, 'BINDID');
		var email = end || (taskId == "" || isShortProcess) ? "" : '<a style="cursor: pointer;"  onclick="WorkbenchTaskEvent.remind(\'' + BINDID + '\',\'email\');return false;" href=""><span style="font-size: 16px;" class="awsui-iconfont" title="' + titleEmail + '">&#59167;</span></a>';
		var sms = end || !isHaveSMS ? "" : '&nbsp&nbsp<a style="cursor: pointer;"  onclick="WorkbenchTaskEvent.remind(\'' + BINDID + '\',\'sms\');return false;" href=""><span class="icon-16 icon-sms" title="' + titleSMS + '"></span></a>';
		return email + sms;
	},
	revoke: function () {
		var isRevocation = this.styleInfo.revocation;
		var end = this.styleInfo.isEnd;
		var lock = '<a><span class="icon-16 icon-lock" style="cursor: pointer;" title="' + titleLock + '"></span></a>';
		// 撤销栏-不能撤销
		var bindId = getGridFieldValue(this.rowData, '_BINDID');
		var title = getGridFieldValue(this.rowData, '_PROCESSTITLE');
		var revocation = '<a onclick="WorklistTEDW.openRevocation(\'' + bindId + '\',\'' + title + '\');return false;"><span class="icon-16 icon-revocation" title="' + titleRevocation + '"></span></a>';
		var revocationSpan = (end == true || !isRevocation) ? lock : revocation;
		return revocationSpan;
	},
	priority: function () {
		var show = this.styleInfo.priority != null ? this.styleInfo.priority : "";
		if (this.finalCallEvent == "") {
			return show;
		} else {
			return "<a href='#' style='" + this.finalStyle + "' onclick=\"" + this.finalCallEvent + "\">" + show + "</a>";
		}
	},
	costtime: function () {
		var showValue = formatColumnValue(this.rowData, this.dataIndxStr, this.value);
		showValue = getCostTimeStr(showValue);
		var show = '<span style="' + this.finalStyle + '" >' + showValue + '</span>';
		if (this.finalCallEvent == "") {
			return show;
		} else {
			return "<a href='#' style='" + this.finalStyle + "' onclick=\"" + this.finalCallEvent + "\">" + show + "</a>";
		}
	},
	countH: function () {
		var value = this.rowData[this.dataIndxStr];
		if (typeof value == "object") {
			this.rowData[this.dataIndxStr + "_SHOW_CONFIG"] = value;
			return this.currency(true);
		}
		show = '<span style="' + this.finalStyle + '" >' + (value == null ? "" : value) + '</span>';
		return show;
	},
	formatterObject: function (thatvalue, finalStyle) {
		//兼容处理货币显示原值
		var ColumnExtType = getGridFieldValue(this.rowData, 'COLUMNTYPE_EXT_' + this.dataIndxStr);
		var formatValue = formatColumnValue(this.rowData, this.dataIndxStr, this.value);
		var originalValue = getGridFieldValue(this.rowData, this.dataIndxStr);
		if (ColumnExtType != null && ColumnExtType != "" && ColumnExtType != undefined) {
			if (formatValue != originalValue) {
				return formatValue;
			}
		}
		//暂时提取货币
		if (typeof (thatvalue) == "object") {
			var classStyle = "", style = "", value = thatvalue.value == null ? (thatvalue.isShowZero == "1" ? "0" : "") : thatvalue.value;
			if (thatvalue.currencySymbol == "￥") {
				classStyle = "RMB";
			} else if (thatvalue.currencySymbol == "$") {
				classStyle = "dollar";
			} else if (thatvalue.currencySymbol == "HK") {
				classStyle = "hk_RMB";
			} else if (thatvalue.currencySymbol == "EUR") {
				classStyle = "EUR";
			} else if (thatvalue.currencySymbol == "other") {
				style = "padding-left: 16px !important;background: transparent url(" + thatvalue.symbol + ") no-repeat left center !important;";
			}
			thatvalue = "<span style='vertical-align: text-top;text-align: right;" + style + finalStyle + "'class='aws-grid-editor-default " + classStyle + "'>" + value + "</span>";
		}
		return thatvalue;
	},
	normal: function (html, unOnclick) {
		var formatValue = html == null ? formatColumnValue(this.rowData, this.dataIndxStr, this.value) : html;
		var show = "";
		if (typeof formatValue != "object") {
			// finalValue = !notEscape && /[\<\>]/g.test(formatValue + "") ?
			// formatValue.replace(/\</g,
			// "&lt;").replace(/\>/g, "&gt;") : formatValue
			var finalValue = HtmlUtil.encodeValue(this.dataIndxStr, formatValue);
			show = '<span style="' + this.finalStyle + '" >' + finalValue + '</span>';
		} else {
			show = doSpecialUI(formatValue, this.finalStyle);
		}
		if (unOnclick || this.finalCallEvent == "") {
			return show;
		} else {
			return "<a href='#' style='" + this.finalStyle + "' onclick=\"" + this.finalCallEvent + "\">" + show + "</a>";
		}
	},
	isJSON: function (str) {
		if (typeof str == 'string') {
			try {
				var obj = JSON.parse(str);
				if (typeof obj == 'object' && obj) {
					return true;
				} else {
					return false;
				}
			} catch (e) {
				return false;
			}
		}
	}
}

function doSpecialUI(formatValue, finalStyle) {
	var show = "";
	if (formatValue.typeS != null && formatValue.typeS == "AWS_OBJ_ORG_USER") {
		if (formatValue.sep != null) {
			var html = "";
			for (var i = 0; i < formatValue.values.length; i++) {
				if (i != 0) {
					html += formatValue.sep;
				}
				var o = formatValue.values[i];
				if (o.value != null) {
					html += o.value;
				} else {
					html += "<span style=\"" + finalStyle + "\" userid=\"" + o.userid + "\" class=\"awsui-user-profile owner\">" + o.username + "</span>";
				}
			}
			return html;
		} else {
			show = "<span style=\"" + finalStyle + "\" userid=\"" + formatValue.userid + "\" class=\"awsui-user-profile owner\">" + formatValue.username + "</span>";
		}
	} else {
		show = '<span style="' + finalStyle + '" >' + JSON.stringify(formatValue) + '</span>';
	}
	return show;
}

// 获取此列的行为方式（打开方式-->列事件-->行事件-->）
function getFinalCallEvent(rowData, rowIndx, dataIndx, colIndx) {
	var excuteEvent = formaterTool.excuteEvent;
	var rowEvents = excuteEvent[rowIndx] = excuteEvent[rowIndx] ? excuteEvent[rowIndx] : {};
	if (customScriptEvents[dataIndx + "ScriptFunction"] != null) {
		rowEvents[dataIndx] = "customScriptEvents." + dataIndx + "ScriptFunction(" + rowIndx + ", '" + dataIndx + "', " + colIndx + ", event);";
		return "DWGridExcuteEvent(" + rowIndx + ",'" + dataIndx + "',event,this)";
	} else if (customScriptEvents.rowScriptFunction != null) {
		rowEvents[dataIndx] = "customScriptEvents.rowScriptFunction(" + rowIndx + ", '" + dataIndx + "', " + colIndx + ", event);";
		return "DWGridExcuteEvent(" + rowIndx + ",'" + dataIndx + "',event,this)";
	} else {
		return "";
	}
}

//运行时入口
function DWGridExcuteEvent(rowIndx, dataIndx, event, obj) {
	var events = formaterTool.excuteEvent[rowIndx][dataIndx];
	eval(events);
	if (event.stopPropagation) {
		event.stopPropagation();
	} else {
		event.cancelBubble = true;
	}
	if (event.preventDefault) {
		event.preventDefault();
	} else {
		event.returnValue = false;
	}
	return false;
}

function customShowRule(filedNames, callRule, setName) {
	var cols = "";
	for (var i = 0; i < filedNames.length; i++) {
		var filedName = filedNames[i];
		var configfiledName = seacrhColconfigByName(filedName);
		if (configfiledName == null) {
			$.simpleAlert("自定义显示规则无法使用：字段[" + filedName + "]在此数据源中不存在，请检查配置", "error");
			return;
		}
		if (!configfiledName.hidden && configfiledName.editable) {
			cols += filedName + ",";
			$grid.on("editAfterShowRule." + filedName, function (target, ui) {
				var dataIndx = ui.dataIndx;
				if (cols.indexOf(dataIndx) > -1) {
					var rowData = $grid.awsGrid("getRowData", ui.rowIndx);
					ui.rowData = rowData;
					if (ui.rowData.pq_cellattr && ui.rowData.pq_cellattr[setName]) {
						//初始化style
						delete ui.rowData.pq_cellattr[setName].style
					}
					var newValue = callRule(ui);
					if (newValue != null) {
						//不赋值给原值否则统计会出错，由用户自行决定
						rowData[setName + "_SHOW_RULE_SUFFIX"] = newValue;
						delete rowData[setName + "_SHOW_CONFIG"]
						delete rowData["COLUMNTYPE_" + setName]
					}
					$grid.awsGrid("refreshCell", {rowIndxPage: ui.rowIndx, dataIndx: setName});
					//$grid.awsGrid("setEditData",{track:false,rowData:rowData});
					// 如果规则列有统计则刷新统计部分
					// var cellnumber = ui.countJson != null && ui.countJson[0] != null ? ui.countJson[0][setName] : null;
					// if (cellnumber != null && cellnumber != "") {
					// 	var datas = $grid.awsGrid("option").dataModel.data;
					// 	// 计算数据
					// 	var summaryObj = calculateSummary(datas, [setName]);
					// 	var totalobj = $("#totalid");
					// 	var totaltable = totalobj.find("table").eq(0);
					// 	// 合计
					// 	cellnumber = cellnumber > gridobj.freezeCols ? (cellnumber - initH) : cellnumber;
					// 	var hjtd = totaltable.find("tr").eq(1).find("td").eq(cellnumber);
					// 	var tjtd = totaltable.find("tr").eq(2).find("td").eq(cellnumber);
					// 	var tjtdb = tjtd.find("div.pq-td-div").text();
					// 	// 如果不是虚拟字段则计算总计的值
					// 	if (tjtdb != "") {
					// 		var hjtdb = hjtd.find("div.pq-td-div").text();
					// 		var tj = (summaryObj[setName] + "").subtr(hjtdb).add(cz);
					// 		// 总计
					// 		tjtd.html("<div class='pq-td-div'>" + tj + "</div>");
					// 	}
					// 	hjtd.html("<div class='pq-td-div'>" + summaryObj[setName] + "</div>");
					// }
				}
			});
		}
	}
	$grid.on("awsgridrefresh", function (evt, ui) {
		// 初始化
		var rowDatas = $grid.awsGrid("option").dataModel.data;
		for (var i = 0; i < rowDatas.length; i++) {
			var rowData = rowDatas[i];
			ui.rowData = rowData;
			ui.rowIndx = i;
			var str = callRule(ui);
			if (str != null) {
				if (!$grid.isGetValue) { // 只取一次值，防止重复渲染值
					rowData[setName + "_SHOW_RULE_SUFFIX"] = str;
					delete rowData[setName + "_SHOW_CONFIG"]
					delete rowData["COLUMNTYPE_" + setName]
					$grid.awsGrid("setEditData", {track: false, rowData: rowData});
					$grid.awsGrid("refreshCell", {rowIndxPage: i, dataIndx: setName});
				}
			}
			// 屏蔽
			// var colIndx = $grid.awsGrid("getColIndxFromDataIndx", setName);
			// var $td = $grid.awsGrid("getCell", {
			// rowIndxPage : ui.rowIndx,
			// colIndx : colIndx
			// });
			// $td.find("span").text(rowData[setName]);
		}
	});
}

function customShowUpRule(callRule, setName) {
	var cols = setName;
	var configfiledName = seacrhColconfigByName(setName);
	if (configfiledName == null) {
		$.simpleAlert("自定义修改规则无法使用：字段[" + setName + "]在此数据源中不存在，请检查配置", "error");
		return;
	}
	if (!configfiledName.hidden && configfiledName.editable) {
		$grid.on("DWEditRule." + setName, function (target, data) {
			var dataIndx = data.fieldName;
			if (cols.indexOf(dataIndx) > -1) {
				return callRule(data);
			}
		});
	}
}

function calculateSummary(datas, array) {
	if (array != null && array.length > 0) {
		var sums = {};
		var j = datas.length;
		for (var i = 0; i < j; i++) {
			var row = datas[i];
			var k = array.length;
			for (var m = 0; m < k; m++) {
				var field = array[m];
				if (i == 0) {
					sums[field] = 0;
				}
				var num = getSumVal(row, field);
				if (num != "no") {
					sums[field] += num;
				}
			}
		}
		return sums;
	}
}

var openInnerHeight = -1;

function openInner(id, title, url, iheight) {
	try {
		//检测DW场景是否在表单中
		if (parent.FormToolBarAction && parent.AWSTaskExec) {
			return openBlankWin(id, title, url);
		}
	} catch (e) {
	}
	if (window.navtab == null) {
		$("#openNewTab").hide();
	}
	var _iframeId = "InnerIframe";
	var innerPaneId = "InnerPane";
	var $inner = $("#" + innerPaneId);
	$inner.width($inner.parent().width() - 3).show();
	$("#" + _iframeId).attr("src", encodeURI(url));
	$("#dwlayout-separater").show();
	// 如果没有高度则默认为一半高度
	var openInnerHeightnow = openInnerHeight;
	var bodyHeight = $("#simple-head").height() + $("#simple-right").height();
	if (openInnerHeight < 0 || openInnerHeight <= IFRAME_BUTTON_MIN_HEIGHT) {
		iheight = iheight ? iheight : "50%";
		var defalutHeight = typeof iheight == "number" ? iheight : getP($(window).height(), iheight ? iheight : "50%");
		defalutHeight = defalutHeight > IFRAME_BUTTON_MIN_HEIGHT ? defalutHeight : (IFRAME_BUTTON_MIN_HEIGHT + 12);
		$("#" + innerPaneId).height(defalutHeight);
		openInnerHeightnow = defalutHeight;
	}
	// 内嵌内部高度
	$("#innerIframeDiv").height($("#InnerPane").height() - $("#dwlayout-separater").height() - 12);
	openInnerHeight = openInnerHeightnow;
	if (window.$grid) {
		// 调整grid高度.1.5微调
		$grid.awsGrid('option', 'height', bodyHeight - $grid.offset().top - openInnerHeightnow - 1.5);
		// 刷新gridview
		$grid.awsGrid("refresh");
	} else {
		DWPC.resize({height: bodyHeight - $("#dw_centerGrid").offset().top - openInnerHeightnow + 11})
	}
}

function openDialog(id, title, url, w, h, buttons) {
	var win = window;
	try {
		//检测DW场景是否在表单中
		if (parent.FormToolBarAction && parent.AWSTaskExec) {
			win = parent;
		}
	} catch (e) {
	}
	w = w != null ? w : WIDTH;
	h = h != null ? h : HEIGHT;
	var _iframeId = "DialogIframe_" + id;
	w = getP($(win).width(), w);
	h = getP($(win).height(), h);
	var dlg = win.FrmDialog.open({
		width: w,
		height: h,
		title: title,
		buttons: buttons,
		id: _iframeId,
		url: url
	});
	win.$("#" + dlg.frm).width("99%");
}

function openSide(id, url, title, sideWidth, isMode, sideTopBGColor) {
	// if (sideTopBGColor == "" || sideTopBGColor == undefined) {
	// }
	try {
		//检测DW场景是否在表单中
		if (parent.FormToolBarAction && parent.AWSTaskExec) {
			parent.$.AWSOpen(encodeURI(url))
			return;
		}
	} catch (e) {
	}
	sideTopBGColor = "#FFFFFF";//固定值，白色背景
	function setTitle() {
		var side = $("#side_dw_m_page");
		var sideOp = $(".aws-form-side-operate");
		var sideTitle = $(".aws-form-side-title");
		var sideOpLeft = sideOp.css("left");
		if (sideOpLeft.indexOf("-") == -1) {
			sideTitle.css("margin-left", "30px");
		} else {
			sideTitle.css("margin-left", "10px");
		}
		side.find(".aws-form-side-title").text(title);
	}

	isMode = isMode == "1" ? true : false;
	if ($("#side_dw_m_page").is(":hidden")) {
		var duration = "slow";
		$("#side_dw_m_page").find(".aws-form-side-top").css("background-color", sideTopBGColor);
		// 背景色
		var op = $("#side_dw_m_page").find(".aws-form-side-operate");
		// op.css("background-color", sideTopBGColor);
		// 标题
		var opW = op.width();
		var w = $(window).width();
		var sideWidth = getP(w, sideWidth);
		if (sideWidth >= (w - opW) || sideWidth == "100%") {
			sideWidth = w;
			op.css("left", "0");
		}
		$("#side_dw_m_page").find(".aws-form-side-content-container").css({
			width: sideWidth - 30 + 'px'
		});
		op.off("click").on("click", function () {
			var sideFrameWindow = document.getElementById('side_dw_m_page_frame').contentWindow;
			var confirmFn = function () {
				if (isMode) {
					$.mask("close");
				}
				$("#side_dw_m_page").animate({
					width: "0px"
				}, duration, function () {
					$("#side_dw_m_page").hide();
					sideFrameWindow.location = "../commons/wait.htm";
				});
			};
			confirmFn();
		});
		if (isMode) {
			$.mask();
		}
		$("#side_dw_m_page").show();
		$("#side_dw_m_page").animate({
			width: sideWidth
		}, duration, function () {
			$("#side_dw_m_page_frame").css("width", sideWidth - 30 + 'px');
			$("#side_dw_m_page_frame").attr("src", encodeURI(url));
		});
	} else {
		$("#side_dw_m_page_frame").attr("src", encodeURI(url));
	}
	setTitle();
}

function getP(allw, pw) {
	return typeof pw == "string" ? pw.indexOf("%") > -1 ? allw * parseFloat(parseInt(pw.replace(/%$/, "")) / 100, 10) : parseInt(pw, 10) : pw;
}

// 打开tab
function openTab(id, title, url, iheight) {
	if (window.navtab == null) {
		return openInner(id, title, url, iheight);
	}
	try {
		//检测DW场景是否在表单中
		if (parent.FormToolBarAction && parent.AWSTaskExec) {
			return openBlankWin(id, title, url);
		}
	} catch (e) {
	}
	var _iframeId = "AWS_DataWindow_TabIframe_" + id;
	var tabId = "AWS_DataWindow_Tab_" + id;
	if (title != "") {
		var str = String(title);
		title = str.replace(/\</g, "&lt").replace(/\>/g, "&gt");
	}
	if (navtab.existsTab(tabId)) {
		navtab.focusTab(tabId);
	} else {
		var setting = {
			item: {
				index: tabId,
				title: title != "" ? title : "..."
			},
			close: true
		};
		var tabhtml = $("<iframe index='" + tabId + "' id='" + _iframeId + "' frameborder='0'  class='awsui-layout-iframe' width='100%' height='100%'></iframe>").appendTo(navtab.tabContentPanel);
		openUrlByFrame({
			iframeZoneId: _iframeId,
			url: url
		});
		tabhtml.attr("toUrl", url);
		navtab.addTab(setting);
	}
}

function openUrlByFrame(option, param, isFrame) {
	var iframeZoneId = option;
	if (typeof option == "object") {
		iframeZoneId = option.iframeZoneId;
		param = option.param;
		isFrame = option.isFrame;
		option.target = option.target ? option.target : "_self";
		if (option.url != null && param == null) {
			var urlParams = {};
			var ps = option.url.split("?")[1].split("&");
			for (var i = 0, size_i = ps.length; i < size_i; i++) {
				var paramStr = ps[i];
				var map = paramStr.split("=");
				if (map.length == 2) {
					urlParams[map[0]] = map[1];
				}
			}
			param = option.param = urlParams;
		}
	} else {
		option = {
			target: "_self",
			action: param.action,
			param: param,
			needTarget: param.needTarget
		}
	}
	if (isFrame == null) {
		isFrame = true;
	}
	var frame;
	var $obj;
	if (isFrame) {
		var pf = $("#" + iframeZoneId);
		if (pf.length == 0) {
			$.simpleAlert("打不开此链接，原因：不存在此iframe，请联系管理员", "info", 2000);
			return false;
		}
		frame = pf[0].contentWindow;
	} else {
		frame = iframeZoneId;
	}
	var acurl = option.action ? option.action : "./w";
	var html = "<form action='" + acurl + "' method='post' target='" + option.target + "' id= 'dwopenform'>"
	$.each(param, function (key) {
		if (key == "action" || key == "needTarget") {
			return true;
		}
		html += "<input  name='" + key + "' type='hidden'/>";
	});
	html += "</form>";
	var setValuesAndSubmit = function (form) {
		var i = 0;
		var inputs = form.getElementsByTagName("input");
		$.each(param, function (key, val) {
			var val = param[key];
			if (key == "action" || key == "needTarget") {
				return true;
			}
			if (typeof val == "object") {
				val = JSON.stringify(param[key]);
			}
			inputs[i].value = val;
			i++;
		});
		form.submit()
	}
	if (option.needTarget) {
		$("#dwopenform").remove();
		$("body").append(html);
		setValuesAndSubmit($("#dwopenform").attr("target", iframeZoneId).get(0));
	} else {
		if (isFrame) {
			frame.document.write(html);
		} else {
			var nodep = document.createElement('div');
			nodep.innerHTML = html;
			frame.document.body.appendChild(nodep);
		}
		if (isIE()) {
			setValuesAndSubmit(frame.document.getElementById("dwopenform"));
		} else {
			setTimeout(function () {
				setValuesAndSubmit(frame.document.getElementById("dwopenform"));
			}, 1);
		}
	}
}

function openBlankWin(id, title, url) {
	var newWin = "BlankWin_" + id.replace(/-/g, "");
	var sw = window.screen.availWidth - 10;
	var sh = window.screen.availHeight - 60;
	var w = sw;
	var h = sh;
	var l = (sw - w) / 2;
	var t = (sh - h) / 2;
	if (window.dd && window.dd.biz) {
		window.open(url, newWin);
		return;
	}
	var win;
	if ($.browser.isIE8) {
		win = window.open('../commons/wait.htm', newWin, 'scrollbars=yes, resizable=yes,left=' + l + ',top=' + t + ',width=' + w + ',height=' + h);
	} else {
		win = window.open('../commons/wait.htm', newWin);
	}
	win.location = encodeURI(url);
	win.focus();
}

// 以后再加任何参数都放在param里
function openPage(target, id, title, url, w, h, sw, m, buttons, e) {
	var iheight = null;
	var targetType = null;
	if (typeof target == "object") {
		targetType = target.target, id = target.id != null ? target.id : id, title = target.title != null ? target.title : title, url = target.url != null ? target.url : url, w = target.w != null ? target.w : w, h = target.h != null ? target.h : h, sw = target.sw != null ? target.sw : sw, m = target.m != null ? target.m : m, buttons = target.buttons != null ? target.buttons : buttons, e = target.e != null ? target.e : e;
		iheight = target.ih;
	} else {
		targetType = target;
	}
    title = unHtmlDwStr(title);
	// 新方案target判断
	currentTarget = targetType;
	if (targetType == OPEN_TARGET_INNER) {
		$("#openNewTab").off("click").on("click", function () {
			openTab(id, title, url, iheight);
		});
		openInner(id, title, url, iheight);
	} else if (targetType == OPEN_TARGET_DIALOG) {
		openDialog(id, title, url, w, h, buttons);
	} else if (targetType == OPEN_TARGET_TAB) {
		openTab(id, title, url);
	} else if (targetType == OPEN_TARGET_SIDE) {
		openSide(id, url, title, sw, m);
	} else if (targetType == OPEN_TARGET_BLANKWIN) {
		openBlankWin(id, title, url);
	} else {
		openBlankWin(id, title, url);
	}
	e = window.event ? window.event : e;
	if (e != null && e.stopPropagation != null) {
		e.stopPropagation();
	}
}

/*
 * 系统预置的行为，打开一个表单
 */
function openForm(rowData, target, processDefId, activityDefId, bindid, boName, title, w, h, sw, m, e) {
	if (typeof target == "object") {
		processDefId = target.processDefId != null ? target.processDefId : processDefId;
		activityDefId = target.activityDefId != null ? target.activityDefId : activityDefId;
		bindid = target.bindid != null ? target.bindid : bindid;
		boName = target.boName != null ? target.boName : boName;
		title = target.title != null ? target.title : title;
		w = target.w != null ? target.w : w;
		h = target.h != null ? target.h : h;
		sw = target.sw != null ? target.sw : sw;
		m = target.m != null ? target.m : m;
		e = target.e != null ? target.e : e;
	}
	var url = "./w?sid=" + sessionId;
	url += "&cmd=CLIENT_DW_FORM_OPENPAGE";
	url += "&bindid=" + bindid;
	url += "&dwId=" + dwId;
	url += "&dwViewId=" + dwViewId;
	url += "&processDefId=" + processDefId;
	taskInstId = rowData._TASKID;
	if (taskInstId == null && rowData.AWS_DW_FIXED_COLUMN_TASKID != null) {
		taskInstId = rowData.AWS_DW_FIXED_COLUMN_TASKID;
	}
	url += "&taskInstId=" + (taskInstId == null ? "" : taskInstId);
	targetWin = 'newMessage' + bindid;
	var param = buildTargetParam(target, targetWin, title, url, w, h, sw, m, null, e);
	openPage(param);
}

function buildTargetParam(target, id, title, url, w, h, sw, m, buttons, e) {
	// 为兼容旧参数
	if (typeof target == "object") {
		target.id = id;
		target.url = url;
		return target;
	}
	return {
		target: target,
		id: id,
		title: title,
		w: w,
		url: url,
		h: h,
		sw: sw,
		m: m,
		buttons: buttons,
		e: e
	}
}

function openReadonlyForm(rowData, target, processDefId, activityDefId, bindid, boName, title, w, h, sw, m, e) {
	if (typeof target == "object") {
		processDefId = target.processDefId != null ? target.processDefId : processDefId, activityDefId = target.activityDefId != null ? target.activityDefId : activityDefId, bindid = target.bindid != null ? target.bindid : bindid, boName = target.boName != null ? target.boName : boName, title = target.title != null ? target.title : title, w = target.w != null ? target.w : w, h = target.h != null ? target.h : h, sw = target.sw != null ? target.sw : sw, m = target.m != null ? target.m : m, e = target.e != null ? target.e : e;
	}
	var url = "./w?sid=" + sessionId;
	url += "&cmd=CLIENT_DW_FORM_READONLYPAGE";
	url += "&bindid=" + bindid;
	url += "&dwId=" + dwId;
	url += "&dwViewId=" + dwViewId;
	url += "&processDefId=" + processDefId;
	taskInstId = rowData._TASKID;
	if (taskInstId == null && rowData.AWS_DW_FIXED_COLUMN_TASKID != null) {
		taskInstId = rowData.AWS_DW_FIXED_COLUMN_TASKID;
	}
	url += "&taskInstId=" + (taskInstId == null ? "" : taskInstId);
	targetWin = 'newMessage' + bindid;
	var param = buildTargetParam(target, targetWin, title, url, w, h, sw, m, null, e);
	openPage(param);
}

// 修改表单
function openModifyForm(rowData, target, processDefId, activityDefId, bindid, boName, title, w, h, sw, m, e) {
	if (typeof target == "object") {
		processDefId = target.processDefId != null ? target.processDefId : processDefId, activityDefId = target.activityDefId != null ? target.activityDefId : activityDefId, bindid = target.bindid != null ? target.bindid : bindid, boName = target.boName != null ? target.boName : boName, title = target.title != null ? target.title : title, w = target.w != null ? target.w : w, h = target.h != null ? target.h : h, sw = target.sw != null ? target.sw : sw, m = target.m != null ? target.m : m, e = target.e != null ? target.e : e;
	}
	var styleState = rowData.AWS_DW_FIXED_COLUMN_STYLE;
	var taskstate = rowData._TASKSTATE;
	if (taskstate != null && taskstate == "4") {
		openForm(rowData, target, processDefId, activityDefId, bindid, boName, title, w, h, sw, m, e);
		return;
	}
	var url = "./w?sid=" + sessionId;
	url += "&cmd=CLIENT_DW_FORM_MODIFYPAGE";
	url += "&bindid=" + bindid;
	url += "&dwId=" + dwId;
	url += "&dwViewId=" + dwViewId;
	url += "&processDefId=" + processDefId;
	taskInstId = rowData._TASKID;
	if (taskInstId == null && rowData.AWS_DW_FIXED_COLUMN_TASKID != null) {
		taskInstId = rowData.AWS_DW_FIXED_COLUMN_TASKID;
	}
	url += "&taskInstId=" + (taskInstId == null ? "" : taskInstId);
	targetWin = 'newMessage' + bindid;
	var param = buildTargetParam(target, targetWin, title, url, w, h, sw, m, null, e);
	openPage(param);
}

// 在指定位置打开表单
function openById(openstate, target, id) {
	if (target != undefined && target != null && target != "") {
		var myiframe = document.getElementById(target);
		var sid = document.getElementById("sid").value;
		myiframe.src = encodeURI("./w?sid=" + sid + "&cmd=WorkFlow_Execute_Worklist_BindReport_Open&id=" + id + "&openstate=0&task_id=0");
	}
	$("#singleDlg").dialog("close");
}

function openColumnForXcode(openstate, target, id, bindid, taskid, botablename, columnname, stepId, fileValue, type, rowIndx, columntitle) {
	fileValue = BASE64.decoder(fileValue);
	openColumn(openstate, target, id, bindid, taskid, botablename, columnname, stepId, fileValue, type, rowIndx, columntitle);
}

// grid 打开窗口
function openColumn(openstate, target, id, bindid, taskid, botablename, columnname, stepId, fileValue, type, rowIndx, columntitle) {
	if (!isBoForm) {
		$.simpleAlert("此数据视图绑定的数据源和表单不一致，请联系管理员", "info", "no");
		return;
	}
	fileValue = encodeURIComponent(fileValue);//如果值中包含&这样的符号，传输到后台的地址会被截取
	var publicParam = "./w?sid=" + sessionId + "&cmd=CLIENT_DW_GRID_COLUMN_OPEN&columnName=" + columnname;
	publicParam += "&bindId=" + bindid + "&nowPGId=" + processGroupId + "&appId=" + $("#appId").val() + "&fileValue=" + fileValue + "&boName=" + boName;
	var publicParam2 = "&id=" + id + "&taskId=" + taskid + "&state=" + openstate + "&processDefId=" + processDefid;
	publicParam2 += "&stepId=" + stepId + "&oneOrMore=1&type=" + type + "&rowIndx=" + rowIndx;
	var url = "";
	var wind = autoWinSize();
	if (type.indexOf("AdvancedTypeset") == 0 || type.indexOf("multiline") == 0) {
		var buttons;
		var rd = type.replace("AdvancedTypeset", "").replace("multiline", "");
		var w = wind.width;
		var h = wind.height;
		if (rd != "rd") {
			h += 40;
			buttons = [{
				text: 保存,
				cls: "blue",
				handler: function () {
					if (type.indexOf("AdvancedTypeset") == 0) {
						FrmDialog.win().saveHTMLCallBack(columnname);
					} else {
						FrmDialog.win().saveTEXTAREACallBack(columnname);
					}
				}
			}, {
				text: 关闭,
				handler: function () {
					FrmDialog.close();
				}
			}]
		}
		url = publicParam + publicParam2 + "&dwViewId=" + dwViewId;
		openPage({
			target: OPEN_TARGET_DIALOG,
			id: id,
			title: 详细信息,
			url: url,
			w: w,
			h: h,
			buttons: buttons
		});
	} else if (type.indexOf("download") == 0) {
		var f = fileValue.indexOf("@@@@");
		// 如果 fileValue 为一个文件file|1.jgp 直接下载
		var w = wind.width;
		var h = wind.height;
		if (f < 0) {
			url = publicParam + publicParam2;
			openPage({
				target: OPEN_TARGET_DIALOG,
				id: id,
				title: 附件下载,
				url: url,
				w: w,
				h: h
			});
		} else {
			url = publicParam + publicParam2;
			openPage({
				target: OPEN_TARGET_DIALOG,
				id: id,
				title: 附件下载,
				url: url,
				w: 400,
				h: 400
			});
		}
	} else if (type.indexOf("XCode") == 0) {
		url = publicParam + publicParam2;
		var dlgTitle = columnname;
		if (columntitle != undefined && columntitle != null && columntitle != "") {
			dlgTitle = columntitle;
		}
		openPage({
			target: OPEN_TARGET_DIALOG,
			id: id,
			title: dlgTitle,
			url: url,
			w: 400,
			h: 400
		});
	} else if (type.indexOf("LogoP") == 0) {
		url = publicParam + "&type=" + type;
		var rd = type.replace("LogoP", "");
		var w = 750;
		var h = 430;
		if (rd == "rd") {
			w = 240;
			h = 240;
		}
		var title = $grid.awsGrid("option").dataModel.data[rowIndx][columnname].pic_title;
		openPage({
			target: OPEN_TARGET_DIALOG,
			id: id,
			title: title,
			url: url,
			w: w,
			h: h
		});
	}
}

String.prototype.trim = function () {
	return this.replace(/(^\s*)|(\s*$)/g, "");
}

function getCostTimeStr(cost, isSimple) {
	cost = cost / 1000;
	//判断是否秒数是否大于或等于一年
	var yeatser = parseInt(31536000);
	if (cost >= yeatser) {
		var years = parseInt(cost / (3600 * 24 * 365));
	}
	var months = parseInt(cost % (3600 * 24 * 365) / (3600 * 24 * 30));
	var days = parseInt(cost % (3600 * 24 * 30) / (3600 * 24));
	var hours = parseInt(cost % (3600 * 24) / 3600);
	var min = parseInt(cost % (3600) / 60);
	var sec = parseInt(cost % (60));
	var str = years > 0 ? years + year : "";
	str += str == "" && months > 0 ? months + month : "";
	str += str == "" && days > 0 ? days + day : "";
	str += str == "" && hours > 0 ? hours + hour : "";
	str += str == "" && min > 0 ? min + minute : "";
	str += str == "" && sec > 0 ? sec + second : "";
	return str;
}

function addData(processDefId, taskTarget) {
	var menus = $("#more-contextmenu li");
	if (menus.length == 0) {
		$.simpleAlert("当前流程可能没有授予启动权限，请检查", "error", 2000, {
			model: true
		});
		return;
	} else if (menus.length == 1) {
		processDefId = menus.attr("id");
		taskTarget = taskTarget == null ? $("#" + processDefId).attr("target") : taskTarget;
	} else if (menus.length > 1 && processDefId == null) {
		$("#more-contextmenu").menu({
			target: $("#dw_nBtn")
		})
		return false;
	}
	$("#more-contextmenu").hide();
	//校验是否存在导入任务
	var isImport = false;
	if (dataBaseType == "sqlserver") {
		awsui.ajax.request({
			url: './jd',
			dataType: "json",
			data: {
				sid: sessionId,
				cmd: "CLIENT_DW_DATA_IMPORT_RUNNING_CHECK",
				dwId: dwId,
				dwViewId: dwViewId
			},
			alert: false,
			async: false,
			success: function (res) {
				isImport = res.data.isImport;
			}
		});
	}
	if (isImport) {
		$.simpleAlert(存在正在导入的任务请稍后新建, "info", 3000);
		return;
	}
	processDefId = processDefId.replace("n_edit_", "");
	var opentype, title, w, h, sw, isMask;
	if (taskTarget != null && taskTarget == "_blank") {
		dTarget.target = taskTarget;
	}
	if (dTarget.target == OPEN_TARGET_SIDE) {
		sw = dTarget.sw;
		isMask = dTarget.m;
	}
	if (dTarget.target == OPEN_TARGET_DIALOG) {
		w = dTarget.w;
		h = dTarget.h;
	}
	title = title == null ? "..." : title;
	var addCmd = 'CLIENT_BPM_WORKLIST_PROCESSINST_CREATE_AJAX';
	if (engineType == 0) {
		addCmd = 'CLIENT_BPM_WORKLIST_PROCESSINST_CREATE_AJAX_PREPAGE';
	}
	if (isSingleRecord) {
		addDataBySingleRecord();
		return;
	}
	targetWin = 'newMessage' + new Date().getTime();
	var url = "./w?sid=" + sessionId + "&cmd=" + addCmd;
	url += "&processDefId=" + processDefId;
	url += "&processGroupId=" + processGroupId;
    url += "&isDwCreate=" + true;
	if (!$.browser.isDingtalk) {
		url += "&title=" + encodeURI(processGroupName);
	}
	awsui.ajax.request({
		type: "POST",
		url: url,
		async: false,
		success: function (url) {
			openPage({
				target: dTarget.target == "" ? (window.navtab ? OPEN_TARGET_TAB : OPEN_TARGET_BLANKWIN) : dTarget.target,
				id: targetWin,
				title: encodeURI(title),
				url: url,
				w: w,
				h: h,
				sw: sw,
				m: isMask
			});
		}
	});
}

// 添加后设置标题
function setDataWindowCurrentTabTitle(title) {
	// 暂时屏蔽
	// var tab = navtab.getCurrentTab();
	// if (title != "[空标题]")
	// tab.find("span").first().text(title);
}

// 单记录的新增
function addDataBySingleRecord() {
	var params = {};
	params['sid'] = sessionId;
	params['cmd'] = 'CLIENT_DW_GETADDSINGLERECORD_URL';
	params['processDefId'] = processDefid;
	var p = {
		url: './w',
		timeout: 600000,
		dataType: "text",
		data: params,
		success: function (res) {
			if (res != "") {
				AWSFormMainAPI.isSingleRecordCreate = true;
				pageFrame.location = encodeURI(res);
			} else {
				$.simpleAlert("地址获取失败", "error", 2000, {
					model: true
				});
			}
		},
		error: function (data, ioArgs) {
			$.simpleAlert(数据加载失败请查看log日志, "error", 2000, {
				model: true
			});
		}
	};
	awsui.ajax.request(p);
}

// 单记录的保存
function saveFormDataBySingleRecord() {
	if (this.pageFrame.FormToolBarAction.BTN_SAVE != undefined) {
		this.pageFrame.FormToolBarAction.BTN_SAVE();
	} else {
		$.simpleAlert('功能不可用', 'error');
	}
}

var printTool = {
	init: function () {
		if (window.dd && window.dd.biz) {
			$("#DWprintDiv").before("<button type=\"button\" class='awsui-btn' style='float:right; margin: 7px 0 0 9px;'  onclick='printTool.goBack()'>返回</button>");
		}
	},
	goBack: function () {
		window.history.back(-1);
	},
	DWPopPrint: function (obj) {
		$("#DW_content_print").popbox({
			target: obj,
			width: 412
		});
		$("#DW_content_print").css({
			height: "auto"
		});
		var eh = $("#printecontentdiv").height();
		if (eh > 480) {
			$("#printecontentdiv").height(480);
		}
	},
	doDWPrint: function () {
		var columns = [];
		$("#dwPrintHideNames input[type='checkbox'][name='dwExportHideName']:checked").each(function () {
			columns.push($(this).val());
		});
		printReport($grid.awsGrid("option").pageModel.curPage, {
			columns: columns,
			fontSize: $("#printFontSize").val()
		});
	},
	columnSelectAll: function () {
		$("#dwPrintHideNames input[type='checkbox'][name='dwExportHideName']").each(function () {
			$(this).prop("checked", true);
			$(this).check("update");
		});
	},
	columnDeselect: function () {
		$("#dwPrintHideNames input[type='checkbox'][name='dwExportHideName']").each(function () {
			$(this).prop("checked", !$(this).prop("checked"));
			$(this).check("update");
		});
	}
}

function printFormDataBySingleRecord() {
	if (dwType == 2) {
		printReport(window.dwPageInfo ? dwPageInfo.pageNow : 1);
	} else if (isSingleRecord) {
		var v = window.frames["pageFrame"].validateForm();
		if (v == true) {
			var formDefId = window.frames["pageFrame"].frmMain.formDefId.value;
			FrmPrint.formDefId.value = formDefId;
			FrmPrint.processInstId.value = window.frames["pageFrame"].frmMain.processInstId.value;
			FrmPrint.sid.value = sessionId;
			var newWin = formDefId.replace("-", "");
			var windowWidth = window.screen.availWidth;
			var windowHeight = window.screen.availHeight;
			var win = window.open('../commons/wait.htm', newWin, 'location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=no,left=0,top=0,width=' + windowWidth + ' height=' + windowHeight);
			// win.moveTo(0, 0);
			win.resizeTo(windowWidth, windowHeight);
			FrmPrint.target = newWin;
			FrmPrint.submit();
		} else {
			$.simpleAlert(dwprintinfo, "info", 2000);
		}
	}
	return false;
}

function printReport(pageNow, p) {
	var html = "<textarea name=\"dwViewId\" >" + dwViewId + "</textarea>";
	html += "<textarea name=\"appId\" >" + $("#appId").val() + "</textarea>";
	html += "<textarea name=\"processGroupId\" >" + processGroupId + "</textarea>";
	html += "<textarea name=\"sid\" >" + sessionId + "</textarea>";
	html += "<textarea name=\"cmd\" >CLIENT_DW_PRINT</textarea>";
	html += "<textarea name=\"condition\" >" + getReportCondition() + "</textarea>";
	html += "<textarea name=\"processGroupId\" >" + processGroupId + "</textarea>";
	html += "<textarea name=\"pageNow\" >" + (pageNow == null ? (window.dwPageInfo ? dwPageInfo.pageNow : 1) : pageNow) + "</textarea>";
	if (p) {
		html += "<textarea name=\"printConfig\" >" + JSON.stringify(p) + "</textarea>";
	}
	if (window.dd && window.dd.biz) {
		$("#FrmPrint").attr("target", "_self");
	} else {
		$("#FrmPrint").attr("target", "_blank");
	}
	document.getElementById("FrmPrint").innerHTML = html;
	document.getElementById("FrmPrint").submit();
}

function DWPrint() {
	$("#DWprintDiv").hide();
	resizeDwGrid();
	window.print();
	$("#DWprintDiv").show();
	resizeDwGrid();
}

function removeData(option) {
	var mycmd = 'CLIENT_DW_BODATA_REMOVE';
	if (option != null && option.cmd != null) {
		mycmd = option.cmd;
	}
	var selectList = "";
	if (isSingleRecord) {
		var processInstId = document.getElementById("processInstId").value;
		selectList = " " + processInstId + "|true|1|0|" + "ID";
	} else {
		selectList = getGridSelectedDel();
	}
	var newselectList = [];
	var newselectListId = [];
	var al = "";
	var t = selectList.split(" ");
	if (t.length > 0) {
		for (var i = 1; i < t.length; i++) {
			if (t[i].indexOf("|")) {
				var m = t[i].split('|');
				if (m[1] == "false") { // 不允许删除记录
					var msg = "";
					if (m[3] == "1") {
						msg = 您选择的第 + " " + m[2] + " " + 行流程不允许删除;
					} else if (m[3] == "2") {
						msg = 您选择的第 + " " + m[2] + " " + 行流程已开始不允许删除;
					} else if (m[3] == "3") {
						msg = 您选择的第 + " " + m[2] + " " + 行为流程通知不允许删除;
					} else {
						msg = 您选择的第 + " " + m[2] + " " + 行数据不允许删除;
					}
					al += msg;
					if (i != t.length - 1) {
						al += "<br/>";
					}
				} else {
					newselectList.push(m[0]);
					newselectListId.push(m[4]);
				}
			}
		}
		if (al != "") {
			$.simpleAlert(al, "info", 1700 + t.length * 300);
			return;
		}
	}
	if (selectList == "") {
		$.simpleAlert(请选择一条以上的数据, 'info');
		return false;
	} else if (newselectList == '') {
		return false;
	} else {
		var msginfo = 确定要删除选定的记录吗;
		if (option != null && option.msginfo != null) {
			msginfo = option.msginfo;
		}
		disableAll();
		var enable = true;
		$.confirm({
			title: 提示,
			content: msginfo,
			model: true,
			onConfirm: function () {
				// 判断是否当前页为空
				var isPre = false, pageModel;
				if ($grid) {
					var options = $grid.awsGrid("option");
					pageModel = options.pageModel;
					if (options.dataModel.data.length == newselectList.length && pageModel.curPage > 1) {
						isPre = true;
					}
				}
				enable = false;
				var params = {};
				params['sid'] = sessionId;
				params['cmd'] = mycmd;
				params['bindid'] = newselectList + "";
				params['id'] = newselectListId + "";
				params['boName'] = boName;
				params['processGroupId'] = processGroupId;
				params['dwViewId'] = dwViewId;
				params['appId'] = $("#appId").val();
				if (window.DWcustomDeleteParams) {
					DWcustomDeleteParams(params);
				}
				var ajax = {
					url: './jd',
					timeout: 600000,
					dataType: "json",
					type: "POST",
					data: params,
					alert: false,
					success: function (res) {
						if (res.result == "ok") {
							$.simpleAlert(删除成功, 'ok', 2000);
							if (!isSingleRecord) {
								if ($grid) {
									if (isPre) {
										pageModel.curPage -= 1;
										$grid.awsGrid("option", {
											pageModel: pageModel
										});
										$grid.awsGrid("refreshDataAndView");
									} else {
										$grid.awsGrid("refreshDataAndView");
									}
								} else {
									if (window.DWdataList) {
										DWPC.dataModel.deleteRows({
											ids: newselectListId
										});
										DWPC.isShowSelectButton();
									}
								}
							} else {
								gotoRecordPage(1);
							}
							// 删除tab
							removeOpenTab(newselectList);
							if (option != null && option.callback != null) {
								option.callback(res);
							}
						} else {
							$.simpleAlert(删除失败 + '：<br>' + res.msg, 'error', 3000);
						}
						enableAll();
					},
					error: function (data, ioArgs) {
						$.simpleAlert('数据加载失败！请查看log日志', 'error');
						enableAll();
					}
				}
				awsui.ajax.request(ajax);
			},
			onClose: function () {
				if (enable) {
					enableAll();
				}
				return true;
			},
			onCancel: function () {
				if (enable) {
					enableAll();
				}
				return true;
			}
		});
	}
}

// 删除打开的tab
function removeOpenTab(list) {
	var finalTitle = "AWS_DataWindow_Tab_newMessage";
	for (var i = 0; i < list.length; i++) {
		try {
			navtab.closeTab(finalTitle + list[i]);
		} catch (e) {
			break;
		}
	}
}

/**
 * 刷新按钮调用
 */
function refreshData() {
	refreshGridData();
}

function noSupport1() {
	$.simpleAlert(当前视图处于SQL数据源请自定义开发该行为, "info", 2000);
}

function noSupport2() {
	$.simpleAlert(当前视图处于SQL数据源请自定义开发该行为, "info", 2000);
}

function initXML(boItemName, config) { // 数据字典(网格)
	if (boItemName == null) {
		return;
	}
	config = unescape(config);
	/** *允许清空* */
	var isMobile = $("#isMobile").val();
	var css = "";
	if (isMobile == "true" || isMobile == true) {
		css = "margin-top: 3px;";
	}
	var removeHtml = "<span style='" + css + " z-index: 1;cursor: pointer;display:none;padding:3px;' id='" + boItemName + "_removeAll'><img  src='../apps/_bpm.portal/img/cancel.png' id='" + boItemName + "_clearBtn'  border='0' ></span>";
	if ($("#" + boItemName).length == 0) {
		alert(boItemName)
	}
	var top = $("#" + boItemName).offset().top - ($("#popbox").length > 0 ? $("#popbox").offset().top : 0);
	var left = $("#" + boItemName).offset().left;
	var dialogHeight = $(window).height() - 50;
	if (dialogHeight > 520) {
		dialogHeight = 520;
	}
	var isMobile = $("#isMobile").val();
	if (config) {
		var configo = JSON.parse(config);
		var title = configo.dicTitle;
		if (configo.clearData) {
			$(removeHtml).insertAfter($("#" + boItemName));
			left = left + $("#" + boItemName).width() - 50;
			if (isMobile == true || isMobile == "true") {
				$("#" + boItemName + "_removeAll").css({
					left: left + 5
				});
				setTimeout(function () {
					$("#" + boItemName + "_removeAll").css({
						position: "absolute"
					});
				}, 1000);
			} else {
				$("#" + boItemName + "_removeAll").css({
					top: top + 1,
					left: left + 4,
					position: "absolute"
				});
			}
			$("#" + boItemName + "_removeAll").show();
			$("#" + boItemName + "_removeAll").on("click", function () {
				$("#" + boItemName).val('');
			});
		}
		var mode = configo.mode;
		var isMultiple = configo.multiple;
		var containerType = !isMultiple ? "common" : "multichoice";
		// 模式：1对话框模式，
		if (mode != 'dialog') {
			$("#" + boItemName).buttonedit({
				onClick: function () {
					var bindVal = "";
					if (isMobile == true || isMobile == "true") {
						var url = "./w?sid=" + frmMain.sid.value + "&cmd=CLIENT_UI_XMLDICT_OPEN&config=" + config + "&appId=" + frmMain.appId.value + "&condition=&pageIndex=1&bindValue=" + BASE64.encoder(bindVal) + "&boId=" + boId + "&processInstId=" + frmMain.processInstId.value + "&taskInstId=" + frmMain.taskInstId.value + "&containerId=&containerType=" + containerType;
						// gridDictionaryMobile(boItemName, url, isMultiple);
					} else {
						var setting = {
							title: 字典 + " " + title,
							width: !isMultiple ? 800 : 800,
							height: dialogHeight,
							url: "./w",
							onClose: function () {
								// 事件注册
								$(document).off("mousedown.popbox").on("mousedown.popbox", ".awsui-popbox", function (e) {
									e.stopPropagation();
								});
								$(document).off("mousedown.popbox_").on("mousedown.popbox_", function (e) {
									$("#popbox.awsui-popbox").popbox("close");
								});
								$("#id-awsui-win-frm-2013").remove();
								return false;
							},
							data: {
								sid: sessionId,
								cmd: 'CLIENT_UI_XMLDICT_OPEN',
								config: config,
								appId: $("#appId").val(),
								condition: '',
								pageIndex: 1,
								bindValue: BASE64.encoder(bindVal),
								boId: boId,
								processInstId: "",
								taskInstId: "",
								containerId: "",
								containerType: containerType
							}
						};
						if (configo.multiple) {
							setting.buttons = [{
								text: 确定,
								cls: "blue",
								handler: function () {
									$("#id-awsui-win-frm-2013-frm")[0].contentWindow.getFormValue();
									FrmDialog.close();
								}
							}, {
								text: 取消,
								handler: function () {
									FrmDialog.close();
								}
							}];
						} else {
							setting.buttons = [{
								text: 取消,
								handler: function () {
									FrmDialog.close();
								}
							}];
						}
						FrmDialog.open(setting);
						// 事件注册
						$(document).off("mousedown.popbox");
						$(document).off("mousedown.popbox_");
					}
				}
			});
		} else { // 2下拉模式
			var containerType = !isMultiple ? "common" : "multichoice";
			$("#" + boItemName).buttonedit({
				onClick: function () {
					var bindVal = "";
					var url = "./w?sid=" + frmMain.sid.value + "&cmd=CLIENT_UI_XMLDICT_OPEN&config=" + config + "&appId=" + frmMain.appId.value + "&pageIndex=1&bindValue=" + BASE64.encoder(bindVal) + "&boId=" + boId + "&processInstId=" + frmMain.processInstId.value + "&taskInstId=" + frmMain.taskInstId.value + "&containerId=" + "&containerType=" + containerType;
					if (isMobile == true || isMobile == "true") {
						// gridDictionaryMobile(boItemName, url, isMultiple);
						mobileGridDictionary.openMobileGridDictionary(boItemName, url, isMultiple);
					} else {
						$("#popbox_" + boItemName + "_grid_frm").attr("src", url);
						$("#popbox_" + boItemName).popbox({
							target: $("#" + boItemName),
							width: !isMultiple ? 700 : 800,
							height: dialogHeight
						});
					}
				}
			});
		}
	}
}

function initAddress(boItemName, config) { // 地址簿
	if ($("#" + boItemName).attr("type") == 'hidden') {
		return;
	}
	if (config) {
		if (boItemName.indexOf("Show") > -1) {
			boItemName = boItemName.substring(0, boItemName.length - 4)
		}
		if (config.addressType == "user") {
			config.sourceField = config.sourceField == "not" || config.sourceField == null || config.sourceField == "" ? "USERNAME" : config.sourceField;
			config.targetField = boItemName;
		} else {
			config.deptSourceField = config.deptSourceField == "not" || config.deptSourceField == null || config.deptSourceField == "" ? "DEPTNAME" : config.deptSourceField;
			config.deptTargetField = boItemName;
		}
		// if (config.isKV) {
		// 	if (config.addressType == "user") {
		// 		config.sourceField = "USERNAME,UID";
		// 		config.targetField = boItemName + "," + boItemName.substring(0, boItemName.length - 4);
		// 	} else {
		// 		config.deptSourceField = "DEPTNAME,DEPTID";
		// 		config.deptTargetField = boItemName + "," + boItemName.substring(0, boItemName.length - 4);
		// 	}
		// 	config.isClearData = true;
		// 	config.clearField = boItemName + "|" + boItemName.substring(0, boItemName.length - 4);
		// }
		var addressType = config.addressType;
		var isAdvMode = config.isAdvMode;
		if (addressType == "user" && !isAdvMode) { // 普通地址簿
			var addressSettingV = config.addressSetting;
			if (addressSettingV == undefined) {//兼容旧数据 未配置默认多选
				addressSettingV = {
					choiceType: "multiple",
					delimiter: ",",
					leafType: "user"
				};
			} else {
				addressSettingV.leafType = "user";
			}
			var op = {
				maxRowNumber: 1,
				filter: {
					isAdvMode: false,
					addressSetting: addressSettingV
				}
			}
			$("#" + boItemName).address(op);
		} else if ((addressType == "user" && isAdvMode) || addressType == "dept") { // 高级地址簿和部门地址簿
			$("#" + boItemName).address({
				filter: config,
				maxRowNumber: 1
			});
		}
		if (config.addressSetting && config.addressSetting.delimiter) { // 增加分隔符，被级联使用
			$("#" + boItemName).data("separator", config.addressSetting.delimiter);
		} else {
			$("#" + boItemName).data("separator", " ");
		}
	}
	$("#" + boItemName).parent().find(".removeAll").css("right", "27px");
}

var UIInit = {
	treeDictionaryHelper: {
		bindClose: function (treeDom, columnId, config) {
			treeDom.data("config", config);
			var that = this;
			treeDom.find(".awsui-item-del").click(function (e) {
				that.removeVal(columnId, config, $(this).attr("val"), this);
				e.stopPropagation();
				return false;
			});
		},
		clearAllVal: function (columnId, config) {
			this.removeVal(columnId, config, null, null, true);
		},
		removeVal: function (columnId, config, delVal, itemDom, clear) {
			var val = $("#" + columnId).val();
			var newVal = "", newDval = "";
			if (!clear) {
				var displayVal = $("#" + columnId + "VAL").val();
				var valarray = val.split(config.separator);
				var displayValarray = displayVal.split(config.separator);
				for (var i = 0, size_i = valarray.length; i < size_i; i++) { //查找delval
					var x = valarray[i];
					if (x == delVal) {
						valarray.splice(i, 1);
						displayValarray.splice(i, 1);
						break;
					}
				}
				newVal = valarray.length > 0 ? valarray.join(config.separator) : "";
				newDval = displayValarray.length > 0 ? displayValarray.join(config.separator) : "";
			}
			$("#" + columnId).val(newVal);
			$("#" + columnId + "VAL").val(newDval);
			if (newVal == '') {
				$("#" + columnId).parent().find(".placeholder").show();
			}
			if (config.isGrid) {
				var rowData = AWSGrid.getGrid(config.boDefName).awsGrid("getRowData", {rowIndxPage: config.rowIndxPage});
				rowData[config.boItemDefName + "_DISPLAYVALUE"] = newDval;
				AWSGrid.getGrid(config.boDefName).awsGrid("setEditData", {rowData: rowData, rowIndx: config.rowIndxPage});
			}
			//triggerChangeByBoItemName(columnId, val);
			if (clear) {
				$("#" + columnId + "dicttree").find(".awsui-item").remove();
			} else {
				$(itemDom).parent().remove();
			}
		},
		refreshNode: function (boItemName) {
			var treeDom = $("#" + boItemName + "dicttree");
			var config = treeDom.data("config");
			var values = $("#" + boItemName).val();
			if (values == "") {
				return "";
			}
			var dvalues = $("#" + boItemName + "VAL").val();
			var valarr = values.split(config.separator);
			var dvalarr = dvalues.split(config.separator);
			var html = [];
			for (var i = 0, size_i = valarr.length; i < size_i; i++) {
				var val = valarr[i], dval = dvalarr[i];
				html.push("<div class='awsui-item' val='" + val + "'>");
				html.push("<div class='awsui-item-t'>" + dval + "</div>");
				html.push("<div val='" + val + "' class='awsui-item-del awsui-iconfont'>&#59134;</div></div>");
			}
			treeDom.find(".awsui-item").remove();
			treeDom.find(".placeholder").hide(); // 隐藏空值提示
			treeDom.append($(html.join("")));
			this.bindClose(treeDom, boItemName, config);
		},
		setVal: function (obj) {
			var val = obj.val, showVal = obj.showVal ? obj.showVal : val, boItemName = obj.boItemName;
			$("#" + boItemName + "VAL").val(showVal);
			$("#" + boItemName).val(val);
			this.treeDictionaryHelper.refreshNode(boItemName);
		}
	}
}

function initTreeDict(boItemName, config) { // 树形数据字典
	if ($("#" + boItemName + "VAL").attr("type") == 'hidden') {
		return;
	}
	if (config) {
		if ($("#" + boItemName + "VAL").attr("disabled")) {
			return;
		}
		var sp = $("#" + boItemName).parent();
		if ($.browser.isFirefox && sp.is("span") && sp.hasClass("required")) {
			sp.css("display", "block");
		}
		$("#" + boItemName + "VAL").attr("autocomplete", "off");
		var input = $("#" + boItemName);
		var treeDom = $("#" + boItemName + "dicttree");
		var p = input.attr("placeholder") ? input.attr("placeholder") : "";
		var inputPlaceholder = $("<div id='awsui-placeholder-" + input.attr("id") + "' class='placeholder' style='color: #757575;font-size: 13px;display:none;height:24px;line-height:25px;'>" + p + "</div>");
		if (input.val() == '') {
			inputPlaceholder.show();
		}
		if (treeDom.find("awsui-placeholder-" + input.attr("id")).length < 0) {
			treeDom.append(inputPlaceholder);
		}
		UIInit.treeDictionaryHelper.bindClose(treeDom, boItemName, config);
		treeDom.off("click").on("click", function () {
			if ($("#" + boItemName + "VAL").attr("disabled")) {
				return;
			}
			config.isGrid = false;
			var beforVal = $("#" + boItemName).val();
			var appId = $("#appId").val();
			config.beforVal = beforVal;
			var formDataCon = {};
			formDataCon.boItemName = boItemName;
			formDataCon.appId = appId;
			var data = {
				sid: $("#sid").val(),
				cmd: 'CLIENT_UI_TREEDICTIONARY_FILLBACK_GETDATA',
				boItemName: boItemName,
				config: BASE64.encoder(escape(JSON.stringify(config))),
				formData: JSON.stringify(formDataCon)
			};
			var html = "";
			html += '<html>';
			html += '<head>';
			html += '<title>loading...</title>';
			html += '<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">';
			html += '<body>';
			html += '<p>&nbsp;</p>';
			html += '<p align="center"><img src="../commons/img/waiting.gif" style="width:40px;"></p>';
			html += '<p>&nbsp;</p>';
			html += "<form action='./w' method='post' target='_self' id='postData_form'>";
			for (var key in data) {
				if (key == "config") {
					html += "<textarea style='display:none;' id='" + key + "' name='" + key + "'>" + data[key] + "</textarea>";
				} else if (data[key] != null) {
					html += "<input id='" + key + "' name='" + key + "' type='hidden' value='" + data[key] + "'/>";
				}
			}
			html += "</form>";
			html += '</body>';
			html += '</html>';
			setTimeout(function () {
				$("#popbox_tree_" + boItemName + "_frm").get(0).contentWindow.document.write(html);
			}, 50);
			setTimeout(function () {
				$("#popbox_tree_" + boItemName + "_frm").get(0).contentWindow.document.getElementById("postData_form").submit();
				return false;
			}, 100);
			$("#popbox_tree_" + boItemName).css("z-index", 7);
			if (!$("#popbox_tree_" + boItemName).parent().is("body")) {
				$("#popbox_tree_" + boItemName).appendTo($("body"));
			}
			var height = 400;
			if ($(window).height() - $(this).offset().top < 400) {
				if ($(this).offset().top < $(window).height() / 2) {
					height = $(window).height() - $(this).offset().top - $(this).height();
				} else if ($(this).offset().top > $(window).height() / 2) {
					height = $(this).offset().top - 25;
				}
			}
			height = height > 400 ? 400 : height - 15;
			var width = 400 > $("#" + boItemName + "dicttree").width() ? 400 : $("#" + boItemName + "dicttree").width() + 8;
			$("#popbox_tree_" + boItemName).popbox({
				target: $("#" + boItemName + "dicttree"),
				width: width,
				height: height,
				hideArrow: true
			});
			$("#popbox_tree_" + boItemName + "_frm").height($("#popbox_tree_" + boItemName).height() - 45);
			if (config.multiselect === true) {
				if ($('#tree_ok' + boItemName).length == 0) {
					var button = $('<button type="button" id="tree_ok' + boItemName + '" name="tree_ok' + boItemName + '" class="button blue" style="float:right;">' + 确定 + '</button>');
					$("#popbox_tree_" + boItemName).append(button);
					button.off("click").on("click", function () {
						$("#popbox_tree_" + boItemName + "_frm").get(0).contentWindow.getValue();
						$("#popbox_tree_" + boItemName).popbox("close");
						//triggerChangeByBoItemName(boItemName, beforVal);
					});
				}
			}
			if ($('#tree_cancel' + boItemName).length == 0) {
				var button2 = $('<button type="button" id="tree_cancel' + boItemName + '" name="tree_cancel' + boItemName + '" class="button" style="float:right;">' + 清空 + '</button>');
				$("#popbox_tree_" + boItemName).append(button2);
				button2.off("click").on("click", function () {
					UIInit.treeDictionaryHelper.clearAllVal(boItemName, config);
					$("#popbox_tree_" + boItemName).popbox("close");
				});
			}
		});
	}
}

// 内嵌高度拖拽
function dragseparater() {
	var bodyHeight = 0;
	var $content = window.$grid ? $grid : $("#dw_centerGrid");
	var separaterObj = $("#dwlayout-separater");
	if (separaterObj.length < 1)
		return;
	var moveObj = null;
	var moveMask = null;
	var oraginalLeft;
	separaterObj.on("mouseenter", function () {
		$(this).css({
			cursor: "row-resize"
		});
	})
	separaterObj.on("mousedown.sep", function (e) {
		bindMouseDown(e);
	});

	function bindMouseDown(tempE) {
		// 计算出body高度
		bodyHeight = $("#simple-head").height() + $("#simple-right").height();
		if (moveObj != null) {
			moveObj.remove();
		}
		if (moveMask != null) {
			moveMask.remove();
		}
		$(document).on("selectstart", function () {
			return false;
		})
		// 滑动条所在的位置
		oraginalTop = separaterObj.offset().top;
		// 鼠标锁在位置
		tempPageY = tempE.pageY;
		moveObj = separaterObj.clone(true).addClass("sep-moveObj").css({
			top: oraginalTop
		}).appendTo("body");
		moveMask = $("<div></div>").addClass("sep-moveMask").appendTo("body");
		var mouseOffsetY;
		$(document).on("mousemove.sep", function (e) {
			// 计算鼠标偏移量
			mouseOffsetY = tempPageY - e.pageY;
			// 计算滑动条的显示位置
			var moveObjTop = oraginalTop - mouseOffsetY;
			// 计算grid高度
			var tempgridheight = $content.height() - mouseOffsetY;
			// 如果高度少于最小高度
			if (tempgridheight < GRID_MIN_HEIGHT) {
				// 固定滑动条的显示位置
				moveObjTop = $content.offset().top + GRID_MIN_HEIGHT;
			}
			// 计算iframe的高度
			var iframheight = bodyHeight - moveObjTop - separaterObj.height();
			// 如果ifram按钮小于最小高度
			if (iframheight < IFRAME_BUTTON_MIN_HEIGHT) {
				// 固定滑动条的显示位置
				moveObjTop = bodyHeight - separaterObj.height() - IFRAME_BUTTON_MIN_HEIGHT;
			}
			moveObj.css({
				top: moveObjTop
			});
		});
		$(document).on("mouseup.sep", function (e) {
			$(document).off("mousemove.sep");
			$(document).off("mouseup.sep");
			if (moveObj != null && mouseOffsetY != 0) {
				// grid 上方高度
				var gridUpObjHeight = $content.offset().top;
				// 计算滑动条的显示位置
				var moveObjTop = oraginalTop - mouseOffsetY;
				// 重新grid计算
				nowheight = moveObjTop - gridUpObjHeight;
				// 所要改变的高度
				nowheight = nowheight < GRID_MIN_HEIGHT ? GRID_MIN_HEIGHT : nowheight;
				// 计算iframe高度
				var iframheight = bodyHeight - moveObjTop - separaterObj.height();
				// 如果下方iframe的div容器高度小于最小高度
				nowheight = iframheight < IFRAME_BUTTON_MIN_HEIGHT ? bodyHeight - gridUpObjHeight - separaterObj.height() - IFRAME_BUTTON_MIN_HEIGHT - 6 : nowheight;
				refreshIframeAndGridHeight(nowheight);
			}
			moveObj.remove();
			moveMask.remove();
		});
	}
}

// 初始化grid和内嵌iframe容器高度方法
function refreshIframeAndGridHeight(nowheight) {
	var separaterObj = $("#dwlayout-separater");
	var content = window.$grid ? $grid : $("#dw_centerGrid");
	bodyHeight = $("#simple-head").height() + $("#simple-right").height();
	content.animate({
		// 1.5进行微调
		height: nowheight - 1.5
	}, 100, function () {
		openInnerHeight = bodyHeight - content.offset().top - nowheight;
		// 设置iframe高度
		$("#InnerPane").height(openInnerHeight);
		// 设置iframe内部高度
		$("#innerIframeDiv").height($("#InnerPane").height() - separaterObj.height() - 12);
		if (window.$grid) {
			$grid.awsGrid('option', 'height', nowheight - 1.5);
			// 刷新gridview
			$grid.awsGrid("refresh");
		} else {
			DWPC.resize({height: nowheight + 11})
		}
	});
}

// 最小化
function iframeToMin() {
	var bodyHeight = $("#simple-head").height() + $("#simple-right").height();
	var gridUpObjHeight = $grid.offset().top;
	var nowheight = bodyHeight - gridUpObjHeight - $("#dwlayout-separater").height() - IFRAME_BUTTON_MIN_HEIGHT - 6
	refreshIframeAndGridHeight(nowheight);
}

// 最大化
function iframeToMax() {
	refreshIframeAndGridHeight(GRID_MIN_HEIGHT);
}

// 关闭
function iframeToClose() {
	$("#InnerPane").hide();
	$("#dwlayout-separater").hide();
	var bodyHeight = $("#simple-head").height() + $("#simple-right").height();
	var nowheight = bodyHeight - $grid.offset().top - 6;
	$grid.animate({
		height: nowheight
	}, 100, function () {
		$("#InnerIframe").attr("src", "../commons/wait.htm");
		if (window.$grid) {
			$grid.awsGrid('option', 'height', nowheight - 1.5);
			// 刷新gridview
			$grid.awsGrid("refresh");
		} else {
			DWPC.resize({height: nowheight + 11})
		}
	});
}

function buttonout(event, dataIndx, rowIndx) {
	$("#DW_GRID_INNER_BUTTON_" + dataIndx + rowIndx).css({
		display: "none"
	});
}

var tempObj;

function buttonover(obj, dataIndx, rowIndx) {
	if (obj == null) {
		obj = tempObj;
	} else {
		tempObj = obj;
	}
	var height = $(obj).height();
	var width = $(obj).outerWidth();
	var top = $(obj).offset().top;
	var left = $(obj).offset().left;
	var ulobj = $("#DW_GRID_INNER_BUTTON_" + dataIndx + rowIndx);
	var bottomY = top + $(obj).height();
	var csss = {
		display: "block",
		width: width + 30,
		left: left
	};
	if (ulobj.height() < document.documentElement.clientHeight - bottomY + 5) {
		csss.top = height + top;
	} else {
		csss.top = top - ulobj.height();
	}
	ulobj.css(csss);
}

function doCascade(id, level) {
	var nowObj = $("#" + id + level);
	if (nowObj.val() == null) {
		nowObj.val('').trigger("change");
		return;
	}
	var nextObj = $("#" + id + (level + 1));
	if (nowObj.find("option:selected").attr("nosel") != "true") {
		var params = {
			value: nowObj.val(),
			sid: sessionId,
			cmd: "CLIENT_DW_SEARCHER_CASCADE",
			appId: $("#appId").val(),
			dwViewId: dwViewId,
			level: level,
			searcherId: id,
			processGroupId: processGroupId
		};
		var ajax = {
			url: './jd',
			dataType: "json",
			data: params,
			alert: false,
			// async : false,
			success: function (res) {
				if (res.result == "ok") {
					var options = res.data.options;
					var defalut = res.data.defalut;
					// 更改数据显示
					var html = "<option value=''>请选择</option>";
					var isSelect = false;
					for (var i = 0, size_i = options.length; i < size_i; i++) {
						if (!isSelect) {
							isSelect = options[i].value == defalut ? true : false;
						}
						html += "<option value='" + options[i].value + "'>" + options[i].name + "</option>";
					}
					if (nextObj.hasClass("select2-hidden-accessible")) {
						nextObj.select2("destroy")
					}
					nextObj.empty();
					nextObj.html(html);
					nextObj.select2({
						matcher: select2MatchCustom
					});
					// 初始化后续的组件为空
					var i = level;
					while (true) {
						var childrenObj = $("#" + id + (++i));
						if (childrenObj.length == 0) {
							break;
						}
						childrenObj.val('').trigger("change");
					}
					if (isSelect) {
						nextObj.val(defalut).trigger("change");
						if (!res.data.isLast) {
							doCascade(id, level + 1);
						}
					}
				}
			}
		}
		awsui.ajax.request(ajax);
	} else {
		while (true) {
			var childrenObj = $("#" + id + (++level));
			if (childrenObj.length == 0) {
				break;
			}
			childrenObj.html("<option value=\"\">请选择</option>")
			childrenObj.val('').trigger("change");
		}
	}
}

function initSearchButton() {
}

function formatTitle(processInstId, taskInstId, formData) {
	var result = tarTitle.match(/\$\[.+?\]/g);
	var title = tarTitle;
	if (result != null) {
		var fo = JSON.parse(formData);
		for (var i = 0; i < result.length; i++) {
			var s = result[i];
			var field = s.replace(/(^\$\[)|(\]$)/g, "");
			title = title.replace(s, fo[field] != null ? fo[field] : "");
		}
	}
	return title;
}

var columnSet = {
	once: true,
	openCusClu: function () {
		$("#hideC ul").html($("#hideColumnHtml").val());
		$("#showC ul").html($("#showColumnHtml").val());
		if ($("#fColsH").val() != "-1") {
			$("#freezeCols").customSelect($("#fColsH").val());
		}
		var wheight = $(window).height();
		var dheight = wheight > 625 ? 555 : (wheight - 100);
		$("#dialog_setC table").height(dheight - 102);
		//无自定义查询条件的时候隐藏该层
		if ($("tr[name=selectDWSearcher]").find("input[type=checkbox]").length == 0) {
			$("tr[name=selectDWSearcher]").hide();
		} else {
			$("tr[name=selectDWSearcher]").show();
		}
		var btns = [{
			text: 保存,
			cls: "green",
			handler: function () {
				columnSet.saveColumn();
			}
		}]
		if ($("#isReset").val() == "true") {
			btns.push({
				text: 重置,
				cls: "red",
				handler: function () {
					columnSet.removeSet();
				}
			});
		}
		btns.push({
			text: 关闭,
			cls: "",
			handler: function () {
				$('#dialog_setC').dialog('close');
			}
		});
		$("#dialog_setC").dialog({
			title: 自定义配置,
			height: dheight,
			buttons: btns
		});
		$(".dialog-wrap.dlg-content").css({
			"overflow": "auto"
		});
		var lis = $("#dialog_setC li");
		var that = this;
		lis.off("mouseover.dwli").on("mouseover.dwli", function () {
			if (!$(this).hasClass("selectli")) {
				$(this).addClass("moveli");
			}
		});
		lis.off("mouseout.dwli").on("mouseout.dwli", function () {
			if (!$(this).hasClass("selectli")) {
				$(this).removeClass("moveli");
			}
		});
		lis.off("click.dwli").on("click.dwli", function () {
			$(this).parent().find("li").each(function () {
				$(this).removeClass("selectli");
			});
			$(this).removeClass("moveli").addClass("selectli");
			that.isEnable();
		});
		if (this.once) {
			var dwdch = $(".dialog-wrap.dlg-content").height();
			var trsds = $("tr[name=selectDWSearcher]").height();
			var stit = $("tr[name=selectDWSearcherTitle]:visible").length > 0 ? 30 : 0;
			trsds = stit ? trsds : 5;
			var sdwh = dwdch - 85 - 60 - stit - trsds - 3;
			$("tr[name=selectDWColumn]").height(sdwh); // 第二次优化高度优化高度
			$("div.dw-co-select").height(sdwh);
			$("#fColsH").val($("#freezeCols").val());
			this.once = false;
		}
		this.isEnable();
	},
	toRight: function () {
		$("#hideC li.selectli").each(function () {
			var obj = $(this);
			obj.removeClass("selectli");
			var nexto = obj.next();
			if (nexto.length != 0) {
				nexto.addClass("selectli");
			} else {
				var preo = obj.prev();
				if (preo.length != 0) {
					preo.addClass("selectli");
				}
			}
			obj.appendTo($("#showC ul"));
		});
		this.isEnable();
	},
	toLeft: function () {
		if ($("#showC li").length != 1) {
			$("#showC li.selectli").each(function () {
				var obj = $(this);
				obj.removeClass("selectli");
				var nexto = obj.next();
				if (nexto.length != 0) {
					nexto.addClass("selectli");
				} else {
					var preo = obj.prev();
					if (preo.length != 0) {
						preo.addClass("selectli");
					}
				}
				obj.appendTo($("#hideC ul"));
			});
		}
		this.isEnable();
	},
	toUp: function () {
		var that = this;
		$("#showC li.selectli").each(function () {
			var preo = $(this).prev();
			if (preo.length != 0) {
				that.posScroll(preo, 1);
				preo.insertAfter($(this));
			}
		});
		this.isEnable();
	},
	toDown: function () {
		var that = this;
		$("#showC li.selectli").each(function () {
			var nexto = $(this).next();
			if (nexto.length != 0) {
				that.posScroll(nexto, 0);
				nexto.insertBefore($(this));
			}
		});
		this.isEnable();
	},
	posScroll: function ($obj, type) {
		var sh = $("#showC").height(),
			st = $("#showC").offset().top,
			ot = $obj.offset().top,
			oh = $obj.height();
		if (type == 0) {
			if (ot - st + oh > sh) {
				$("#showC").scrollTop($("#showC").scrollTop() + oh - (sh - (ot - st)));
			}
		} else {
			if (st > ot) {
				$("#showC").scrollTop($("#showC").scrollTop() - (st - ot));
			}
		}
	},
	saveResize: function (column, width) {
		var field = column.dataIndx;
		var param = {
			sid: sessionId,
			cmd: 'CLIENT_DW_CUSTOMCOLUMN_SAVE',
			appId: $("#appId").val(),
			processGroupId: processGroupId,
			dwViewId: dwViewId,
			type: "width",
			width: parseInt(width, 10),
			fieId: field
		}
		var p = {
			url: './jd',
			dataType: "JSON",
			data: param,
			alert: false,
			success: function (ro) {
				if (ro.result == "ok") {
					console.log(保存成功);
				} else {
					var msg = ro.msg;
					if (ro.data && ro.data.desc) {
						msg += "\n" + ro.data.desc;
					}
					$.simpleAlert(msg, "error", 2000);
				}
			}
		}
		if (typeof DWDesigner == "undefined") {
			awsui.ajax.request(p);
		} else {
			DWDesigner.grid.saveResize(field, parseInt(width, 10));
		}
	},
	saveColumn: function () {
		var cs = [];
		if ($("#showC li").length == 0) {
			$.simpleAlert(至少设置一个显示字段, "info", 2000);
			return;
		}
		if ($("#user_pageSize").val() < 2) {
			$.simpleAlert(每页至少显示2行数据, "info", 2000);
			return;
		}
		$("#showC li").each(function (i) {
			cs.push({
				field: $(this).attr("field"),
				isShow: true,
				index: i,
				type: 2
			});
		});
		$("#hideC li").each(function (i) {
			cs.push({
				field: $(this).attr("field"),
				isShow: false,
				type: 2
			});
		});
		// Add By Duke.gong 获取自定查询条件显示与否配置 后台保存
		var setSearchs = $("input[name='DW_ConditionName']");
		var searchIndex = 0;
		setSearchs.each(function () {
			if (this.checked) {
				cs.push({
					field: $(this).attr("id"),
					isShow: true,
					index: searchIndex++,
					type: 3
				});
			} else {
				cs.push({
					field: $(this).attr("id"),
					isShow: false,
					index: searchIndex++,
					type: 3
				});
			}
		});
		if ($("#customHeader").val() != "false") {
			cs.push({
				field: $("#customHeader").val(),
				isShow: false,
				index: -1,
				type: 4
			});
		}
		var page = $.trim($("#user_pageSize").val());
		if (page != "") {
			if (!/^[0-9]*$/g.test(page)) {
				$.simpleAlert("[" + 每页显示行数 + "]" + 只能为正整数, "info", 2000);
				return;
			}
		} else {
			page = -1;
		}
		var param = {
			sid: sessionId,
			cmd: 'CLIENT_DW_CUSTOMCOLUMN_SAVE',
			appId: $("#appId").val(),
			processGroupId: processGroupId,
			dwViewId: dwViewId,
			type: "column",
			page: page,
			config: JSON.stringify(cs),
			freezeCols: $("#freezeCols").val()
		}
		var p = {
			url: './jd',
			type: "POST",
			dataType: "JSON",
			data: param,
			success: function (ro) {
				$('#dialog_setC').dialog('close');
				if (ro.result == "ok") {
					$.simpleAlert(保存成功, "ok", 1200, {
						callback: function () {
							window.location.reload();
						}
					});
				} else {
					var msg = ro.msg;
					if (ro.data && ro.data.desc) {
						msg += "\n" + ro.data.desc;
					}
					$.simpleAlert(msg, "error", 2000);
				}
			}
		}
		optimizeConfirm({
			title: 提示,
			content: 保存后需要刷新页面是否继续执行,
			model: true,
			bOkText: 继续,
			bCancelText: 取消,
			onConfirm: function () {
				awsui.ajax.request(p);
			}
		});
	},
	removeSet: function () {
		optimizeConfirm({
			title: 提示,
			content: 此操作将会恢复到此视图的默认配置其中包括 + " <font color='red'>" + 列宽列锁每页显示行数字段隐藏及顺序 + "</font>" + dwcustomgoon + "？",
			model: true,
			onConfirm: function () {
				var param = {
					sid: sessionId,
					cmd: 'CLIENT_DW_CUSTOMCOLUMN_REMOVE',
					appId: $("#appId").val(),
					processGroupId: processGroupId,
					dwViewId: dwViewId,
				}
				var p = {
					url: './jd',
					dataType: "JSON",
					data: param,
					alert: false,
					success: function (ro) {
						$('#dialog_setC').dialog('close');
						if (ro.result == "ok") {
							$.simpleAlert(保存成功, "ok", 1200, {
								callback: function () {
									window.location.reload();
								}
							});
						} else {
							var msg = ro.msg;
							if (ro.data && ro.data.desc) {
								msg += "\n" + ro.data.desc;
							}
							$.simpleAlert(msg, "error", 2000);
						}
					}
				}
				optimizeConfirm({
					title: 提示,
					content: 保存后需要刷新页面是否继续执行,
					model: true,
					bOkText: 继续,
					bCancelText: 取消,
					onConfirm: function () {
						awsui.ajax.request(p);
					}
				});
			}
		});
	},
	isEnable: function () {
		var sLi = $("#showC li.selectli").length;
		var hLi = $("#hideC li.selectli").length;
		var mBtn = $("#middleBtn button");
		var lBtn = $("#leftBtn button");
		if (hLi > 0) {
			mBtn.eq(0).removeClass("disable");
		} else {
			mBtn.eq(0).addClass("disable");
		}
		if (sLi > 0) {
			if ($("#showC li").length == 1) {
				mBtn.eq(1).addClass("disable");
				lBtn.addClass("disable");
				return;
			}
			mBtn.eq(1).removeClass("disable");
			if ($("#showC li.selectli").is($("#showC li:first"))) {
				lBtn.eq(0).addClass("disable");
			} else {
				lBtn.eq(0).removeClass("disable");
			}
			if ($("#showC li.selectli").is($("#showC li:last"))) {
				lBtn.eq(1).addClass("disable");
			} else {
				lBtn.eq(1).removeClass("disable");
			}
		} else {
			mBtn.eq(1).addClass("disable");
			lBtn.addClass("disable");
		}
	},
	openMultiHeader: function () {
		var val = $("#customHeader").val() == "false" || $("#customHeader").val() == "dodelete" ? $("#multHeader").val() : $("#customHeader").val();
		var wheight = $(window).height();
		var dheight = wheight > 625 ? 555 : (wheight - 100);
		var btns = [{
			text: 确定,
			cls: "green",
			handler: function () {
				var value = FrmDialog.win().saveMultiHeader();
				if (value) {
					value = escape(JSON.stringify(value));
					if (value != $("#multHeader").val()) {
						$("#customHeader").val(value);
					}
					$('#id-awsui-win-frm-2013MULTIHEADERDialog').dialog('close');
				}
			}
		}]
		if ($("#customHeader").val() != "false" && $("#customHeader").val() != "dodelete") {
			btns.push({
				text: 重置,
				cls: "red",
				handler: function () {
					$("#customHeader").val("dodelete");
					$('#id-awsui-win-frm-2013MULTIHEADERDialog').dialog('close');
				}
			});
		}
		btns.push({
			text: 关闭,
			cls: "",
			handler: function () {
				$('#id-awsui-win-frm-2013MULTIHEADERDialog').dialog('close');
			}
		});
		FrmDialog.open({
			width: document.documentElement.clientWidth * 0.718,
			height: dheight + 50,
			buttons: btns,
			title: 多级表头,
			url: './w',
			data: {
				cmd: 'CLIENT_DW_CUSTOM_MULTIHEADER_OPEN',
				sid: $('#sid').val(),
				value: val
			},
			id: "MULTIHEADERDialog"
		});
		$("#id-awsui-win-frm-2013MULTIHEADERDialog .dlg-close").off("click").on("click", function () {
			$('#id-awsui-win-frm-2013MULTIHEADERDialog').dialog('close');
		});
	}
}
var isDoIt = false;
var sautoHeight;

function openSearcher() {
	var time = 500;
	var ex = getExplorer();
	if (ex != "Chrome" && ex != "Safari") {
		time = 0;
	}
	if (isDoIt) {
		return;
	}
	if (showConditionToTop.isOpen()) {
		isDoIt = true;
		$("#firstmainid").css("overflow", "auto");
		$("#openSearcherBtn").attr("state", "close");
		$("#openSearcherBtn").attr("title", 展开).html("<img src=\"../commons/img/down16.png\"/>");
		$("#searchertoolbar").css({
			"padding-bottom": "0px"
		});
		if(window.beforeCloseSearch){
			beforeCloseSearch({
				height :  sautoHeight,
				time : time
			});
		}
		showConditionToTop.execute();
		$(".sfdiv").animate({
			height: "0px"
		}, time, function () {
			isDoIt = false;
			if(window.afterCloseSearch){
				afterCloseSearch({
					height :  sautoHeight,
					time : time
				});
			}
			$(".sfdiv").hide();
			resizeDwGrid();
		});
	} else {
		isDoIt = true;
		$("#firstmainid").css("overflow", "hidden");
		$("#openSearcherBtn").attr("title", 收起).html("<img src=\"../commons/img/up16.png\"/>");
		$("#openSearcherBtn").attr("state", "open");
		$("#searchertoolbar").css({
			"padding-bottom": "6px"
		});
		$(".sfdiv").show();
		if(window.beforeOpenSearch){
			beforeOpenSearch({
				height :  sautoHeight,
				time : time
			});
		}
		showConditionToTop.reducingAllPosition();
		DWSearcher.buildRequired();
		sautoHeight = sautoHeight == null ? $(".sfdiv").css('height', 'auto').height() : sautoHeight;
		$(".sfdiv").css('height', 0);
		$(".sfdiv").animate({
			height: sautoHeight
		}, time, function () {
			isDoIt = false;
			if(window.afterOpenSearch){
				afterOpenSearch({
					height :  sautoHeight,
					time : time
				});
			}
			resizeDwGrid();
		});
	}
}

/**
 * 导出的列全选
 */
function exportColumnSelectAll() {
	$("#dwExportHideNames input[type='checkbox'][name='dwExportHideName']").each(function () {
		$(this).prop("checked", true);
		$(this).check("update");
	});
}

/**
 * 导出的列反选，原来选中，点击之后不选
 *
 * @returns
 */
function exportColumnDeselect() {
	$("#dwExportHideNames input[type='checkbox'][name='dwExportHideName']").each(function () {
		$(this).prop("checked", !$(this).prop("checked"));
		$(this).check("update");
	});
}

var showConditionToTop = {
	tnum: 0,
	tdlength: 0,
	isOpen: function () {
		return $("#openSearcherBtn").attr("state") == "open";
	},
	checkDomNum: function () {
		if ($(".searcherTile").length == 0) {
			return 0;
		}
		var td = $("#highSearcherLayout").find("td .inputDiv").parent();
		var tdlength = this.tdlength = td.length; // 当前查询条件的个数
		var tnum = this.tnum = parseInt($("#highSearcherLayout").attr("tnum"), 10); // 每列显示的个数
		// 判断是否已经超出宽度
		var toptemp = 0; // 计算临时topoffset参数，用来衡量当前宽度容纳最大的个数
		var spenum = 0; // 需要移动的个数
		var titlecons = $(".topcon"); // title上的条件元素
		$(".searcherTile .titletext").hide();
		// 检查title是否存在多余的条件
		titlecons.each(function () {
			if (toptemp == 0) {
				toptemp = this.offsetTop;
			} else if (this.offsetTop != toptemp) {
				// 此dom需要放置条件区中
				spenum--;
			}
		});
		if (spenum < 0) {
			return spenum;
		}
		// 检查是否有空位放置条件
		toptemp = 0;
		var that = this;
		td.each(function (i) {
			var name = $(this).find(".stext").text();
			var dom = $(this).find(".inputDiv");
			var req = dom.parent().hasClass("required") ? "required" : "";
			var span = $("<span class=\"topcon " + req + "\"><span class=\"txtspan " + that.customCls + "\">" + name + "</span></span>");
			dom.css({
				"display": "inline-block",
				"padding-top": "0px",
				"vertical-align": "middle"
			});
			dom.attr("fixspace", "fix");
			dom.appendTo(span);
			$(".searcherTile").append(span);
			if (titlecons.length > 0) {
				toptemp = titlecons.eq(0)[0].offsetTop;
				if (span[0].offsetTop != toptemp) {
					// 此dom不需要优化，再放回原来位置
					dom.appendTo($(this));
					span.remove();
					return false;
				}
			} else {
				if (toptemp == 0) {
					toptemp = span[0].offsetTop;
				} else if (span[0].offsetTop != toptemp) {
					// 此dom不需要优化，再放回原来位置
					dom.appendTo($(this));
					span.remove();
					return false;
				}
			}
			spenum = i + 1;
		});
		if (spenum > 0) {
			$("div[fixspace=fix]").css("padding-top", "3px");
			return spenum;
		}
		return 0;
	},
	execute: function () {
		if (this.customCls == null) {
			var $searchs = $("#searchertoolbar").find(".stext");
			if ($searchs.length > 0) {
				this.customCls = $.trim($searchs[0].className.replace("stext", ""));
			}
		}
		this.customCls = this.customCls == null ? "" : this.customCls;
		var spenum = this.checkDomNum();
		if (spenum == 0) {
			return;
		}
		if (spenum > 0) {
			this.conToTop(spenum);
		} else {
			this.reducingPosition(0 - spenum);
		}
	},
	conToTop: function (spenum) {
		var tdlength = this.tdlength;
		var tnum = this.tnum;
		if (spenum < 1) {
			return;
		}
		// 处理td区域
		if (spenum < tdlength) {
			var trs = $("#highSearcherLayout").find("tr");
			// 先删除行
			var delline = Math.floor(spenum / tnum); // 计算整行删除的行数
			var dodel = false; // 不执行整行删除
			if (delline > 0) {
				// 如果有整行的则删除行，以提高些效率
				trs.each(function (i) {
					if (i < delline) {
						$(this).remove();
						dodel = true;
					}
				});
			}
			// 排序
			if (dodel) {
				trs = $("#highSearcherLayout").find("tr"); // 如果有整行的删除的，则重新获取trs
			}
			if (trs.length != 0) {
				// 开始按排队转移
				var tdnums = trs.eq(0).find(".inputDiv").length;
				var tdall = trs.eq(0).find("td").length;
				if (tdlength - tdnums == tnum * delline) {
					// 如果整行删除
					return;
				}
				var nullTdnums = tdall - tdnums; // 前边的空列数
				for (var i = 0, size = trs.length; i < size; i++) {
					var tds = trs.eq(i).find("td");
					for (var j = i != 0 ? 0 : nullTdnums, sizej = tds.length; j < sizej; j++) { // j，如果为第一行刚好为nullTdnums，第二行起始为0
						if (j - nullTdnums < 0) { // 负数则移动到上一行的第（nullTdnums +
							// j）个td
							var prevtrtds = trs.eq(i - 1).find("td");
							this.changeDom(tds.eq(j), prevtrtds.eq(tnum - nullTdnums + j));
						} else {
							// 当前行
							this.changeDom(tds.eq(j), tds.eq(j - nullTdnums));
						}
					}
				}
				this.removeNullTd(trs, tnum);
			} else {
				// 全部删除，重新处理
				$("#openSearcherBtn").hide();
				$("#searchertoolbar").css("padding-bottom", "0px");
				$(".sfdiv").hide();
			}
		} else {
			// 全部删除，重新处理
			$("#openSearcherBtn").hide();
			$("#searchertoolbar").css("padding-bottom", "0px");
			$(".sfdiv").hide();
		}
		this.checkTopIsNull();
	},
	changeDom: function (fromtd, totd) {
		totd.find(".stext").text(fromtd.find(".stext").text());
		fromtd.find(".inputDiv").appendTo(totd);
	},
	removeNullTd: function (trs) {
		for (var j = trs.length - 1; j > -1; j--) {
			var tr = trs.eq(j);
			var tds = tr.find("td");
			for (var i = tds.length - 1; i > -1; i--) {
				if (tds.eq(i).find(".inputDiv").length == 0) {
					tds.eq(i).remove();
				} else {
					break;
				}
			}
			tds = tr.find("td");
			if (tds.length == 0) {
				tr.remove();
			} else {
				break;
			}
		}
	},
	reducingAllPosition: function () {
		this.reducingPosition($("#searchertoolbar .topcon").length);
	},
	// param num 需还原的个数
	reducingPosition: function (num) {
		if (num < 1 || this.tnum == 0) {
			return;
		}
		var topobjs = $("#searchertoolbar .topcon");
		// 底部移动空位
		var trs = $("#highSearcherLayout").find("tr");
		var trsnew = null; // 记录新生成之后所有的tr
		var lasttdl = null;// 记录之前td位置
		for (var i = trs.length - 1; i > -1; i--) {
			var tr = trs.eq(i);
			var tds = tr.find("td");
			if (i == trs.length - 1) {
				// 倒序，最后一行创建空位
				this.createTrAndTd(tr, num);
				trsnew = $("#highSearcherLayout").find("tr");
			}
			for (var j = tds.length - 1; j > -1; j--) {
				var row = i + Math.floor((j + num) / this.tnum);// 计算互换的td所在行
				var col = (j + num) % this.tnum; // 计算互换的td所在列
				this.changeDom(tds.eq(j), trsnew.eq(row).find("td").eq(col));
			}
		}
		// 放到search区域
		var topnum = topobjs.length; // 顶部个数
		var removeObj = [];
		for (var i = topnum - num, j = 0; i < topnum; i++) {
			removeObj.push(topobjs.eq(i));
			var text = topobjs.eq(i).find(".txtspan").text();
			var obj = topobjs.eq(i).find(".inputDiv");
			var row = Math.floor((j) / this.tnum);// 计算互换的td所在行
			var col = (j) % this.tnum; // 计算互换的td所在列
			var td = trsnew.eq(row).find("td").eq(col);
			td.find(".stext").text(text);
			obj.appendTo(td);
			j++;
		}
		for (var i = 0, size = removeObj.length; i < size; i++) {
			removeObj[i].remove();
		}
		this.checkTopIsNull();
	},
	checkTopIsNull: function () {
		var topobjs = $("#searchertoolbar .topcon");
		if (topobjs.length == 0) {
			$(".searcherTile .titletext").show();
		} else {
			$(".searcherTile .titletext").hide();
		}
		var td = $("#highSearcherLayout").find("td").parent();
		var k = 0;
		td.each(function () {
			if ($(this).find(" .inputDiv").length == 0) {
				// $(this).remove();
			} else {
				k++;
			}
		});
		if (k == 0) {
			$("#openSearcherBtn").hide();
		} else {
			$("#openSearcherBtn").show();
		}
	},
	createTrAndTd: function (tr, num) {
		var tds = tr.find("td");
		if (tds.length - tr.find(".inputDiv").length == num) {// 如果有现成的空位
			return;
		}
		var lasttdl = tds.length;
		var tdhtml = "<td class=\"dwSenTdL\"><div class=\"stext " + this.customCls + "\"></div></td>";
		var lastTdhtml = "";
		var trHtml = "";
		for (var i = 0; i < num; i++) {
			if (this.tnum == 1) {
				// 1的时候是特例
				trHtml += "<tr>" + tdhtml + "</tr>";
				continue;
			}
			if (i + 1 + lasttdl <= this.tnum) {
				lastTdhtml += tdhtml;
			} else {
				var temp = (i + 1 + lasttdl - this.tnum) % this.tnum;// 存放此刻余处的td
				if (temp == 1) {
					// 一行的第一个
					trHtml += "<tr>" + tdhtml;
				} else if (temp > 1 && temp < this.tnum) {
					// 中间
					trHtml += tdhtml;
				} else if (temp == 0) {
					// 最后一个
					trHtml += tdhtml + "</tr>";
				}
				if (i + 1 == num && temp != 0) {
					// 未满足一行并且结束
					trHtml += "</tr>";
				}
			}
		}
		var temptd = tds.eq(tds.length - 1);
		tr.append(lastTdhtml);
		if ("" != trHtml) {
			tr.parent().append(trHtml);
		}
		temptd.removeAttr("colspan");
	},
	isResize: null,
	resize: function () {
		if (!showConditionToTop.isOpen()) {
			this.execute();
		}
	}
}
var DWtreeHelp = {
	isSearching: false,
	allPull: true, //只实现一次性拉取
	init: function (tevents) {
		$(document).ready(function () {
			var treeSetting = {
				dblClickToExpand: true,
				showLine: false,
				smartBuild: true,
				rememberNode: true,
				event: {beforeExpand: DWtreeHelp.loadChildNode, onClick: tevents}
			};
			treeSetting.dataModel = {
				url: './jd',
				method: 'POST',
				params: {
					sid: sessionId,
					cmd: 'CLIENT_DW_DATA_TREEJSON',
					processGroupId: processGroupId,
					dwViewId: dwViewId,
					appId: $("#appId").val(),
					condition: typeof window.urlCondition == "object" ? JSON.stringify(window.urlCondition) : window.urlCondition
				},
				dataType: 'json',
				successCallBack: function (data) {
					if (DWtreeHelp.allPull) {
						//console.log(data)
						DWtreeHelp.queryDatas = DWtreeHelp.allData = data;
					}
				}
			};
			tree = awsui.tree.init($('#tree'), treeSetting);
			$(".DW_title").removeClass("scheme_title_defaultcolor_white").addClass("scheme_title_defaultcolor_black");
			$("#DWTitleIcon").removeClass("black").addClass("white");
			//$("#dw_tree_searcherInput").buttonedit({
			//	onClick: function() {
			//DWtreeHelp.seacher();
			//	}
			//});
			var tsDiv = $("#dw_tree_searcherDiv");
			tsDiv.find(".tree-reset").on("click", function () {
				tsDiv.find(".tree-searcher-input").val("");
				DWtreeHelp.seacher();
			});
			tsDiv.find(".tree-p").on("click", function () {
				if ($(this).hasClass("pselect")) {
					$(this).removeClass("pselect");
					$(this).attr("awsui-qtip", treeSearcherI18N + "<br>" + 已关闭);
				} else {
					$(this).addClass("pselect")
					$(this).attr("awsui-qtip", treeSearcherI18N + "<br>" + 已开启);
				}
			});
			tsDiv.find(".tree-search").on("click", function () {
				DWtreeHelp.seacher();
			});
			tsDiv.find(".tree-searcher-input").on("keydown", function (event) {
				var keycode = (event.keyCode ? event.keyCode : event.which);
				if (keycode == $.ui.keyCode.ENTER) {
					DWtreeHelp.seacher();
				}
			});
		});
	},
	seacher: function () {
		if (DWtreeHelp.isSearching) {
			return;
		}
		var val = $.trim($("#dw_tree_searcherInput").val());
		var findParentCascadeSub = $("#dw_tree_searcherDiv .tree-p").hasClass("pselect"); //匹配父节点时保留其下的所有后代节点
		if (val == "") {
			//重新渲染tree
			this.queryDatas = this.allData;
			tree.refresh({data: this.allData});
			return;
		}
		if (this.allPull) {
			DWtreeHelp.isSearching = true;
			$.simpleAlert("正在查询...", "loading");
			var datas = this.allData, queryDatas = [], queryDatasCache = [];
			awsui.ajax.request({
				type: "POST",
				url: './jd',
				dataType: "json",
				data: {
					sid: sessionId,
					cmd: "CLIENT_DW_DATA_TREESEARCH",
					processGroupId: processGroupId,
					dwViewId: dwViewId,
					appId: $("#appId").val(),
					allData: awsui.encode(datas),
					searchchKey: val
				},
				success: function (res) {
					queryDatas = res.data.queryDatas;
					if (queryDatas.length == 0) {
						$("#tree").html("<li>暂无数据</li>");
					}
					var firstChild = res.data.firstChild;
					tree.setting.smartBuild = false;
					this.queryDatas = queryDatas;
					tree.refresh({data: queryDatas});
					tree.setting.smartBuild = true;
					//展开第一个节点
					if (firstChild && firstChild != null) {
						tree.expandNodes(tree.getNodeDomById(firstChild.id), true, true, true);
					}
					DWtreeHelp.isSearching = false;
					$.simpleAlert("close");
					if (queryDatas.length == 0) {
						$("#tree").html("<li style='text-align: center;padding-top: 21px;'>暂无数据</li>");
					}
				},
				error: function (r) {
					alert(r);
				}
			});
			/*		var pushFindResult = function (cache) {
						var savePNode = {}; // 需要保留的pid
						// 倒序追溯 寻找需要保留的父节点
						for (var i = cache.length - 1; i > -1; i--) {
							var data = cache[i].data, isRight = cache[i].isRight, extendP = cache[i].extendP;
							if (extendP) { //父节点继承的不用追溯
								continue;
							}
							if (isRight) {
								savePNode[data.pid] = true;
							} else {
								if (savePNode[data.id]) { //如果是父节点需要保留
									savePNode[data.pid] = true; //父节点的父节点也需要保留
									cache[i].isRight = true;
								}
							}
						}
					}
					var savePNode = {}; // 需要保留的pid
					for (var i  in datas) {
						var data = datas[i], value = data.value, name = data.name, id = data.id, pid = data.pid, obj = {data: data};
						if (savePNode[data.pid]) { //如果findParentCascadeSub
							obj.isRight = true;
							obj.extendP = true; //标识是通过父节点继承的
							//记录id，能够对子节点进行判定
							savePNode[data.id] = true;
						} else {
							if (data.name.indexOf(val) > -1 || data.value.indexOf(val) > -1) {
								obj.isRight = true;
								if (findParentCascadeSub) {
									//记录id，能够对子节点进行判定
									savePNode[data.id] = true;
								}
							} else {
								obj.isRight = false;
							}
						}
						queryDatasCache.push(obj);
					}
					pushFindResult(queryDatasCache);
					var firstChild;
					var findFirst = false;
					for (var i  in queryDatasCache) {
						var data = queryDatasCache[i].data, isRight = queryDatasCache[i].isRight;
						if (isRight) {
							if (firstChild) {
								if (!findFirst) {
									if (data.pid == firstChild.id) {
										//如果是子节点
										firstChild = data;
									} else {
										findFirst = true;
									}
								}
							} else {
								firstChild = data;
							}
							queryDatas.push(data);
						}
					}*/
			/*//重新渲染tree
			tree.setting.smartBuild = false;
			this.queryDatas = queryDatas;
			tree.refresh({data: queryDatas});
			tree.setting.smartBuild = true;
			//展开第一个节点
			if (firstChild) {
				tree.expandNodes(tree.getNodeDomById(firstChild.id), true, true, true);
			}*/
		}
	},
	excute: function (item, tevents) {
		if (DWtreeHelp.DW_tree_click) {
			var result = DWtreeHelp.DW_tree_click(item);
			if (result === false) {
				return;
			}
		}
		if (item.id.length == 1) {
			var ffunc = this.findFunc(tevents, item.name);
			var isOk = true;
			if (ffunc) {
				isOk = this.evalFunc(ffunc.func, item, "1");
			}
			if (isOk || isOk == null) {
				doSearch(null, null, true);
			}
			return true;
		}
		if (String(item.sqltype).indexOf('treesql') > -1) {
			if (item.did != null) {
				var isOk = true;
				var nc = tevents[item.conditionid];
				if (nc) {
					isOk = this.evalFunc(nc.func, item, "other");
				}
				if (isOk || isOk == null) {
					getTreeValue(item);
				}
			} else {
				var isOk = true;
				var nc = tevents[item.conditionid];
				if (nc && nc.isS) {
					isOk = this.evalFunc(nc.func, item, "2");
				}
				if (isOk || isOk == null) {
					getTreeValue(item);
				}
			}
		} else if (String(item.sqltype).indexOf('scope') > -1 && item.open == null) {
			getTreeValue(item);
		} else if (item.Compare != null && item.filename != null) {
			getTreeValue(item);
		}
	},
	findChildrenDatas: function (id, isOpen) {
		var datas = this.queryDatas;
		var buildDatas = [];
		var hasChildFlag = {};
		for (var i = 0, size_i = datas.length; i < size_i; i++) {
			var datum = datas[i];
			if (datum.pid == id) {
				if (hasChildFlag[datum.id] == null) {
					//是否有子节点
					hasChildFlag[datum.id] = this.hasChild(datum.id);
				}
				if (hasChildFlag[datum.id]) {
					//有子节点则设置open状态（同时标记了父节点）
					datum.open = isOpen ? true : false;
				}
				buildDatas.push(datum);
			}
		}
		return buildDatas;
	},
	hasChild: function (id) {
		var datas = this.queryDatas;
		for (var i = 0, size_i = datas.length; i < size_i; i++) {
			var datum = datas[i];
			if (datum.pid == id) {
				return true;
			}
		}
		return false;
	},
	loadRememberChildren: function (nodeId, expendList) {
		var datas = this.queryDatas;
		for (var i = 0, size_i = datas.length; i < size_i; i++) {
			var datum = datas[i];
			if (datum.id == nodeId) {
				expendList.push(datum);
				if (datum.pid) {
					this.loadRememberChildren(datum.pid, expendList);
				}
				break;
			}
		}
	},
	loadChildNode: function (treeNode, params) {
		var thisTree = tree ? tree : params.tree;
		if (thisTree == null) {
			return;
		}
		if (treeNode == null && params != null && params.params != null) {//如果找不到则根据id逐级递归向上查找
			var expendList = [];
			DWtreeHelp.loadRememberChildren(params.params.nodeId, expendList);
			//生成节点
			for (var i = expendList.length - 1; i > -1; i--) {
				var expendListElement = expendList[i];
				DWtreeHelp.loadChildNode({id: expendListElement.id, open: true}, params);
			}
			//最后展开节点
			thisTree.expandNodes(thisTree.getNodeDomById(params.params.nodeId), true, true, true);
			return;
		}
		if (treeNode != null && treeNode.open != null) {
			if (thisTree.getNodeDomById(treeNode.id).next().is("ul")) {
				return true;
			}
			var buildDatas = DWtreeHelp.findChildrenDatas(treeNode.id);
			if (buildDatas.length > 0) {
				thisTree.refreshNode({
					id: treeNode.id,
					data: buildDatas
				});
			} else if (buildDatas.length == 0 && (treeNode.sqltype && treeNode.sqltype.indexOf("treesql") > -1)) {
				var id = treeNode.id;
				var treeId = treeNode.did;
				var scope = treeNode.scope;
				var treeIconJsonStr = treeNode.treeIconJson;
				var dataModel = {
					url: "./w?sid=" + sessionId,
					method: "POST",
					dataType: "json",
					params: {
						processGroupId: processGroupId,
						dwViewId: dwViewId,
						appId: $("#appId").val(),
						scope: treeNode.conditionid, //scope 使用treeNode.conditionid 后台查询
						treeIconJsonStr: treeIconJsonStr,
						pid: id,
						treeNodeId: treeId,
						cmd: 'CLIENT_DW_DATA_TREESUBJSON'
					}
				};
				var childNode = thisTree.getData(dataModel);
				thisTree.buildChilren(eval(childNode), treeNode);
			}
		}
	},
	evalFunc: function (func, item, type) {
		return eval(unescape(func));
	},
	findFunc: function (tevents, group) {
		var events = [];
		//根据组查找方法，必须组名形同，并且加强事件
		$.each(tevents, function (i, obj) {
			if (obj.isS && group == obj.group) {
				events.push(obj);
			}
		});
		return events[0];
	}
}
var DWGridEvent = {
	selectValue: {},
	gridrowselect: function (rowData) {
		if (rowData[identifier] == null) {
			return;
		}
		if (rowData["$fx1"]) {
			//选中则加入cache
			this.selectValue[rowData[identifier]] = rowData;
		} else if (this.selectValue[rowData[identifier]]) {
			//未选中并存在从缓存中删除
			delete this.selectValue[rowData[identifier]];
		}
	},
	setSelect: function (rowData) {
		if (this.selectValue[rowData[identifier]]) {
			rowData["$fx1"] = true;
		}
	},
	getSelectRows: function () {
		return this.selectValue;
	}
}

function getImgNavHW(src) {
	var minh = 100, minw = 100, maxw = 500, maxh = 500;
	try {
		var k = new Image();
		k.src = uiSetting.src;
		var w = k.width;
		w = w < minw ? minw : w;
		w = w > maxw ? maxw : w;
		var h = k.height;
		h = h < minh ? minh : h;
		h = h > maxh ? maxh : h;
		return {width: w, height: h};
	} catch (e) {
		return {width: 300, height: 300};
	}
}

function initExportNoButton() {
	if (dwType == 2 && (dwReportType == 2 || dwReportType == 3 || dwReportType == 4)) {
		exportNumBtnsHide();
	} else {
		if (dwType == 2) {
			var total = dwPageInfo.total;
			var pageSize = dwPageInfo.pageSize;
			if (total > pageSize) {
				exportNumBtnsShow();
			} else {
				exportNumBtnsHide();
			}
		} else {
			if ($grid && $grid.awsGrid("option").pageModel.totalPages > 1) {
				exportNumBtnsShow();
			} else {
				exportNumBtnsHide();
			}
		}
	}
}

function exportNumBtnsShow() {
	$("#exportNo1,#exportNo2,#exportNo3,#exportNo4").show();
	$("#maxNum").width(114);
}

function exportNumBtnsHide() {
	$("#exportNo1,#exportNo2,#exportNo3,#exportNo4").hide();
	$("#maxNum").width(250);
}

function gridOtherRefresh() {
	//控制按钮的显示和隐藏
	initExportNoButton();
	isShowButtonBySelected("", $grid)
}

//版本1.0
var popWin = {
	openerCount: 0,
	targetingObj: {},
	lastTarget: null,
	tempIds: [],//临时用
	open: function (obj) {
		this.zindex = obj.zindex ? obj.zindex : 10;
		var id = obj.id ? obj.id : ("win" + Date.parse(new Date()) / 1000 + this.openerCount);
		var target = obj.target;
		if (obj.css) {
			target.css(obj.css);
		}
		target.show();
		target.data("wid", id);
		target.data("closecallback", obj.closecallback);
		this.lastTarget = this.targetingObj[id] = target;
		this.mask(id);
		if (obj.callback) {
			obj.callback();
		}
		if (obj.closeMinDelay) { //关闭最小延迟
			target.closeNoReady = true;
			setTimeout(function () {
				target.closeNoReady = false;
			}, obj.closeMinDelay);
		}
		return id;
	},
	close: function (obj) {
		obj = obj ? obj : {target: this.lastTarget};
		obj.id = obj.id ? obj.id : obj.target.data("wid");
		var target = this.targetingObj[obj.id];
		if (target.closeNoReady) {
			return;
		}
		if (obj.id && target) {
			var ishide = true;
			if (target.data("closecallback")) {
				ishide = target.data("closecallback")();
			}
			if (ishide == null || ishide == true) {
				target.hide();
			}
			target.data("wid", null);
			target.data("closecallback", null);
			this.mask(obj.id, "close");
		}
	},
	createMask: function (obj) {//用于只打开一个临时mask
		var id = "win" + Date.parse(new Date()) / 1000 + this.openerCount;
		this.targetingObj[id] = true;
		this.tempIds.push(id);
		obj = obj ? obj : {};
		obj.clickToClose = false;
		this.mask(id, null, obj);
	},
	closeMask: function () { //用于只打开一个临时mask
		this.mask(this.tempIds[this.tempIds.length - 1], "close");
		this.tempIds.splice(this.tempIds.length - 1, this.tempIds.length);
	},
	mask: function (id, method, obj) {
		if (!this.targetingObj[id]) {
			return;
		}
		var maskid = "dw_m_mask" + id;
		if (method == "close") {
			delete this.targetingObj[id];
			this.openerCount--;
			$("#" + maskid).remove();
		} else {
			this.openerCount++;
			var zind = this.zindex - 1 + this.openerCount;
			var mask = $("<div id=\"" + maskid + "\" class=\"dw_m_mask\" style=\"z-index:" + zind + ";height:" + $(window).height() + "px;width:" + $(window).width() + "px\"/>");
			if (obj && obj.css) {
				mask.css(obj.css);
			}
			$("body").append(mask);
			setTimeout(function () {
				$("#" + maskid).on("click", function (e) {
					if (obj == null || obj.clickToClose !== false) {
						popWin.close({id: id});
					}
					e.stopPropagation();
					e.preventDefault();
					return false;
				});
			}, 100);//延迟避免冒泡
		}
	},
	extend: {
		moveOpen: function (obj) {
			var delay = obj.delay;
			var ps = obj.target;
			var outcss = obj.outcss;
			var incss = obj.incss;
			var that = this;
			if (this.noReady) {
				return;
			}
			if (!this.isMoveBody) {
				ps.appendTo($("body"));
				this.isMoveBody = true
			}
			if (ps.is("div:hidden")) {
				this.noReady = true;
				popWin.open({
					target: ps,
					closeMinDelay: delay,
					css: outcss,
					callback: function () {
						if (obj.callback) {
							obj.callback();
						}
					},
					closecallback: function () {
						setTimeout(function () {
							ps.css(incss);
						}, 1);
						setTimeout(function () {
							ps.hide();
							that.noReady = false;
						}, delay);
						if (obj.closecallback) {
							obj.closecallback();
						}
						return false;
					}
				});
			} else {
				popWin.close({
					target: ps
				});
			}
		}
	}
}

/**
 * 报表打开自定义按钮
 */
function showMoreButtons() {
	if ($("#moreButtons").is(":hidden")) {
		$("#moreButtons").popbox({
			target: $("#showMoreButtons"),
			width: 150
		});
		$("#moreButtons").css("top", "100px");
		var left = parseInt($("#moreButtons").css("left"));
		$("#moreButtons").css("left", left + 2).css("height", "");
	}
}

function initSelect2Condition() {
	$("select[rangeselect=true],select[cascade=true]").select2({
		matcher: select2MatchCustom
	});
}


function unHtmlDwStr(str, reg) {
    return str ? str.replace(reg
        || /[&<">'](?:(amp|lt|quot|gt|#39|nbsp|#\d+);)?/g,
        function(a, b) {
            if (b) {
                return a;
            } else {
                return {
                    '<' : '&lt;',
                    '&' : '&amp;',
                    '"' : '&quot;',
                    '>' : '&gt;',
                    "'" : '&#39;'
                }[a]
            }

        }) : '';
}