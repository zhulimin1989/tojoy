var $grid1;
var $grid2;
var $gridTree1;
var $gridTree2;
var $gridSheet;
var multiheader;
var cssEditor;
var defaultCssCode = ".aws-mc-row-odd {\n	border: 1px solid #dddddd;\n	width : 100%;\n}\n.aws-mc-title-odd {\n	padding-left : 5px;\n	width : 80px;\n	height : 30px;\n	border: 1px solid #dddddd;\n}\n.aws-mc-content-odd {\n	padding-left : 5px;\n	width : 150px;\n	height : 30px;\n	border: 1px solid #dddddd;\n}\n\n.aws-mc-row-even {\n	border: 1px solid #dddddd;\n	width : 100%;\n}\n\n.aws-mc-title-even {\n	padding-left : 5px;\n	width : 80px;\n	height : 30px;\n	border: 1px solid #dddddd;\n}\n.aws-mc-content-even {\n	padding-left : 5px;\n	width : 150px;\n	height : 30px;\n	border: 1px solid #dddddd;\n}\n";
var editor;
$(document).ready(function () {
	editor = CodeMirror.fromTextArea(document.getElementById("simpleCode"), {
		mode: {
			name: "htmlmixed"
		},
		readOnly: true
	});
	initData();
	showOfType($("#selectType").val());
	if(window.isDingDingDaRuntime){
		$("#selectType option[value=custom]").attr("disabled","disabled");
	}
});

function initData() {
	var json = awsui.decode(html);
	if (json.gridOpenMode == undefined) {//兼容旧的数据
		json.gridOpenMode = "dialog";
	}
	if (json.displayTitle == undefined) {//兼容旧的数据
		json.displayTitle = true;
	}
	//公共属性
	$("#width").val(json.width);
	$("#height").val(json.height);
	$("#dlgWidth").val(json.dlgWidth);
	$("#dlgHeight").val(json.dlgHeight);
	$("#gridStyle").customSelect(json.gridStyle);
	$("#gridOpenMode").customSelect(json.gridOpenMode);
	$("#sideWidth").val(json.gridSideWidth);
	$("#sideMode").check("option", "checked", json.gridSideMode == "true");
	$("#displayTitle").check("option", "checked", json.displayTitle == "true");
	$("#selectType").customSelect(json.renderType);
	//$("#mobileRenderClass").val(json.mobileRenderClass);//在表单控制页签显示
	$("#renderClass").val(json.renderClass);
	//普通子表
	if (json.renderType == "common") {
		var headerHtml = "";
		if (json.headerHtml) {
			headerHtml = json.headerHtml;
		}
		$("#headHtmlValue").val(unescape(headerHtml));
	} else if (json.renderType == "grid") { //ajax子表
		setTimeout(function () {
			if (isAjaxAndFieldTable) {
				$("#openModeLabel").parent().show();
			} else {
				$("#openModeLabel").parent().hide();
			}
			var opt5 = {
				data: groupingData,
				showBOFieldName: true
			};
			$('#grouping').boMetadataSelect(opt5);
			//分组
			if (json.grouping) {
				var labels = getFieldLabels(json.grouping);
				$("#grouping").val(json.grouping).trigger("change");
				// $("#grouping").customSelect(json.grouping);
			}
			//新建顺序
			if (json.addSort) {
				var labels = getFieldLabels(json.addSort);
				$("#addSort").val(json.addSort);
				$("#addSort").customSelect(json.addSort);
			}
			multiheader = json.multiheader;
			//排序字段
			var s = json.sort;
			if (s) {
				var sortcmp = s.split(",")[0];
				var sort = s.split(",")[1];
				$("#sort").val(sortcmp);
				$("#sort").customSelect(sortcmp);
				$("#sortOrder").val(sort);
				$("#sortOrder").customSelect(sort);
			}
			//设置冻结列
			var num = json.freezeCols + "";
			$("#freezeCols").customSelect(num);
		}, 10);
		//添加新属性
		$("#isWrap").check("option", "checked", json.wrap);
		$("#columnResizable").check("option", "checked", json.columnResizable);
	} else if (json.renderType == 'multicolumn') {
		//回填对应的值
		if (json.template != undefined) {
			$("#template").val(json.template);
			$("#filedsTr").hide();
			$("#templateTr").show();
			$("#configType").customSelect("1");
		} else {
			//生成页面html
			getfoldingLineList(json);
			$("#templateTr").hide();
			$("#filedsTr").show();
			$("#configType").customSelect("0");
		}
	} else if (json.renderType == 'treegrid') {
		setTimeout(function () {
			//树状列
			if (json.masterColumn) {
				$("#tg-master").val(json.masterColumn);
				$("#tg-master").customSelect(json.masterColumn);
			}
			//排序字段
			var s = json.sort;
			if (s) {
				var sortcmp = s.split(",")[0];
				var sort = s.split(",")[1];
				$("#tg-sort").val(sortcmp);
				$("#tg-sort").customSelect(sortcmp);
				$("#tg-sortOrder").val(sort);
				$("#tg-sortOrder").customSelect(sort);
			}
		}, 10);
	} else if (json.renderType == "custom") {
	}
}

/**
 * 获取公共的配置
 */
function getCommonConfig() {
	var width = $("#width").val();
	var height = $("#height").val();
	var gridStyle = $("#gridStyle").val();
	var gridOpenMode = $("#gridOpenMode").val();
	var sideWidth = $("#sideWidth").val();
	var sideMode = $("#sideMode").prop("checked");
	var dlgWidth = $("#dlgWidth").val();
	var dlgHeight = $("#dlgHeight").val();
	var displayTitle = $("#displayTitle").prop("checked");
	if ($("#selectType").val() == "custom") {
		if ($("#renderClass").val() == "") {
			$.simpleAlert("[" + 子表实现类不允许为空, "info", 2000);
			return null;
		}
	} else {
		if (!checkGrid()) {
			return null;
		}
	}
	var gridSetting = {};
	gridSetting.width = width;
	gridSetting.height = height;
	gridSetting.dlgWidth = dlgWidth;
	gridSetting.dlgHeight = dlgHeight;
	gridSetting.gridStyle = gridStyle;
	gridSetting.gridOpenMode = gridOpenMode;
	gridSetting.gridSideWidth = sideWidth;
	gridSetting.gridSideMode = sideMode ? "true" : "false";
	gridSetting.displayTitle = displayTitle ? "true" : "false";
	gridSetting.renderType = $("#selectType").val();
	gridSetting.renderClass = $("#renderClass").val();
	gridSetting.mobileRenderClass = $("#mobileRenderClass").val();
	return gridSetting;
}

function GenCode() {
	var commonConfig = getCommonConfig();
	if (commonConfig == null) {
		return "";
	}
	var gridSetting = {};
	var sel = $("#selectType").val();
	if (sel == "common") {
		gridSetting = sheetGenCode();
	} else if (sel == "grid") {//ajax子表
		gridSetting = gridGenCode();
	} else if (sel == "multicolumn") {//折列子表
		gridSetting = multiColumnCode();
	} else if (sel == 3) {
		//树形子表
		gridSetting = treeGridGenCode();
	}
	if (gridSetting == null) {
		return null;
	}
	gridSetting = $.extend(commonConfig, gridSetting);
	return awsui.encode(gridSetting);
}

// 子表表头样式生成
function sheetGenCode() {
	var gridSetting = {};
	var genHtml = $("#headHtmlValue").val();
	genHtml = escape(genHtml);
	gridSetting.headerHtml = genHtml;
	return gridSetting;
}

// grid样式生成
function gridGenCode() {
	var gridSetting = {};
	$grid1.awsGrid("quitEditMode");
	var $grid1CurStore = $grid1.awsGrid("option").dataModel.data;
	var fontColor = [];
	if ($grid1CurStore != null && $grid1CurStore.length > 0) {
		if ($grid1CurStore[0]["title"] != null && $grid1CurStore[0]["title"].length > 0) {
			if (typeof $grid1CurStore[0]["color"] != "undefined" && $grid1CurStore[0]["color"].length > 0) {
				for (var i = 0; i < $grid1CurStore.length; i++) {
					var item = {};
					if ($grid1CurStore[i]["color"].length == 0) {
						item[$grid1CurStore[i]["title"]] = "";
					} else {
						item[$grid1CurStore[i]["title"]] = $grid1CurStore[i]["color"];
					}
					fontColor.push(item);
				}
			}
		}
	}
	gridSetting.fontColor = fontColor;
	$grid2.awsGrid("quitEditMode");
	var $grid2CurStore = $grid2.awsGrid("option").dataModel.data;
	var colColor = [];
	if ($grid2CurStore != null && $grid2CurStore.length > 0) {
		if ($grid2CurStore[0]["title"] != null && $grid2CurStore[0]["title"].length > 0) {
			if (typeof $grid2CurStore[0]["color"] != "undefined" && $grid2CurStore[0]["color"].length > 0) {
				for (var i = 0; i < $grid2CurStore.length; i++) {
					var colItem = {};
					if ($grid2CurStore[i]["color"].length == 0) {
						colItem[$grid2CurStore[i]["title"]] = "";
					} else {
						colItem[$grid2CurStore[i]["title"]] = $grid2CurStore[i]["color"];
					}
					colColor.push(colItem);
				}
			}
		}
	}
	gridSetting.colColor = colColor;
	var isWarp = $("#isWrap").is(":checked");
	var columnResizable = $("#columnResizable").is(":checked");
	var freezeCols = $("#freezeCols").val();
	if (freezeCols == "" || freezeCols == null) {
		freezeCols = 0;
	}
	gridSetting.wrap = isWarp;
	gridSetting.columnResizable = columnResizable;
	gridSetting.freezeCols = freezeCols;
	var sort = $("#sort").val(); //sort属性注释掉了，不再使用
	gridSetting.sort = "";
	var grouping = $("#grouping").val();
	if (grouping == undefined) {
		grouping = "";
	}
	gridSetting.grouping = grouping;
	var addSort = $("#addSort").val();
	if (addSort == undefined) {
		addSort = "top";
	}
	gridSetting.addSort = addSort;
	gridSetting.multiheader = multiheader;
	return gridSetting;
}

//折列子表
function multiColumnCode() {
	var template = $("#template").val();
	//折列子表json定义
	var foldingLineJson = {};
	//折列子表配置项信息
	var gridSetting = {};
	var type = $("#configType").val();
	//第一种形式
	var filedCount = 0;
	if (type == "0") {
		var rows = [];
		var len = $("div[name='filed']").length;
		$("div[name='filed']").each(function () {
			filedCount++;
			var id = $(this).attr("id");
			if (id) {
				if (id.indexOf("filed_") > -1) {
					id = id.substring(id.indexOf("filed_") + 6, id.length);
				}
			}
			var fs = $("#f_" + id).val();
			
			if (fs) {
				if (fs != null) {
					if (fs.indexOf(",") == 0) {
						fs = fs.substring(1, fs.length);
					}
					fs = fs.replaceAll(",", "|");
					var itemRow = {};
					var row = fs;
					itemRow.row = row;
					rows.push(itemRow);
				}
			}
		});
		gridSetting.rowSetting = rows;
		if (gridSetting.rowSetting == 0) {
			if (filedCount == 0) {
				$.simpleAlert(请添加字段配置, "info", 2000);
			} else {
				$.simpleAlert(请选择配置行显示字段, "info", 2000);
			}
			return null;
		}
	} else {
		//第二种形式
		gridSetting.template = template;
		if (gridSetting.template == "") {
			$.simpleAlert(模板不允许为空, "info", 2000);
			return null;
		}
	}
	if (cssEditor) {
		gridSetting.css = escape(cssEditor.getValue());
	} else {
		gridSetting.css = "";
	}
	return gridSetting;
}

// treegrid样式生成
function treeGridGenCode() {
	if (!checkTreeGrid()) {
		return;
	}
	var genHtml = "{";
	if ($("#tg-master").val() != "") {
		var val = $("#tg-master").val();
		if (val == undefined || val == null) {
			val = "";
		}
		genHtml += "masterColumn:\"" + val + "\"";
	}
	$gridTree1.awsGrid("quitEditMode");
	var $gridTree1CurStore = $gridTree1.awsGrid("option").dataModel.data;
	if ($gridTree1CurStore != null && $gridTree1CurStore.length > 0) {
		if ($gridTree1CurStore[0]["title"] != null && $gridTree1CurStore[0]["title"].length > 0 || (typeof $gridTree1CurStore[0]["color"] != "undefined" && $gridTree1CurStore[0]["color"])) {
			if (genHtml.length > 1)
				genHtml = genHtml + ",";
			genHtml = genHtml + "fontColor:[";
			for (var i = 0; i < $gridTree1CurStore.length; i++) {
				if ($gridTree1CurStore[i]["color"].length == 0) {
					genHtml = genHtml + "{" + $gridTree1CurStore[i]["title"] + ":\"\",}";
				} else {
					genHtml = genHtml + "{" + $gridTree1CurStore[i]["title"] + ":\"" + $gridTree1CurStore[i]["color"] + "\"}";
				}
				if (i != $gridTree1CurStore.length - 1) {
					genHtml = genHtml + ",";
				}
			}
			genHtml = genHtml + "]";
		}
	}
	$gridTree2.awsGrid("quitEditMode");
	var $gridTree2CurStore = $gridTree2.awsGrid("option").dataModel.data;
	if ($gridTree2CurStore != null && $gridTree2CurStore.length > 0) {
		if ($gridTree2CurStore[0]["title"] != null && $gridTree2CurStore[0]["title"].length > 0 || (typeof $gridTree2CurStore[0]["color"] != "undefined" && $gridTree2CurStore[0]["color"])) {
			if (genHtml.length > 1)
				genHtml = genHtml + ",";
			genHtml = genHtml + "colColor:[";
			for (var i = 0; i < $gridTree2CurStore.length; i++) {
				if ($gridTree2CurStore[i]["color"].length == 0) {
					genHtml = genHtml + "{" + $gridTree2CurStore[i]["title"] + ":\"\"},";
				} else {
					genHtml = genHtml + "{" + $gridTree2CurStore[i]["title"] + ":\"" + $gridTree2CurStore[i]["color"] + "\"}";
				}
				if (i != $gridTree2CurStore.length - 1) {
					genHtml = genHtml + ",";
				}
			}
			genHtml = genHtml + "]";
		}
	}
	if ($("#tg-width").val() != '') {
		
		//if(genHtml.length > "{treegrid:{".length )
		if (genHtml.length > 1) {
			genHtml = genHtml + ",";
		}
		var tgWidth = $("#tg-width").val();
		if (tgWidth.indexOf("%") > -1) {
			genHtml = genHtml + "width:\"" + $("#tg-width").val() + "\"";
		} else {
			genHtml = genHtml + "width:" + $("#tg-width").val();
		}
		//genHtml = genHtml + "width:" + $("#tg-width").val();
	}
	if ($("#tg-height").val() != '') {
		
		// if(genHtml.length > "{treegrid:{".length)
		if (genHtml.length > 1) {
			genHtml = genHtml + ",";
		}
		var tgHeight = $("#tg-height").val();
		if (tgHeight.indexOf("%") > -1) {
			genHtml = genHtml + "height:\"" + $("#tg-height").val() + "\"";
		} else {
			genHtml = genHtml + "height:" + $("#tg-height").val();
		}
	}
	if ($("#tg-sort").val() != '') {
		//if(genHtml.length > "{treegrid:{".length)
		if (genHtml.length > 1) {
			genHtml = genHtml + ",";
		}
		genHtml = genHtml + "sort:\"" + $("#tg-sort").val() + "," + $("#tg-sortOrder").val() + "\"";
	}
	if (genHtml.length > 1) {
		genHtml = genHtml + ",";
	}
	genHtml = genHtml + "renderType:\"treegrid\"}";
	return genHtml;
}

function changeOpenMode(openMode) {
	if (openMode == "dialog") {
		$(".dialog").show();
		$(".side").hide();
	} else {
		$(".dialog").hide();
		$(".side").show();
	}
}

//为gridSheet添加toolbar
function initGridSheetToolbar($obj) {
	if (!isReadOnlyAppAuth) {
		$obj.append($("<div class='awsui-toolbar' style='position:relative;'><div style='float:left;'><a id='add' class='awsui-linkbutton'><span class='icon icon-add'></span><span class='title'>" + 新增 + "</span></a></div><div style='float:left;'><a id='remove' class='awsui-linkbutton'><span class='icon icon-remove'></span><span class='title'>" + 删除 + "</span></a></div></div>"));
	}
}

//为grid添加toolbar
function initAllGridToolbar($obj, bgId) {
	if (!isReadOnlyAppAuth) {
		$obj.append($("<div class='awsui-toolbar' style='position:relative;'><div style='float:left;'><a id='" + bgId + "Add' class='awsui-linkbutton'><span class='icon icon-add'></span><span class='title'>" + 新增 + "</span></a></div><div style='float:left;'><a id='" + bgId + "Remove' class='awsui-linkbutton'><span class='icon icon-remove'></span><span class='title'>" + 删除 + "</span></a></div></div>"));
	}
}

//初始化交互风格数据
function showOfType(renderType) {
	//初始化界面元素
	$(".settingBlock").show();//公共配置显示
	$("#dlgConfigTip").html("");//仅为ajax子表的提示置空
	$("#width,#height").removeAttr("title").removeAttr("awsui-qtip");//宽高的title属性移除
	$("#openModeLabel,#gridOpenMode").removeAttr("title").removeAttr("awsui-qtip");//ajax子表中，打开方式的title移除
	//设置公共的属性，使用类型和字符串拼接eval得到
	$("#gridDesc").html(eval(renderType + "GridDesc"));
	$("#gridImg").attr("src", eval(renderType + "GridImg"));
	var json = awsui.decode(html);
	changeOpenMode($("#gridOpenMode").val());
	$("#selectType").customSelect(renderType);
	//默认全部隐藏和重置
	$("#sheetArea").css("display", "none");
	$("#gridArea").css("display", "none");
	$("#treeGridArea").css("display", "none");
	$("#crossArea").css("display", "none");
	$("#multiColumnArea").css("display", "none");
	$(".custom").css("display", "none");
	$("#mobileRenderClass").css("width", "160px");
	//判断类型
	if (renderType == "common") {//普通子表
		$(".ajaxConfig").hide();//Ajax相关隐藏
		$("#width").attr("title", commonGridWidthTitle);//设置不同的提示信息
		$("#height").attr("title", commonGridHeightTitle);
		$("#width").parent().removeClass("required").addClass("norequired");
		$("#height").parent().removeClass("required").addClass("norequired");
		$("#sheetArea").css("display", "");
		if (json.renderType == "grid") {//由普通子表切换过来
			if ($("#width").val() != "") {
				$("#width").val("");
			}
			if ($("#height").val() != "") {
				$("#height").val("");
			}
		} else {
			$("#width").val(json.width);
			$("#height").val(json.height);
		}
		$("label[for='sideMode']").parent().children().show();
		$("#AjaxSideModeTxt").html("");
		initSheet();
		var width = $(".commonConfig").width();
		$("#headHtmlValue").width(width);
		editor.setSize(width + 5, 160);
	} else if (renderType == "grid") {//Ajax子表
		$(".ajaxConfig").show();//Ajax相关显示
		$("#width").attr("title", ajaxGridWidthTitle);//设置不同的提示信息
		$("#height").attr("title", ajaxGridHeightTitle);
		$("#dlgConfigTip").html(dlgConfigTip);
		$("#openModeLabel,#gridOpenMode").attr("title", openModeTitle);//仅给ajax表格设置提示
		$("#width").parent().removeClass("norequired").addClass("required");
		//$("#height").parent().removeClass("norequired").addClass("required");
		$("#gridArea").css("display", "");
		if (json.renderType == "common") {//由普通子表切换过来
			if ($("#width").val() == "") {
				$("#width").val("100%");
			}
			if ($("#height").val() == "") {
				$("#height").val("");
			}
		} else {
			if ($("#width").val() == "") {
				$("#width").val(json.width);
			}
			if ($("#height").val() == "") {
				$("#height").val(json.height);
			}
		}
		$("#openModeLabel").parent().hide();
		// $("#AjaxSideModeTxt").show().html("遮罩表单");
		var opt5 = {
			data: groupingData,
			showBOFieldName: true
		};
		$('#grouping').boMetadataSelect(opt5);
		initGrid();
	} else if (renderType == "multicolumn") {//折列子表
		$(".settingBlock").hide();//先隐藏所有的
		$(".dialog").find(".settingBlock").show();
		$(".multiColumn").show();//显示折列子表相关的
		$(".mobile").show();
		$("#mobileRenderClass").css("width", "520px");
		$("#multiColumnArea").css("display", "");
		//初始化css模板
		initCssTemplate();
	} else if (renderType == "tree") {
		$("#treeGridArea").css("display", "");
		initTreeGrid();
	} else if (renderType == "custom") {
		$(".dialog").hide();
		$(".settingBlock").hide();//先隐藏所有的
		$(".custom").show();
		$(".mobile").show();
		$("#mobileRenderClass").css("width", "520px");
	}
}

//Tree 表格
function createTgFontGrid(bgId) {
	var obj = {
		width: "100%", //宽度设为100%
		sortable: false, //禁止排序
		flexHeight: true,
		wrap: false, //单元格内容超出后内容隐藏显示
		scrollModel: {
			horizontal: false,
			vertical: true
		}, //是否开启水平滚动
		numberCell: false, //是否显示列索引
		numberCellWidth: 30,
		bottomVisible: false,
		topVisible: false,
		editable: true,
		hoverMode: 'row',
		selectionModel: {
			type: 'row'
		},
		editModel: {
			type: "cell",
			clicksToEdit: 1,
			saveKey: '13'
		}
	};
	var saveCell = function (ui) {
		var $cell = ui.$cell;
		return $cell.children().val();
	};
	//列名设置
	var objColModel1 = [];
	var editableflag = false;
	if (!isReadOnlyAppAuth) {
		editableflag = true;
		objColModel1.push(
			{
				title: "",
				dataIndx: 1,
				checkbox: true,
				editable: false,
				resizable: false,
				align: "center",
				sortable: false,
				width: 30
			}
		);
	}
	objColModel1.push({
		title: 字段名称,
		dataType: "string",
		width: $("#" + bgId).width() * 0.7 - 60,
		dataIndx: "title",
		align: "left",
		editable: editableflag,
		editor: function (ui) {
			initGridAreaSelect(ui, fieldsInfo);
		},
		getEditCellData: saveCell
	}, {
		title: 字体颜色 + "(" + 格式 + "：#FFFFFF)",
		dataType: "string",
		align: "left",
		width: $("#" + bgId).width() * 0.3,
		dataIndx: "color",
		editable: editableflag,
		editor: function (ui) {
			renderColor(ui, "treeFontColor");
		}
	}, {
		header: 'name',
		hidden: true,
		dataIndex: 'name',
		width: 0
	});
	obj.colModel = objColModel1;
	var data = treeFontColorData;
	obj.dataModel = {
		data: data
	};
	$gridTree1 = $("#" + bgId).awsGrid(obj);
	$gridTree1.on("awsgridrowselect", function (evt, ui) {
		var rowIndx = ui.rowIndx,
			data = ui.dataModel.data;
		data[rowIndx][1] = true;
		$gridTree1.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	$gridTree1.on("awsgridrowunselect", function (evt, ui) {
		var rowIndx = ui.rowIndx,
			data = ui.dataModel.data;
		data[rowIndx][1] = false;
		$gridTree1.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	$gridTree1.on("awsgridcellclick", function (evt, ui) {
		var rowIndx = ui.rowIndx,
			colIndx = ui.colIndx,
			column = ui.column,
			dataModel = ui.dataModel,
			data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				$gridTree1.awsGrid("selection", {
					type: 'row',
					method: 'remove',
					rowIndx: rowIndx
				});
			} else {
				$gridTree1.awsGrid("selection", {
					type: 'row',
					method: 'add',
					rowIndx: rowIndx
				});
			}
			evt.stopPropagation();
			return false;
		}
	});
	$gridTree1.on("awsgridquiteditmode", function (evt, ui) {
		if (evt.keyCode != 27 || evt.keyCode != 9) {
			// 保存当前正在编辑的单元格
			$gridTree1.awsGrid("saveEditCell");
		}
	});
	//初始化toolbar
	initAllGridToolbar($("#" + bgId + "-toolbar"), bgId);
	$("#" + bgId + "Add").bind("click", function () {
		var title = "";
		if (fieldsInfo[0]) {
			title = fieldsInfo[0].label;
		}
		var newRowData = {
			title: title,
			color: ''
		};
		$gridTree1.awsGrid("addRow", newRowData, "bottom");
	});
	$("#" + bgId + "Remove").bind("click", function () {
		var data = $gridTree1.awsGrid("getRows");
		if (data.length < 1) {
			$.simpleAlert(请选择要删除的记录, "info", 2000);
		} else {
			$.confirm({
				title: 提示,
				content: 确定要删除吗,
				onConfirm: function () {
					$gridTree1.awsGrid("deleteRows", data);
					$.simpleAlert(删除成功, "ok", 2000);
				}
			});
		}
	});
}

//Tree 表格
function createTgBgGrid(bgId) {
	var obj = {
		width: "100%", //宽度设为100%
		sortable: false, //禁止排序
		flexHeight: true,
		wrap: false, //单元格内容超出后内容隐藏显示
		scrollModel: {
			horizontal: false,
			vertical: true
		}, //是否开启水平滚动
		numberCell: false, //是否显示列索引
		numberCellWidth: 30,
		bottomVisible: false,
		topVisible: false,
		editable: true,
		hoverMode: 'row',
		selectionModel: {
			type: 'row'
		},
		editModel: {
			type: "cell",
			clicksToEdit: 1,
			saveKey: '13'
		}
	};
	var saveCell = function (ui) {
		var $cell = ui.$cell;
		return $cell.children().val();
	};
	//列名设置
	var objColMode3 = [];
	var editableflag = false;
	if (!isReadOnlyAppAuth) {
		editableflag = true;
		objColMode3.push({
			title: "",
			dataIndx: 1,
			checkbox: true,
			editable: false,
			resizable: false,
			align: "center",
			sortable: false,
			width: 30
		});
	}
	objColMode3.push({
		title: 字段名称,
		dataType: "string",
		width: $("#" + bgId).width() * 0.7 - 60,
		dataIndx: "title",
		align: "left",
		editable: editableflag,
		editor: function (ui) {
			initGridAreaSelect(ui, fieldsInfo);
		},
		getEditCellData: saveCell
	}, {
		title: 背景颜色 + "(" + 格式 + "：#FFFFFF)",
		dataType: "string",
		width: $("#" + bgId).width() * 0.3,
		dataIndx: "color",
		align: "left",
		editable: editableflag,
		editor: function (ui) {
			renderColor(ui, "treeBgColor");
		}
	}, {
		header: 'name',
		hidden: true,
		dataIndex: 'name',
		width: 130
	});
	obj.colModel = objColMode3;
	var data = treeColColorData;
	obj.dataModel = {
		data: data
	};
	$gridTree2 = $("#" + bgId).awsGrid(obj);
	$gridTree2.on("awsgridrowselect", function (evt, ui) {
		var rowIndx = ui.rowIndx,
			data = ui.dataModel.data;
		data[rowIndx][1] = true;
		$gridTree2.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	$gridTree2.on("awsgridrowunselect", function (evt, ui) {
		var rowIndx = ui.rowIndx,
			data = ui.dataModel.data;
		data[rowIndx][1] = false;
		$gridTree2.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	$gridTree2.on("awsgridcellclick", function (evt, ui) {
		var rowIndx = ui.rowIndx,
			colIndx = ui.colIndx,
			column = ui.column,
			dataModel = ui.dataModel,
			data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				$gridTree2.awsGrid("selection", {
					type: 'row',
					method: 'remove',
					rowIndx: rowIndx
				});
			} else {
				$gridTree2.awsGrid("selection", {
					type: 'row',
					method: 'add',
					rowIndx: rowIndx
				});
			}
			evt.stopPropagation();
			return false;
		}
	});
	$gridTree2.on("awsgridquiteditmode", function (evt, ui) {
		if (evt.keyCode != 27 || evt.keyCode != 9) {
			// 保存当前正在编辑的单元格
			$gridTree2.awsGrid("saveEditCell");
		}
	});
	//初始化toolbar
	initAllGridToolbar($("#" + bgId + "-toolbar"), bgId);
	$("#" + bgId + "Add").bind("click", function () {
		var newRowData = {
			title: fieldsInfo[0].label,
			color: ''
		};
		$gridTree2.awsGrid("addRow", newRowData, "bottom");
	});
	$("#" + bgId + "Remove").bind("click", function () {
		var data = $gridTree2.awsGrid("getRows");
		if (data.length < 1) {
			$.simpleAlert(请选择要删除的记录, "info", 2000);
		} else {
			$.confirm({
				title: 提示,
				content: 确定要删除吗 ,
				onConfirm: function () {
					$gridTree2.awsGrid("deleteRows", data);
					$.simpleAlert(删除成功, "ok", 2000);
				}
			});
		}
	});
}

//Ajax 表格
function createFontGrid(bgId) {
	var obj = {
		width: "100%", //宽度设为100%
		sortable: false, //禁止排序
		flexHeight: true,
		wrap: false, //单元格内容超出后内容隐藏显示
		scrollModel: {
			horizontal: false,
			vertical: true
		}, //是否开启水平滚动
		numberCell: false, //是否显示列索引
		bottomVisible: false,
		topVisible: false,
		editable: true,
		hoverMode: 'row',
		selectionModel: {
			type: 'row'
		},
		editModel: {
			type: "cell",
			clicksToEdit: 1,
			saveKey: '13'
		}
	};
	var saveCell = function (ui) {
		var $cell = ui.$cell;
		return $cell.children().val();
	};
	var hiddenflag = false;
	var editable = true;
	if (isReadOnlyAppAuth) {
		hiddenflag = true;
		editable = false;
	}
	//列名设置
	obj.colModel = [{
		title: "",
		dataIndx: 1,
		checkbox: true,
		editable: false,
		resizable: false,
		align: "center",
		sortable: false,
		hidden: hiddenflag,
		width: 30
	}, {
		title: 字段名称,
		dataType: "string",
		width: $("#" + bgId).width() * 0.7 - 60,
		dataIndx: "title",
		resizable: false,
		editable: editable,
		align: "left",
		editor: function (ui) {
			initGridAreaSelect(ui, fieldsInfo);
		},
		getEditCellData: saveCell,
		render: renderFun
	}, {
		title: 字体颜色 + "(" + 格式 + "：#FFFFFF)",
		dataType: "string",
		width: $("#" + bgId).width() * 0.3,
		resizable: false,
		dataIndx: "color",
		editable: editable,
		align: "left",
		editor: function (ui) {
			renderColor(ui, "gridFontColor");
		}
	}, {
		header: 'name',
		hidden: true,
		dataIndex: 'name',
		width: 0
	}];
	var data = gridFontColorData;
	obj.dataModel = {
		data: data
	};
	$grid1 = $("#" + bgId).awsGrid(obj);
	$grid1.on("awsgridrowselect", function (evt, ui) {
		var rowIndx = ui.rowIndx,
			data = ui.dataModel.data;
		data[rowIndx][1] = true;
		$grid1.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	$grid1.on("awsgridrowunselect", function (evt, ui) {
		var rowIndx = ui.rowIndx,
			data = ui.dataModel.data;
		data[rowIndx][1] = false;
		$grid1.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	$grid1.on("awsgridcellclick", function (evt, ui) {
		var rowIndx = ui.rowIndx,
			colIndx = ui.colIndx,
			column = ui.column,
			dataModel = ui.dataModel,
			data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				$grid1.awsGrid("selection", {
					type: 'row',
					method: 'remove',
					rowIndx: rowIndx
				});
			} else {
				$grid1.awsGrid("selection", {
					type: 'row',
					method: 'add',
					rowIndx: rowIndx
				});
			}
			evt.stopPropagation();
			return false;
		}
	});
	$grid1.on("awsgridquiteditmode", function (evt, ui) {
		if (evt.keyCode != 27 || evt.keyCode != 9) {
			// 保存当前正在编辑的单元格
			$grid1.awsGrid("saveEditCell");
		}
	});
	//初始化toolbar
	initAllGridToolbar($("#" + bgId + "-toolbar"), bgId);
	$("#" + bgId + "Add").bind("click", function () {
		var title = "";
		if (fieldsInfo[0]) {
			title = fieldsInfo[0].label;
		}
		var newRowData = {
			title: title,
			color: ''
		};
		$grid1.awsGrid("addRow", newRowData, "bottom");
	});
	$("#" + bgId + "Remove").bind("click", function () {
		var data = $grid1.awsGrid("getRows");
		if (data.length < 1) {
			$.simpleAlert(请选择要删除的记录, "info", 2000);
		} else {
			$.confirm({
				title: 提示,
				content: 确定要删除吗 ,
				onConfirm: function () {
					$grid1.awsGrid("deleteRows", data);
					$.simpleAlert(删除成功, "ok", 2000);
				}
			});
		}
	});
}

var renderFun = function (ui) {
	var rowData = ui.rowData;
	var val = rowData["title"];
	var img = "";
	var iconFontCode = "";
	var iconFontColor = "";
	var text = val;
	for (var i = 0; i < fieldsInfo.length; i++) {
		var item = fieldsInfo[i];
		if (item.id == val) {
			iconFontCode = item.iconFontCode;
			iconFontColor = item.iconFontColor;
			text = item.text;
			break;
		}
	}
	if (iconFontColor == "") {
		iconFontColor = "#0c6e9f";
	}
	if (iconFontCode != "undefined" && iconFontCode != "") {
		img = "<i class=\"awsui-iconfont field-icon\" style='color:" + iconFontColor + "'>" + iconFontCode + "</i>";
	}
	return img + "<span class='field-text'>" + text + "</span>";
}
//Ajax 表格
function createBgGrid(bgId) {
	var obj = {
		width: "100%", //宽度设为100%
		sortable: false, //禁止排序
		flexHeight: true,
		wrap: false, //单元格内容超出后内容隐藏显示
		scrollModel: {
			horizontal: false,
			vertical: true
		}, //是否开启水平滚动
		numberCell: false, //是否显示列索引
		numberCellWidth: 30,
		bottomVisible: false,
		topVisible: false,
		editable: true,
		hoverMode: 'row',
		selectionModel: {
			type: 'row'
		},
		editModel: {
			type: "cell",
			clicksToEdit: 1,
			saveKey: '13'
		}
	};
	var saveCell = function (ui) {
		var $cell = ui.$cell;
		return $cell.children().val();
	};
	//列名设置
	var objColModel2 = [];
	var editable = false;
	if (!isReadOnlyAppAuth) {
		editable = true;
		objColModel2.push({
			title: "",
			dataIndx: 1,
			checkbox: true,
			editable: false,
			resizable: false,
			align: "center",
			sortable: false,
			width: 30
		});
	}
	objColModel2.push({
		title: 字段名称,
		dataType: "string",
		width: $("#" + bgId).width() * 0.7 - 60,
		dataIndx: "title",
		resizable: false,
		align: "left",
		editable: editable,
		editor: function (ui) {
			initGridAreaSelect(ui, fieldsInfo);
		},
		getEditCellData: saveCell,
		render: renderFun
	}, {
		title: 背景颜色 + "(" + 格式 + "：#FFFFFF)",
		dataType: "string",
		align: "left",
		width: $("#" + bgId).width() * 0.3,
		dataIndx: "color",
		resizable: false,
		editable: editable,
		editor: function (ui) {
			renderColor(ui, "gridBgColor");
		}
	}, {
		header: 'name',
		hidden: true,
		dataIndex: 'name',
		width: 0
	});
	obj.colModel = objColModel2;
	var data = gridColColorData;
	obj.dataModel = {
		data: data
	};
	$grid2 = $("#" + bgId).awsGrid(obj);
	$grid2.on("awsgridrowselect", function (evt, ui) {
		var rowIndx = ui.rowIndx,
			data = ui.dataModel.data;
		data[rowIndx][1] = true;
		$grid2.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	$grid2.on("awsgridrowunselect", function (evt, ui) {
		var rowIndx = ui.rowIndx,
			data = ui.dataModel.data;
		data[rowIndx][1] = false;
		$grid2.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	$grid2.on("awsgridcellclick", function (evt, ui) {
		var rowIndx = ui.rowIndx,
			colIndx = ui.colIndx,
			column = ui.column,
			dataModel = ui.dataModel,
			data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				$grid2.awsGrid("selection", {
					type: 'row',
					method: 'remove',
					rowIndx: rowIndx
				});
			} else {
				$grid2.awsGrid("selection", {
					type: 'row',
					method: 'add',
					rowIndx: rowIndx
				});
			}
			evt.stopPropagation();
			return false;
		}
	});
	$grid2.on("awsgridquiteditmode", function (evt, ui) {
		if (evt.keyCode != 27 || evt.keyCode != 9) {
			// 保存当前正在编辑的单元格
			$grid2.awsGrid("saveEditCell");
		}
	});
	//初始化toolbar
	initAllGridToolbar($("#" + bgId + "-toolbar"), bgId);
	$("#" + bgId + "Add").bind("click", function () {
		var title = "";
		if (fieldsInfo[0]) {
			title = fieldsInfo[0].label;
		}
		var newRowData = {
			title: title,
			color: ''
		};
		$grid2.awsGrid("addRow", newRowData, "bottom");
	});
	$("#" + bgId + "Remove").bind("click", function () {
		var data = $grid2.awsGrid("getRows");
		if (data.length < 1) {
			$.simpleAlert(请选择要删除的记录, "info", 2000);
		} else {
			$.confirm({
				title: 提示,
				content: 确定要删除吗 ,
				onConfirm: function () {
					$grid2.awsGrid("deleteRows", data);
					$.simpleAlert(删除成功, "ok", 2000);
				}
			});
		}
	});
}

function initGridAreaSelect(ui, arr) {
	var $cell = ui.$cell,
		data = ui.data,
		rowIndx = ui.rowIndxPage,
		colIndx = ui.colIndx;
	var dataCell = $.trim(data[rowIndx][colIndx]);
	var opt = {
		data: arr
	}
	var $sel = $("<select  style='height:22px;width:100%;outline:none;border:1px solid transparent;'></select>").appendTo($cell);
	$sel.boMetadataSelect(opt);
	$(".select2-selection--single,.select2-selection--multiple ").css("height", "22px");
	$sel.val(dataCell).trigger("change");
}

//render 字体颜色
function renderColor(ui, id) {
	var $cell = ui.$cell,
		data = ui.data,
		rowIndx = ui.rowIndxPage,
		colIndx = ui.colIndx;
	var dataCell = $.trim(data[rowIndx][colIndx]);
	if (dataCell == "") {
		dataCell = "#FFFFFF";
	}
	//
	var $fontColor = $("<input id='" + id + "' style='border:0px;width:89%; height: 23px;' class='iColorPicker' value='" + dataCell + "' >").appendTo($cell);
	if (!isReadOnlyAppAuth) {
		iColorPicker();
		var css = {
			marginTop: 3,
			marginRight: 0,
			marginBottom: 0,
			marginLeft: 3,
			border: 0
		};
		$fontColor.next("a").children("img").css(css);
		var top = $fontColor.offset().top;
		var left = $fontColor.offset().left;
		var height = $fontColor.height();
		var pos = {
			top: top + height + 3,
			left: left,
			display: "none"
		};
		$("#icp_" + id).off("click").on("click", function () {
			iColorShow(id, 'icp_' + id);
			$("#iColorPicker").css(pos);
		});
	}
}

//普通子表
var hasSheetInit = false;
var levels = [
	[一级表头, 1],
	[二级表头, 2],
	[三级表头, 3]
];

function initSheet() {
	if (hasSheetInit) {
		return;
	}
	var saveCell = function (ui) {
		var $cell = ui.$cell;
		return $cell.children().val();
	};
	var obj = {
		width: "100%", //宽度设为100%
		height: 125, //高度设置
		sortable: false, //禁止排序
		wrap: false, //单元格内容超出后内容隐藏显示
		scrollModel: {
			horizontal: false,
			vertical: true
		}, //是否开启水平滚动
		numberCell: false, //是否显示列索引
		numberCellWidth: 30,
		bottomVisible: false,
		topVisible: false,
		editable: true,
		hoverMode: 'row',
		selectionModel: {
			type: 'row'
		},
		editModel: {
			type: "cell",
			clicksToEdit: 1,
			saveKey: '13'
		}
	};
	//列名设置
	obj.colModel = [{
		title: "",
		dataIndx: 1,
		checkbox: true,
		editable: false,
		resizable: false,
		align: "center",
		sortable: false,
		width: 30
	}, {
		title: 表头列名,
		dataType: "string",
		width: 100,
		dataIndx: "name"
	}, {
		title: 表头层级,
		dataType: "string",
		width: 100,
		dataIndx: "level",
		editor: function (ui) {
			initSheetSelect(ui, levels);
		},
		getEditCellData: saveCell
	}, {
		title: 表头所跨列数,
		dataType: "int",
		width: 100,
		dataIndx: "cols"
	}];
	var data = [];
	obj.dataModel = {
		data: data
	};
	$gridSheet = $("#sheet_grid").awsGrid(obj);
	$gridSheet.on("awsgridrowselect", function (evt, ui) {
		var rowIndx = ui.rowIndx,
			data = ui.dataModel.data;
		data[rowIndx][1] = true;
		$gridSheet.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	$gridSheet.on("awsgridrowunselect", function (evt, ui) {
		var rowIndx = ui.rowIndx,
			data = ui.dataModel.data;
		data[rowIndx][1] = false;
		$gridSheet.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	$gridSheet.on("awsgridcellclick", function (evt, ui) {
		var rowIndx = ui.rowIndx,
			colIndx = ui.colIndx,
			column = ui.column,
			dataModel = ui.dataModel,
			data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				$gridSheet.awsGrid("selection", {
					type: 'row',
					method: 'remove',
					rowIndx: rowIndx
				});
			} else {
				$gridSheet.awsGrid("selection", {
					type: 'row',
					method: 'add',
					rowIndx: rowIndx
				});
			}
			evt.stopPropagation();
			return false;
		}
	});
	$gridSheet.on("awsgridquiteditmode", function (evt, ui) {
		if (evt.keyCode != 27 || evt.keyCode != 9) {
			// 保存当前正在编辑的单元格
			$gridSheet.awsGrid("saveEditCell");
		}
	});
	//初始化toolbar
	initGridSheetToolbar($("#sheet_grid_toolbar"));
	$("#add").bind("click", function () {
		var newRowData = {
			name: '',
			level: '1',
			cols: 1
		};
		$gridSheet.awsGrid("addRow", newRowData, "bottom");
	});
	$("#remove").bind("click", function () {
		var data = $gridSheet.awsGrid("getRows");
		if (data.length < 1) {
			$.simpleAlert(请选择要删除的记录, "info", 2000);
		} else {
			$gridSheet.awsGrid("deleteRows", data);
			$.simpleAlert(删除成功, "ok", 2000);
		}
	});
	hasSheetInit = true;
}

//初始化select
function initSheetSelect(ui, arr) {
	var $cell = ui.$cell,
		data = ui.data,
		rowIndx = ui.rowIndxPage,
		colIndx = ui.colIndx;
	var dataCell = $.trim(data[rowIndx][colIndx]);
	var str = "";
	for (var i = 0; i < arr.length; i++) {
		var tempLabel = arr[i][0];
		var tempValue = arr[i][1];
		if (dataCell == tempLabel)
			str += "<option selected value='" + tempValue + "'>" + tempLabel + "</option>";
		else
			str += "<option value='" + tempValue + "'>" + tempLabel + "</option>";
	}
	var $sel = $("<select style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px'>" + str + "</select>").appendTo($cell);
}

var hasTreeGridInit = false;

function initTreeGrid() {
	if (hasTreeGridInit) {
		return;
	}
	createTgFontGrid("tg-font-grid");
	createTgBgGrid("tg-bg-grid");
	hasTreeGridInit = true;
}

var hasGridInit = false;

function initGrid() {
	if (hasGridInit) {
		return;
	}
	createFontGrid("font-grid");
	createBgGrid("bg-grid");
	hasGridInit = true;
}

// 生成代码时的列数据生成代码
function getTdStr(data, totalCol) {
	return "<td class=\"actionsoftSheetHeadColor\" align=center " + (data["cols"] == 1 ? "" : (" colspan = \"" + data["cols"] + "\"")) + ">" + data["name"] + "</td>";
}

function checkDlgWH(dlgWidth, dlgHeight) {
	if (dlgWidth == "") {
		$.simpleAlert(请输入宽度, "info", 2000);
		return false;
	}
	//对话框宽度验证
	if (dlgWidth.indexOf("%") > -1) {
		var tmpW = dlgWidth.substring(0, dlgWidth.indexOf("%"));
		if (isNaN(tmpW)) {
			$.simpleAlert(对话框宽度必须为数字, "info", 2000);
			return false;
		} else {
			if (tmpW < 0) {
				$.simpleAlert(对话框宽度必须大于等于 + "0", "info", 2000);
				return false;
			}
		}
	} else {
		if (isNaN(dlgWidth)) {
			$.simpleAlert(对话框宽度必须为数字, "info", 2000);
			return false;
		} else {
			if (dlgWidth < 0) {
				$.simpleAlert(对话框宽度必须大于等于 + "0", "info", 2000);
				return false;
			}
		}
	}
	//高度验证
	if (dlgHeight == "") {
		$.simpleAlert(请输入对话框高度, "info", 2000);
		return false;
	}
	//高度验证
	if (dlgHeight.indexOf("%") > -1) {
		var tmpH = dlgHeight.substring(0, dlgHeight.indexOf("%"));
		if (isNaN(tmpH)) {
			$.simpleAlert(对话框高度必须为数字, "info", 2000);
			return false;
		} else {
			if (tmpH < 0) {
				$.simpleAlert(对话框高度必须大于等于 + "0", "info", 2000);
				return false;
			}
		}
	} else {
		if (isNaN(dlgHeight)) {
			$.simpleAlert(对话框高度必须为数字, "info", 2000);
			return false;
		} else {
			if (dlgHeight < 0) {
				$.simpleAlert(对话框高度必须大于等于 + "0", "info", 2000);
				return false;
			}
		}
	}
	return true;
}

//校验grid宽度高度
function checkGrid() {
	var gridWidth = $("#width").val();
	var gridHeight = $("#height").val();
	var dlgWidth = $("#dlgWidth").val();
	var dlgHeight = $("#dlgHeight").val();
	var ischeck = checkDlgWH(dlgWidth, dlgHeight);
	if (ischeck == false) {
		return false;
	}
	if ($("#selectType").val() == "common" || $("#selectType").val() == "multicolumn") {//折列子表不判断宽高
		return true;
	}
	if (gridWidth.indexOf("%") > -1) {
		var tmpW = gridWidth.substring(0, gridWidth.indexOf("%"));
		if (isNaN(tmpW)) {
			$.simpleAlert(宽度必须为数字, "info", 2000);
			return false;
		} else {
			if (tmpW < 0) {
				$.simpleAlert(宽度必须大于等于 + "0", "info", 2000);
				return false;
			}
		}
	} else {
		if (gridWidth != "") {
			if (isNaN(gridWidth)) {
				//提示
				$.simpleAlert(宽度必须为数字, "info", 2000);
				$("#width").get(0).focus();
				return false;
			} else {
				if (gridWidth < 0) {
					//提示
					$.simpleAlert(宽度必须大于等于 + "0", "info", 2000);
					$("#width").get(0).focus();
					return false;
				}
			}
		} else {
			$.simpleAlert(请输入宽度, "info", 2000);
			$("#width").get(0).focus();
			return false;
		}
	}
	if (gridHeight.indexOf("%") > -1) {
		var tmpH = gridHeight.substring(0, gridHeight.indexOf("%"));
		if (isNaN(tmpH)) {
			$.simpleAlert(高度必须为数字, "info", 2000);
			return false;
		} else {
			if (tmpH < 0) {
				$.simpleAlert(高度必须大于等于 + "0", "info", 2000);
				return false;
			}
		}
	} else {
		if (gridHeight != "") {
			if (isNaN(gridHeight)) {
				//提示
				$.simpleAlert(高度必须为数字, "info", 2000);
				$("#height").get(0).focus();
				return false;
			} else {
				if (gridHeight < 0) {
					//提示
					$.simpleAlert(高度必须大于等于 + "0", "info", 2000);
					$("#height").get(0).focus();
					return false;
				}
			}
		} else {
			// $.simpleAlert("请输入高度", "info", 2000);
			// $("#height").get(0).focus();
			// return false;
		}
	}
	return true;
}

//校验treegrid宽度高度
function checkTreeGrid() {
	var tgWidth = $("#tg-width").val();
	var tgHeight = $("#tg-height").val();
	if (tgWidth.indexOf("%") > -1) {
		var tmpW = tgWidth.substring(0, tgWidth.indexOf("%"));
		if (isNaN(tmpW)) {
			$.simpleAlert(宽度必须为数字, "info", 2000);
			return false;
		} else {
			if (tmpW < 0) {
				$.simpleAlert(宽度必须大于等于 + "0", "info", 2000);
				return false;
			}
		}
	} else {
		if (tgWidth != "") {
			if (isNaN(tgWidth)) {
				//提示
				$.simpleAlert(宽度必须为数字, "info", 2000);
				$("#tg-width").get(0).focus();
				return false;
			} else {
				if (tgWidth < 0) {
					//提示
					$.simpleAlert(宽度必须大于等于 + "0", "info", 2000);
					$("#tg-width").get(0).focus();
					return false;
				}
			}
		} else {
			$.simpleAlert(请输入宽度, "info", 2000);
			$("#tg-width").get(0).focus();
			return false;
		}
	}
	if (tgHeight.indexOf("%") > -1) {
		var tmpH = tgHeight.substring(0, tgHeight.indexOf("%"));
		if (isNaN(tmpH)) {
			$.simpleAlert(高度必须为数字, "info", 2000);
			return false;
		} else {
			if (tmpH < 0) {
				$.simpleAlert(高度必须大于等于 + "0", "info", 2000);
				return false;
			}
		}
	} else {
		if (tgHeight != "") {
			if (isNaN(tgHeight)) {
				//提示
				$.simpleAlert(高度必须为数字, "info", 2000);
				$("#tg-height").get(0).focus();
				return false;
			} else {
				if (tgHeight < 0) {
					//提示
					$.simpleAlert(高度必须大于等于 + "0", "info", 2000);
					$("#tg-height").get(0).focus();
					return false;
				}
			}
		} else {
			$.simpleAlert(请输入高度, "info", 2000);
			$("#tg-height").get(0).focus();
			return false;
		}
	}
	return true;
}

//得到一条记录的html代码
function getFiledHtml(index) {
	var no = $("div[name='filed']").length;
	var html = "";
	html += "<div id='filed_" + index + "' class='filedItem' name='filed'>";
	html += "<div name='rowTitle' class='rowTitle'>" + 每行内第 + (no + 1) + 行 + "</div>"; //" + (index + 1) + "
	html += "<div class='rowField' id='expval_0'>";
	html += "	<input id='f_" + index + "' />";
	html += "</div>";
	html += "<div class='rowDel'>";
	if (!isReadOnlyAppAuth) {
		html += "	<a id='span_0' style='cursor:pointer;' onclick='removeField(\"filed_" + index + "\");'>x</a>";
	}
	html += "</div>";
	html += "</div>";
	$("div[name='rowTitle']").each(function (i) {
		$(this).html(每行内第 + (i + 1) + 行);
	});
	return html;
}

//加载的时候生成html代码
function getfoldingLineList(json) {
	var rows = json.rowSetting;
	for (var i = 0; i < rows.length; i++) {
		var item = rows[i];
		var v = item.row;
		v = v.replaceAll("\\|", ",");
		addFiled(i, v);
	}
	;
}

//渲染指定记录
function getFiledCombox(index, val) {
	// $("#f_" + index).combobox({
	// 	multiple: true,
	// 	width: 567,
	// 	height: 27,
	// 	source: fieldsInfo,
	// 	seperator: ",",
	// 	selectVal: val,
	// 	editable: false
	// });
	var opt = {
		multiple: true,
		width: 567,
		seperator: ",",
		height: 27,
		editable: false,
		data: fieldsInfo,
		defaultValue: val
		
	}
	$("#f_" + index).boMetadataSelect(opt);
	// $("#f_" + index).val(val).trigger("change");
}

//折列子表添加字段
function addFiled(index, val) {
	var filedHtml = "";
	var index = "row_" + randomString(32);
	filedHtml = getFiledHtml(index);
	$("#fileds").append($(filedHtml));
	if (val == undefined) {
		val = "";
	}
	//渲染元素
	getFiledCombox(index, val);
	// $("#f_" + index).combobox("option", "value", val);
}

function randomString(len) {
	len = len || 32;
	var $chars = "ABC1DEFGH2IJK3LMNOQP4RSTU5VWXYZab6cdef8ghij7kmlnopq9rest0uvwxyz";
	var maxPos = $chars.length;
	var pwd = '';
	for (i = 0; i < len; i++) {
		pwd += $chars.charAt(Math.floor(Math.random() * maxPos));
	}
	return pwd;
}

//根据val返回label
function getFieldLabels(vals) {
	var labe = "";
	if (vals.indexOf(",") > -1) {
		var valArray = vals.split(",");
		for (var i = 0; i < valArray.length; i++) {
			var va = valArray[i];
			var label = getFieldLabel(va);
			if (i == 0) {
				labe += label;
			} else {
				labe += "," + label;
			}
		}
	} else {
		var label = getFieldLabel(vals);
		labe = label;
	}
	return labe;
}

//获取指定value的label
function getFieldLabel(v) {
	for (var i = 0; i < fieldsInfo.length; i++) {
		var item = fieldsInfo[i];
		var label = item.label;
		var val = item.value;
		if (val == v) {
			return label;
		}
	}
	return "";
}

//移除元素
function removeField(id) {
	$.confirm({
		title: 提示,
		content: 确定要删除吗 ,
		onConfirm: function () {
			$("#" + id).remove();
			$("div[name='rowTitle']").each(function (i) {
				$(this).html(每行内第 + (i + 1) + 行);
			});
		},
		onCancel: function () {
		}
	});
}

//控制显示模板还是显示字段
function changeSelect() {
	var val = $("#configType").val();
	if (val == "1") {
		$("#filedsTr").hide();
		$("#template").width($("#configType").width() - 9);
		$("#templateTr").show();
	} else {
		$("#filedsTr").show();
		$("#templateTr").hide();
	}
}

/**
 *初始化css模板
 */
function initCssTemplate() {
	var area = $("#cssArea");
	if (code == "") {
		$("#cssArea").val(defaultCssCode);
	} else {
		$("#cssArea").val(unescape(code));
	}
	if (cssEditor == undefined) {
		cssEditor = CodeMirror.fromTextArea(document.getElementById("cssArea"), {
			lineNumbers: true,
			mode: "text/css",
			matchBrackets: true,
			theme: "eclipse"
		});
	}
	var css = {
		borderColor: "#ccc",
		borderStyle: "solid",
		borderWidth: 1
	};
	var w = $("#configType").width();
	$(".CodeMirror").height(460);
	$(".CodeMirror").width(w);
	$(".CodeMirror").css(css);
	$(".cm-s-eclipse").height($(".CodeMirror").height());
	$(".CodeMirror-scrollbar").height($(".CodeMirror").height());
}

String.prototype.replaceAll = function (reallyDo, replaceWith, ignoreCase) {
	if (!RegExp.prototype.isPrototypeOf(reallyDo)) {
		return this.replace(new RegExp(reallyDo, (ignoreCase ? "gi" : "g")), replaceWith);
	} else {
		return this.replace(reallyDo, replaceWith);
	}
};
// 多级表头
function openMultiHeader() {
	var pwin = parent.parent;
	var buttons = [];
	if (!isReadOnlyAppAuth) {
		buttons.push({
			text: 确定,
			cls: "green",
			handler: function () {
				var win = pwin.$("#id-awsui-win-frm-2013-frmMULTIHEADERDialog")[0].contentWindow;
				var obj = win.saveMultiHeader();
				if (obj != false) {
					multiheader = escape(JSON.stringify(win.saveMultiHeader()));
					pwin.FrmDialog.close("MULTIHEADERDialog");
				}
			}
		});

	if(multiheader != ""){
		buttons.push({
			text: 清除,
			cls: "red",
			handler: function () {
				multiheader = null;
				pwin.FrmDialog.close("MULTIHEADERDialog");
			}
		});
	}
	}
	buttons.push({
		text: 关闭,
		handler: function () {
			pwin.FrmDialog.close("MULTIHEADERDialog");
		}
	});
	pwin.FrmDialog.open({
		width: pwin.document.documentElement.clientWidth * 0.718,
		height: pwin.document.documentElement.clientHeight - 60,
		buttons: buttons,
		title: 多级表头,
		url: './w',
		data: {
			cmd : 'CONSOLE_M_FORM_DESIGN_MULTIHEADER_OPEN',
			sid: sessionId,
			multiheader: multiheader ? multiheader : "",
			fieldsInfo: escape(JSON.stringify(fieldsInfo))
		},
		id: "MULTIHEADERDialog"
	});
	//$("#id-awsui-win-frm-2013-frmMULTIHEADERDialog").height("calc(100% - 4px)");
}