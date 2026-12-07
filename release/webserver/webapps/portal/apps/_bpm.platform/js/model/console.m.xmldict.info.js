/**
 * add by zhangmeng
 * 2014-05-10
 * @type
 */
var $mappingGrid;
var $grid;
var $queryGrid;
$(document).ready(function () {
	if (window.isDingDingDaRuntime) {
		$("#sqlTbody").find("strong").append("<strong style='color:red'>  " + 仅支持查询当前应用及关联应用的BO表 + "</strong>");
	}
	if (config.type) {
		$("#totalCol").val(config.totalCol);
		$("#nowPageCol").val(config.nowPageCol);
		$("#dictLineCol").val(config.dictLineCol);
		$("#jsonRoot").val(config.jsonRoot);
		try {
			if (config.URLParams) {
				$("#URLParams").val(JSON.stringify(config.URLParams));
			}
		} catch (e) {
		}
		$("#sqlTbody").hide();
		$("#dictFromTableTR").hide();
		$("#httpDom1").show();
		$("#httpDom2").show();
		$("#httpDom3").show();
		if($("#type").val() == "createCD"){
			$("#cdInfo").show();
		}
	}
	if (isSaveFormVisible == '') {
		$('#saveFormSpan').append('<br>');
	}
	var options = {
		left: {
			target: "#left",
			closable: false,
			width: "200px"
		},
		right: {
			target: "#right"
		}
	};
	$(window).layout(options);
	dictionaryMain.liclick();
	$('#left ul li:first').trigger('click');
	initMappingGrid();
	$("#chooseTargetTable").appendTo($(".ui-grid-toolbar"));
	// $("#dictSqllocalValue").atFormula({
	// 	sid: frmMain.sid.value
	// });
	var contextData = {};
	if (parent.dictFormulaTableData == 'dictFormulaTableData') {
		contextData.data = ["*"]
	} else {
		contextData.data = ["APP"];
	}
	contextData.appId = hisAppId;
	
	var options = {
		height: 100,
		sid: frmMain.sid.value,
		defaultValue: $("#jsBefore").val(),
		contextData: contextData,
		id: "jsBefore"
	}
	$("#jsBefore").awsFormula(options);
	var jsAfterOption = options;
	jsAfterOption.id = "jsAfter";
	jsAfterOption.defaultValue = $("#jsAfter").val();
	$("#jsAfter").awsFormula(jsAfterOption);
	// $("#jsBefore").atFormula({
	// 	sid: frmMain.sid.value
	// });
	// $("#jsAfter").atFormula({
	// 	sid: frmMain.sid.value
	// });
	$("#ccprofile").select2({});
	$("#isWrap").check("option", "checked", isWarp);
	$("#isSaveForm").check("option", "checked", isSaveForm);
	$("#isCheckNotNull").check("option", "checked", isCheckNotNull);
	$("#isShowChoose").check("option", "checked", isShowChoose);
	if (isCheckNotNull || isCheckNotNull == 'true') {
		isAftersaveAlert = false;
	}
	$("#isAftersaveAlert").check("option", "checked", isAftersaveAlert);
	$("#isCheckNotNull").on("ifClicked", function () {
		if (!$(this).prop("checked")) {
			$("#isAftersaveAlert").check("uncheck");
		}
	});
	$("#isAftersaveAlert").on("ifClicked", function () {
		if (!$(this).prop("checked")) {
			$("#isCheckNotNull").check("uncheck");
		}
	});
	var isHidden = parent.$("#isHiddenDataSource").val();
	if (isHidden == "true") {
		$("#chooseTargetTable").hide();
	} else {
		$("#chooseTargetTable").show();
	}
	// 初始化列表
	$("#dictAdministrator").width(jQuery('#createUserText').parent().parent().width() - $('#createUserText').width());
	$("#dictAdministrator").css("margin-left", "-4px");
	$("#dictMangeRole").width(jQuery('#createUserText').parent().parent().width() + 4);
	$("#dictMangeRole").css("margin-top", "4px");
	$("#createUserText").next().css("border-left", "none");
	$("#selfl").select2();
	$("#selBoDefId").select2({
		placeholder: 请选择目标数据表,
		matcher: select2MatchCustom
	});
	$("#selBoDefId").val(null).trigger("change.select2");
	$("#category").select2({
		placeholder: 模型分类
	});
	$("#category").val(null).trigger("change.select2");
	$("#dataView").select2({
		placeholder: 请选择目标数据窗口,
		matcher: select2MatchCustom
	});
	$("#dataView").val(null).trigger("change.select2");
});

/**
 * 获取目标数据源表字段
 * @param {} val
 */
function getTargetField(val) {
	if (val.value == '') {
		targetNameCombox = null;
		return false;
		//$.simpleAlert( "请选择目标数据表", "info",1000, {model : true});
	} else {
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "JSON",
			data: {
				sid: frmMain.sid.value,
				cmd: "CONSOLE_M_TREEDICT_TARGETFIELDS",
				boId: val.value
			},
			success: function (r) {
				targetNameCombox = r.fields; //r.data.
				//alert($(val).prop("selected").text());
				$("#target").val($(val).find("option:selected").text());
			}
		});
	}
}

/**
 * 获取DW目标数据源表字段
 * @param {} val
 */
function getDWTargetField(val) {
	if (val.value == '') {
		targetNameCombox = null;
		return false;
		//$.simpleAlert( "请选择目标数据表", "info",1000, {model : true});
	} else {
		targetNameCombox = DWSearcherfields[val.value];
		$("#target").val($(val).find("option:selected").text());
	}
}

var dictionaryMain = {
	liclick: function () {
		$("ul li").click(function (event, obj, t) {
			var li = $(this);
			if (obj) {
				li = obj;
			}
			li.addClass('active').siblings().removeClass('active');
			$("ul li div").each(function () {
				$(this).html("");
			});
			$("#" + li.attr("did")).html("<img src='../commons/img/forward_16.png'></img>");
			var did = li.attr("did");
			var managedInfo = $("#managedInfo").html();
			var dictTitleWidth = $("#dictTitle").width();
			if (did == 'relationMapping') {
				var val = $("#selBoDefId").val();
				if ((val == null || val == "") && parent.createType != "createCD") {
					val = parent.$("#boId").val();
					if (val != '') {
						$("#selBoDefId").val(val);
						var selectValue = $("#selBoDefId").find("option:selected").text();
						if (selectValue != '' && selectValue != undefined) {
							$("#selBoDefId").parent().find(".awsui-select-text").html(selectValue);
						}
						//awsui-select-text
					}
				}
				if ((val == null || val == "") && parent.createType == "createCD") {
					val = $("#target").val();
				}
				awsui.ajax.request({
					type: "POST",
					url: "./jd",
					dataType: "JSON",
					async: false,
					data: {
						sid: frmMain.sid.value,
						cmd: "CONSOLE_M_TREEDICT_TARGETFIELDS",
						boId: val
					},
					success: function (r) {
						targetNameCombox = r.fields; //r.data.
					}
				});
				//调用保存
				var xmlName = parent.$("#dictName").val();
				parent.dictionaryManager.save(xmlName, false, function (r) {
					sourceNameCombox = eval(r.sourceNameCombox);
					try{
						sourceTitleCombox = eval(r.sourceTitleJSONData); //57551
					}catch (e) {
						
					}
					
					sql = r.sql;
					$("#map").show();
					if (!$mappingGrid.firstLoad) {
						$mappingGrid.awsGrid("refresh");
						$mappingGrid.firstLoad = true;
					}
					$("#baseInfo").css("display", "none");
					$(window).trigger("resize.layout");
				}, "saveBySwitch");
			} else {
				if ($mappingGrid) {
					$mappingGrid.awsGrid("quitEditMode");
				}
				$("#map").hide();
				$("#baseInfo").show();
				$("#dictTitle").width(dictTitleWidth); // 58038 网格字典 标题显示
				$("#managedInfo").html("").html(managedInfo);
			}
		});
		$(window).trigger("resize.layout");
	}
};

function sqlChange() {
	var newSql = $("#dictSqllocalValue").val();
	var dictEsitor = $("#dictSqllocalValue").awsfullsql();
	if (isReadOnlyAppAuth) {
		dictEsitor.setOption("readOnly", true);
	}
	if (sql != newSql) {
		return false;
	}
	return true;
}

/***
 * 初始化关系映射grid
 */
function initMappingGrid() {
	var windowWidth = $(window).width() - 30;
	var flag = sqlChange();
	if (!flag) {
		awsui.MessageBox.confirm(提示, 查询语句已更改是否保存后在修改关系映射, function () {
			var xmlName = parent.document.getElementById("dictName").value;
			parent.dictionaryManager.save(xmlName);
			return false;
		})
	}
	var obj = {
		width: $(document).width() - $("#left").width() + 6,
		sortable: true, //禁止排序
		wrap: false, //单元格内容超出后内容隐藏显示
		scrollModel: {
			horizontal: true
		}, //是否开启水平滚动
		numberCellWidth: 30,
		bottomVisible: false,
		topVisible: false,
		editable: true,
		hoverMode: 'row',
		height: $("#left").height() - 2,
		rowDrag: true, //行拖拽
		selectionModel: {
			type: 'row'
		},
		editModel: {
			type: "cell",
			clicksToEdit: 1,
			saveKey: '13'
		}
	};
	var toolbarItems = [];
	var objColModel = [];
	var gridDisabled = "";
	var editableFlag = true;
	var editTarget = true;
	if (!isReadOnlyAppAuth) {
		objColModel.push({
			title: "",
			dataIndx: 1,
			checkbox: true,
			cls: 'awsui-checkbox',
			id: "ck_parent",
			resizable: false,
			align: "center",
			editable: false,
			sortable: false,
			width: 30
		});
		toolbarItems.push({
			type: "button",
			cls: "blue",
			style: "margin:1px 8px 0px 0px;",
			label: 新增,
			group: "ad",
			render: function (dom) {
				mappingHandleAdd();
			}
		}, {
			type: "button",
			cls: "red",
			group: "ad",
			style: "margin:1px 8px 0px 0px;",
			label: 删除,
			render: function (dom) {
				mappingHandleDelete();
			}
		});
	} else {
		gridDisabled = "disabled";
		editableFlag = false;
		editTarget = false;
	}
	obj.toolbar = {
		cls: "ui-grid-toolbar",
		items: toolbarItems
	}
	var saveCell = function (ui) {
		var $cell = ui.$cell;
		/*	data = ui.data,
			rowIndx = ui.rowIndxPage,
			colIndx = ui.colIndx;
		var dataIndex = ui.dataIndx;
		if(dataIndex == "UINameType" && $cell.children().val() == ""){
			return $cell.children().val("文本");
		}else {
			return $cell.children().val();
		}*/
		return $cell.children().val();
	}
	var saveCell2 = function (ui) {
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, dataIndx = ui.dataIndx;
		var rowid = data[rowIndx]["ID"];
		if (rowid != "0") {
			var cellData = data[rowIndx][dataIndx];
			return cellData;
		}
		var rval = $cell.children().val();
		return rval;
	}
	//列名设置
	objColModel.push({
		title: 源字段名称 + "(<span style='color:red'>*</span>)",
		width: windowWidth / 10,
		dataType: "string",
		dataIndx: "name",
		sortable: false,
		editable: editableFlag,
		editor: function (ui) {
			var $cell = ui.$cell,
				data = ui.data,
				rowIndx = ui.rowIndxPage,
				colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			var record = $mappingGrid.awsGrid("getRowData", rowIndx);
			$cell.append("<input " + gridDisabled + " style='width:100%;height:19px;border:0px;outline:none;' type='text' id='sourceName' value='" + dataCell + "'>");
			if (!isReadOnlyAppAuth) {
				$("#sourceName").combobox({
					editable: true,
					width: '100%',
					height: 23,
					listHeight: 180,
					listWidth: $cell.width(),
					source: sourceNameCombox,
					select: function (e, q) {
						for (var m = 0; m < sourceTitleCombox.length; m++) {
							var title = sourceTitleCombox[m][0];
							if (q.value == title) {
								record["title"] = sourceTitleCombox[m][1];
								$mappingGrid.awsGrid("setEditData", record);
								$mappingGrid.awsGrid("refreshCell", {
									rowIndx: rowIndx,
									dataIndx: "title"
								});
								break;
							}
						}
					}
				});
			}
		},
		getEditCellData: function (ui) {
			var $cell = ui.$cell;
			var val = "";
			if ($("#sourceName").val() == "") {
				val = $cell.children().find("input[type=text]").val();
			} else {
				val = $("#sourceName").val();
			}
			return val;
		}
	}, {
		title: 目标字段名称,
		width: windowWidth / 10,
		dataType: "string",
		sortable: false,
		dataIndx: "targetName",
		editable: editTarget,
		editor: function (ui) {
			var $cell = ui.$cell,
				data = ui.data,
				rowIndx = ui.rowIndxPage,
				colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			$cell.append("<input " + gridDisabled + " style='width:100%;height:19px;border:0px;outline:none;' type='text' id='targetName' value='" + dataCell + "'>");
			if (!isReadOnlyAppAuth) {
				$("#targetName").combobox({
					editable: editTarget,
					width: '100%',
					height: 23,
					listHeight: 180,
					listWidth: $cell.width(),
					select: function (d) {
						if (d.selectVal != null) {
							var val = d.selectVal[0];
							var fields = eval(targetNameCombox);
							for (var i = 0, size = fields.length; i < size; i++) {
								var f = fields[i];
								if (f.value == val && f.isFile) {
									$.simpleAlert(已选择附件类型字段暂时仅支持单表查询请确保查询语句为单表查询并且为BO数据源, "info", 5000);
									break;
								}
							}
						}
					},
					source: eval(targetNameCombox)
				});
			}
		},
		getEditCellData: function (ui) {
			var $cell = ui.$cell,
				rowData = ui.data[ui.rowIndxPage];
			var oldvalue = rowData["targetName"];
			var value = "";
			if (targetNameCombox != undefined && targetNameCombox.length == 0) {
				return $cell.children().find("input[type=text]").val();
			} else if (targetNameCombox != null) {
				value = $("#targetName").val();
				var dwid = "";
				for (var i = 0, size = targetNameCombox.length; i < size; i++) {
					var t = targetNameCombox[i];
					if (t.value != value) {
						continue;
					}
					var dwid = t.dwid;
					break;
				}
				rowData["DWID"] = dwid;
				$mappingGrid.awsGrid("setEditData", rowData);
				$mappingGrid.awsGrid("refreshCell", {
					rowIndx: ui.rowIndxPage,
					dataIndx: "DWID"
				});
				if (dwid != "") {
					var ss = value.split("~");
					value = ss[0];
				}
			}else {
				return $cell.children().find("input[type=text]").val();
			}
			//return value != "" ? value : oldvalue;
			return value;
		}
	}, {
		title: 源字段类型 + "(<span style='color:red'>*</span>)",
		width: windowWidth / 10,
		dataType: "string",
		dataIndx: "nameType",
		sortable: false,
		editable: editableFlag,
		editor: function (ui) {
			initSelect(ui, [文本, 数值, 日期]);
		},
		getEditCellData: saveCell
	}, //新增搜索UI列开始
		{
			title: UI类型 + "(<span style='color:red'>*</span>)",
			width: windowWidth / 20,
			dataType: "string",
			dataIndx: "UICOMPONET",
			editable: editableFlag,
			sortable: false,
			editor: function (ui) {
				var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
				var dataCell = $.trim(data[rowIndx][colIndx]);
				var str = "";
				for (var i = 0; i < uiComponent.length; i++) {
					var uiComponentArray = uiComponent[i];
					str += "<option value='" + uiComponentArray[0] + "' " + (uiComponentArray[0] == dataCell ? 'selected' : '') + ">" + uiComponentArray[1] + "</option>";
				}
				var $sel = $("<select onblur='blurselectgrid()' style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px' onchange=\"setUIComponentValueNullUI(" + rowIndx + ",'" + colIndx + "',this.value)\">" + str + "</select>").appendTo($cell);
			},
			render: function (ui) {
				var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx], rowIndx = ui.rowIndx;
				
				$mappingGrid.awsGrid("refreshCell", {
					rowIndx: rowIndx,
					dataIndx: 'UIREFCFG'
				});
				for (var i = 0; i < uiComponent.length; i++) {
					var uiComponentArray = uiComponent[i];
					if (uiComponentArray[0] == cellData) {
						return uiComponentArray[1];
					}
				}
				return cellData;
			},
			getEditCellData:  saveCell
		},
		{
			title: 参考值,
			width: 106,
			dataType: "string",
			align: "center",
			dataIndx: "UIREF",
			hidden: true
		},
		
		{
			title: 参考值配置,
			width: 84,
			dataType: "string",
			align: "center",
			dataIndx: "UIREFCFG",
			editable: false,
			render: function (ui) {
				var rowData = ui.rowData, dataIndx = ui.dataIndx, rowIndx = ui.rowIndx;
				var showbutton = "";
				var uicomponet = rowData['UICOMPONET'];
				var uiref = rowData['UIREF'];
				if (uicomponet == "文本" || uicomponet == "日期" || uicomponet == "日期时间" || uicomponet == "时间") {
					showbutton = "<input  class= 'button small' type='button' disabled='disabled' value='" + 配置 + "' style='color:gray;cursor:default'>";
				} else {
					var textshow = 配置;
					if (uiref != "") {
						textshow = 修改;
					}
					showbutton = "<input  class= 'button small' type='button' value='" + textshow + "' onclick='uiComponentConfig(" + rowIndx + ");'>";
				}
				return showbutton;
			}
		},
		//新增搜索UI列结束
		
		{
		title: 列标题 + "(<span style='color:red'>*</span>)",
		width: windowWidth / 20,
		dataType: "string",
		sortable: false,
		dataIndx: "title",
			editable: editableFlag,
		editor: function (ui) {
			var $cell = ui.$cell,
				data = ui.data,
				rowIndx = ui.rowIndxPage,
				colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			var $sel = $("<input maxlength=50  tabindx='0' class='aws-grid-editor-default'  style='margin-top:1px !important;;height:20px;' value=" + dataCell + ">").appendTo($cell);
		}
	}, {
		title: 列宽度,
		width: windowWidth / 10,
		dataType: "string",
		dataIndx: "width",
		align: "center",
		editable: editableFlag,
		sortable: false,
		editor: function (ui) {
			var $cell = ui.$cell,
				data = ui.data,
				rowIndx = ui.rowIndxPage,
				colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			var $sel = $("<input maxlength=4  tabindx='0' class='aws-grid-editor-default'  style='margin-top:1px !important;;height:20px;' value=" + dataCell + ">").appendTo($cell);
		}
	}, {
		title: 是否隐藏,
		dataIndx: "isHidden",
		checkbox: false,
		dataType: "bool",
		sortable: false,
		editable: false,
		align: "center",
		width: windowWidth / 20,
		render: function (ui) {
			var rowData = ui.rowData,
				dataIndx = ui.dataIndx;
			var val = rowData[dataIndx];
			str = "";
			val = eval("(" + val + ")");
			if (val) {
				str = "checked='checked'";
			}
			return "<input " + gridDisabled + " id='hk_" + ui.rowIndx + "' type='checkbox' " + str + " onclick=changeCheckValue(this," + ui.rowIndx + ",'" + dataIndx + "') />";
		}
	}, {
		title: 模糊查询,
		dataIndx: "isFilter",
		checkbox: false,
		align: "center",
		editable: false,
		sortable: false,
		width: windowWidth / 20,
		render: function (ui) {
			var $cell = ui.$cell,
				rowData = ui.rowData,
				dataIndx = ui.dataIndx;
			var val = rowData[dataIndx];
			val = eval("(" + val + ")")
			str = "";
			if (val) {
				str = "checked='checked'";
			}
			var nameTypeVal = rowData['nameType'];
			var returnVal = "<input " + gridDisabled + " id='ck_" + ui.rowIndx + "' " + str + " type='checkbox' onclick=changeCheckValue(this," + ui.rowIndx + ",'" + dataIndx + "') />";
			if (nameTypeVal == 数值 || nameTypeVal == 日期) {
				str = "";
				returnVal = "<div style='display:none;'><input id='ck_" + ui.rowIndx + "' " + str + " type='checkbox' onclick=changeCheckValue(this," + ui.rowIndx + ",'" + dataIndx + "') /></div>";
			}
			return returnVal;
		}
	},
		///////////////
		{
			title: 精确查询,
			dataIndx: "exact",
			checkbox: false,
			align: "center",
			editable: false,
			sortable: false,
			width: windowWidth / 20,
			render: function (ui) {
				var $cell = ui.$cell,
					rowData = ui.rowData,
					dataIndx = ui.dataIndx;
				var val = rowData[dataIndx];
				val = eval("(" + val + ")")
				str = "";
				if (val) {
					str = "checked='checked'";
				}
				var nameTypeVal = rowData['nameType'];
				var returnVal = "<input " + gridDisabled + " id='ex_" + ui.rowIndx + "' " + str + " type='checkbox' onclick=changeCheckValue(this," + ui.rowIndx + ",'" + dataIndx + "') />";
				/*if (nameTypeVal == 数值 || nameTypeVal == 日期) {
					str = "";
					returnVal = "<div style='display:none;'><input id='ck_" + ui.rowIndx + "' " + str + " type='checkbox' onclick=changeCheckValue(this," + ui.rowIndx + ",'" + dataIndx + "') /></div>";
				}*/
				return returnVal;
			}
		},
		{
		title: DW查询列标识仅在DW查询有效,
		width: 280,
		dataType: "string",
		dataIndx: "DWID",
		align: "center",
		editable: editableFlag,
		sortable: false,
		editor: function (ui) {
			var $cell = ui.$cell,
				data = ui.data,
				rowIndx = ui.rowIndxPage,
				colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			var $sel = $("<input maxlength=36  tabindx='0' class='aws-grid-editor-default'  style='margin-top:1px !important;;height:20px;' value=" + dataCell + ">").appendTo($cell);
		},
		getEditCellData: saveCell
	});
	obj.colModel = objColModel;
	obj.dataModel = {
		location: "remote",
		sorting: "remote",
		dataType: "JSON",
		method: "GET",
		getUrl: function () {
			return {
				url: "./jd",
				data: "sid=" + document.getElementById('sid').value + "&cmd=CONSOLE_M_XMLDICT_EDIT_FIELD_JSON&dictName=" + document.getElementById('dictName').value + "&appId=" + document.getElementById('appId').value + "&type=" + document.getElementById('type').value
			};
		},
		getData: function (jsonData) {
			return {
				data: jsonData
			};
		}
	};
	$mappingGrid = $("#mapping").awsGrid(obj);
	//行拖拽操作
	$mappingGrid.awsGrid("option", "rowDragCallback", function (source, target) {
		return true;
	});
	$mappingGrid.awsGrid("option", "rowDragSuccessCallback", function (source, target) {
	});
	$(".awsui-select-text").css({"line-height": "19px !important"});
	$(".awsui-select-text").parent().css({"padding-left": "0px"});
	//初始化toolbar
	$mappingGrid.on("awsgridrowselect", function (evt, ui) {
		var rowIndx = ui.rowIndx,
			data = ui.dataModel.data;
		if (data.length < 1) {
			return;
		}
		try {
			data[rowIndx][1] = true;
		} catch (e) {
			data[rowIndx] = true;
		}
		$mappingGrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	$mappingGrid.on("awsgridrowunselect", function (evt, ui) {
		var rowIndx = ui.rowIndx,
			data = ui.dataModel.data;
		if (data.length < 1) {
			return;
		}
		try {
			data[rowIndx][1] = false;
		} catch (e) {
			data[rowIndx] = false;
		}
		data[rowIndx][1] = false;
		$mappingGrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	$mappingGrid.on("awsgridcellclick", function (evt, ui) {
		var rowIndx = ui.rowIndx,
			colIndx = ui.colIndx,
			column = ui.column,
			dataModel = ui.dataModel,
			data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				$mappingGrid.awsGrid("selection", {
					type: 'row',
					method: 'remove',
					rowIndx: rowIndx
				});
			} else {
				$mappingGrid.awsGrid("selection", {
					type: 'row',
					method: 'add',
					rowIndx: rowIndx
				});
			}
			evt.stopPropagation();
			return false;
		}
	});
	$mappingGrid.on("awsgridquiteditmode", function (evt, ui) {
		if (evt.keyCode != 27 || evt.keyCode != 9) {
			// 保存当前正在编辑的单元格
			$mappingGrid.awsGrid("saveEditCell");
		}
	});
}

function changeCheckValue(obj, rowIndex, dataIndx) {
	var rowData = $mappingGrid.awsGrid("getRowData", rowIndex);
	if ($(obj).is(":checked")) {
		if(dataIndx == "exact"){
			rowData[dataIndx] = true;
			rowData['isFilter'] = false;
			//查找所有的精确查询个数
			$("#ck_"+rowIndex).check("uncheck");
			$("#ex_"+rowIndex).check("check");
			var exCheckNum =0;
			var hasFilter = false;
			$mappingGrid.find(".aws-grid-inner .aws-grid-table .aws-grid-row").find('input[id^="ck_"]').each(function (i,item) {
				if($(item).is(":checked")){
					hasFilter = true;
					return ;
				}
			});
			$mappingGrid.find(".aws-grid-inner .aws-grid-table .aws-grid-row").find('input[id^="ex_"]').each(function (i,item) {
				if($(item).is(":checked")){
					exCheckNum+=1;
				}
				if(exCheckNum > 3){
					return;
				}
			});
			if(hasFilter && exCheckNum > 2){
				$("#ex_"+rowIndex).check("uncheck");
				$("#ex_"+rowIndex).removeAttr('checked');
				rowData[dataIndx] = false;
				$mappingGrid.awsGrid("setEditData", rowData);
				$.simpleAlert("已选择模糊搜索时,精确搜索只能选2个", "info", 2000);
				return false;
			}else if(!hasFilter && exCheckNum > 3){
				$("#ex_"+rowIndex).check("uncheck");
				$("#ex_"+rowIndex).removeAttr('checked');
				rowData[dataIndx] = false;
				$mappingGrid.awsGrid("setEditData", rowData);
				$.simpleAlert("未选择模糊搜索时,精确搜索只能选3个", "info", 2000);
				return false;
			}
			
		}
		if(dataIndx == "isFilter"){
			rowData[dataIndx] = true;
			rowData['exact'] = false;
			//查找所有的精确查询个数
			$("#ck_"+rowIndex).check("check");
			$("#ex_"+rowIndex).check("uncheck");
			var exCheckNum =0;
			var hasFilter = false;
			$mappingGrid.find(".aws-grid-inner .aws-grid-table .aws-grid-row").find('input[id^="ck_"]').each(function (i,item) {
				if($(item).is(":checked")){
					hasFilter = true;
					return ;
				}
			});
			$mappingGrid.find(".aws-grid-inner .aws-grid-table .aws-grid-row").find('input[id^="ex_"]').each(function (i,item) {
				if($(item).is(":checked")){
					exCheckNum+=1;
				}
				if(exCheckNum > 3){
					return;
				}
			});
			if(hasFilter && exCheckNum > 2){
				$("#ex_"+rowIndex).check("uncheck");
				$("#ex_"+rowIndex).removeAttr('checked');
				$("#ck_"+rowIndex).check("uncheck");
				$("#ck_"+rowIndex).removeAttr('checked');
				rowData[dataIndx] = false;
				$mappingGrid.awsGrid("setEditData", rowData);
				$.simpleAlert("已选择3个精确搜索时，不能选择模糊搜索", "info", 2000);
				return false;
			}else if(!hasFilter && exCheckNum > 3){
				$("#ex_"+rowIndex).check("uncheck");
				$("#ex_"+rowIndex).removeAttr('checked');
				rowData[dataIndx] = false;
				$mappingGrid.awsGrid("setEditData", rowData);
				$.simpleAlert("已选择3个精确搜索时，不能选择模糊搜索", "info", 2000);
				return false;
			}
			
		}if(dataIndx == "isHidden"){
			rowData[dataIndx] = true;
		}
	} else {
		rowData[dataIndx] = false;
	}
	$mappingGrid.awsGrid("setEditData", rowData);
}

/**
 *
 * 源字段类型
 * @param {} arr
 */
function initSelect(ui, arr) {
	var $cell = ui.$cell,
		data = ui.data,
		rowIndx = ui.rowIndxPage,
		colIndx = ui.colIndx;
	var dataCell = $.trim(data[rowIndx][colIndx]);
	var str = "";
	str += "<option value=''>" + 请选择 + "</option>";
	for (var i = 0; i < arr.length; i++) {
		if (dataCell == arr[i])
			str += "<option selected>" + arr[i] + "</option>";
		else
			str += "<option>" + arr[i] + "</option>";
	}
	var $sel = $("<select " + (isReadOnlyAppAuth ? "disabled" : "") + " style='width:100%;outline:none; border:1px solid transparent;padding:2px 0px' onchange='changeNameType(this.value," + rowIndx + ")'>" + str + "</select>").appendTo($cell);
}
function openUIDesign(ui) {
	var rowIndx = ui.rowIndx;
	if (ui.dataIndx == 'DISPLAY_TYPE') {
		var record = ui.dataModel.data[rowIndx];
		var rowid = record['rowid'];
		if (rowid <= 0 || record['UUID'] == "") {
			$.simpleAlert(请保存表格中的数据, "info", 2000);
			return false;
		}
		openUIConfig(sessionId, boDefId, record['rowid'], record['FIELD_TYPE'], record['FIELD_TITLE'], record['FIELD_NAME'], rowIndx);
	}
}

function openUIConfig(sessionId, boDefId, mapId, componentId, fieldTitle, fieldName, rowIndx) {
	var dialogTitle = fieldName + '(' + fieldTitle + ')';
	var url = encodeURI('./w?sid=' + sessionId + '&cmd=CONSOLE_M_BO_DESIGN_DISPLAY_OPEN&boDefId=' + boDefId + '&mapId=' + mapId + '&componentId=' + componentId);
	openUIConfigDialog(dialogTitle, url, rowIndx, boGrid.awsGrid("option").dataModel.data.length, boGrid);
}

function openUIConfigDialog(title, url, rowIndx, gridLength, mapGrid) {
	boMapGrid = mapGrid;
	boMapCurRow = rowIndx;
	buttons = [{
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
	}, {
		text : 保存,
		handler : function() {
			saveConfig();
		}
	}, {
		text : 关闭,
		handler : function() {
			FrmDialog.close();
		}
	}];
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
}

function initSearchUISelect(ui, arr) {
	var $cell = ui.$cell,
		data = ui.data,
		rowIndx = ui.rowIndxPage,
		colIndx = ui.colIndx;
	var dataCell = $.trim(data[rowIndx][colIndx]);
	var str = "";
	str += "<option value='文本'>" + 请选择 + "</option>";
	for (var i = 0; i < arr.length; i++) {
		if (dataCell == arr[i])
			str += "<option selected>" + arr[i] + "</option>";
		else
			str += "<option>" + arr[i] + "</option>";
	}
	if(str == ""){
		str += "<option selected>文本</option>";
	}
	
	var $sel = $("<select style='width:100%;outline:none; border:1px solid transparent;padding:2px 0px' onchange='changeNameUIType(this.value," + rowIndx + ")'>" + str + "</select>").appendTo($cell);
}
function changeNameUIType(obj, rowIndx) {
	var colIndx = $mappingGrid.awsGrid("getColIndxFromDataIndx", 'UINameType');
	if (obj == 数值 || obj == 日期) {
		$mappingGrid.awsGrid("getCell", {
			rowIndx: rowIndx,
			colIndx: colIndx
		}).find("input").check("uncheck");
		$mappingGrid.awsGrid("getCell", {
			rowIndx: rowIndx,
			colIndx: colIndx
		}).find("div").hide();
		var rowData = $mappingGrid.awsGrid("getRowData", rowIndx);
		rowData["isFilter"] = false;
		$mappingGrid.awsGrid("setEditData", rowData);
	} else {
		$mappingGrid.awsGrid("getCell", {
			rowIndx: rowIndx,
			colIndx: colIndx
		}).find("div").show();
	}
}
function changeNameType(obj, rowIndx) {
	var colIndx = $mappingGrid.awsGrid("getColIndxFromDataIndx", 'isFilter');
	if (obj == 数值 || obj == 日期) {
		$mappingGrid.awsGrid("getCell", {
			rowIndx: rowIndx,
			colIndx: colIndx
		}).find("input").check("uncheck");
		$mappingGrid.awsGrid("getCell", {
			rowIndx: rowIndx,
			colIndx: colIndx
		}).find("div").hide();
		var rowData = $mappingGrid.awsGrid("getRowData", rowIndx);
		rowData["isFilter"] = false;
		$mappingGrid.awsGrid("setEditData", rowData);
	} else {
		$mappingGrid.awsGrid("getCell", {
			rowIndx: rowIndx,
			colIndx: colIndx
		}).find("div").show();
	}
}

//关系映射，追加记录
function mappingHandleAdd() {
	var newData = {
		name: '',
		targetName: '',
		title: '',
		displayType: 文本,
		width: 100,
		nameType: '',
		UICOMPONET: 文本,
		UIREF:'',
		hidden: false,
		filter: false,
		exact:false
	};
	var type = $("#ccprofile option[value='" + $.escapeSelector($("#ccprofile").val()) + "']").attr("type");
	if (type != "http" && (sourceNameCombox == undefined || sourceNameCombox == '' || sourceNameCombox.length == 0)) {
		$.simpleAlert(请正确填写基本信息中的查询语句, "info");
		return false;
	}
	if ((targetNameCombox == undefined || targetNameCombox == '' || targetNameCombox.length == 0) && parent.createType == "createCD") {
		$.simpleAlert(请正确填写基本信息的目标数据表, "info");
		return false;
	}
	//else if((targetNameCombox == undefined || targetNameCombox == '') && parent.createType != "createCD"){
	//	$.simpleAlert("请在右侧选择目标数据表","info");
	//	return false;
	//}
	$mappingGrid.awsGrid("addRow", newData, "bottom");
}

/**
 * 关系映射，删除记录
 */
function mappingHandleDelete() {
	var data = $mappingGrid.awsGrid("getRows");
	if (data.length < 1) {
		$.simpleAlert(请选择要删除的记录, "info", 2000);
	} else {
		var options = {
			title: 提示,
			content: 确定要删除吗,
			onConfirm: function () {
				$mappingGrid.awsGrid("deleteRows", data, "local");
			},
			onCancel: function () {
				return 1;
			}
		};
		$.confirm(options);
	}
}

function initUISelect(ui, arr) {
	var $cell = ui.$cell,
		data = ui.data,
		rowIndx = ui.rowIndxPage,
		colIndx = ui.colIndx;
	var sources = [];
	for (var i = 0; i < arr.length; i++) {
		var tempLabel = arr[i][1];
		var tempValue = arr[i][0];
		sources.push({
			label: tempLabel,
			value: tempValue
		});
	}
	$cell
		.append("<input style='width:99%;height:25px;border:0px;outline:none;' type='text' id='uigrid-tags'>");
	var dataCell = $.trim(data[rowIndx][colIndx]);
	$("#uigrid-tags").val(dataCell);
	$("#uigrid-tags").combobox({
		width: 500,
		listHeight: 200,
		editable: true,
		source: sources
	});
}

/**
 * 读取“数据映射”Grid数据并拼凑成一个xml串
 */
function getMappingGridData() {
	$mappingGrid.awsGrid("quitEditMode");
	var dataM = $mappingGrid.awsGrid("option", "dataModel");
	if (dataM.data != null) {
		var rowIndex = dataM.data.length;
		var colIndex = $mappingGrid.awsGrid("option", "colModel").length;
		var colM = $mappingGrid.awsGrid("option", "colModel");
		var field = '';
		for (var i = 0; i < rowIndex; i++) {
			var record = $mappingGrid.awsGrid("getRowData", i);
			var fieldValue = '';
			for (var j = 1; j < colIndex; j++) {
				var colName = colM[j].dataIndx; //获取列名
				if (record['name'] != null && record['name'] != '') {
					if(colName == "UIREFCFG"){
						continue;
					}
					if(record['UICOMPONET'] != null && record['UICOMPONET'] == "树形数据字典"){
						if(typeof (record.UIREF) == 'object'){
							record['UIREF'] = JSON.stringify(record.UIREF);
						}
					}
					var flag = this.dictEditPatchFieldXML(colName, record[colName]);
					if (flag == false) {
						//return false;
						fieldValue = '';
						break;
					} else {
						fieldValue += this.dictEditPatchFieldXML(colName, record[colName]);
					}
				}
				/*var tempuir = record["uiConf"];
				record["uiConf"] = typeof tempuir == "object" ? escape(JSON.stringify(tempuir)) : escape(tempuir);*/
				
			}
			if (fieldValue != '') {
				field += '@@@@' + fieldValue;//将单竖线改成@@@@
			}
		}
		return field;
	} else {
		return false;
	}
}

/**
 * 判断XML数据字典在dictionary文件夹下是否已存在
 * @param {} dictName
 */
function isDictionaryFileExists(dictName) {
	awsui.ajax.request({
		type: "POST",
		url: "./jd",
		data: {
			sid: frmMain.sid.value,
			cmd: "CONSOLE_M_XMLDICT_EDIT_FILEEXISTS",
			dictName: dictName
		},
		dataType: "json",
		success: function (r) {
			return r.data.s;
		}
	});
}

function setDataSource(val) {
	var type = $("#ccprofile option[value='" + $.escapeSelector(val) + "']").attr("type");
	if (type == "http") {
		$("#sqlTbody").hide();
		$("#httpDom1").show();
		$("#dictFromTableTR").hide();
		$("#httpDom2").show();
		$("#httpDom3").show();
		if($("#type").val() == "createCD") {
			$("#cdInfo").show();
		}
	} else {
		$("#sqlTbody").show();
		$("#dictFromTableTR").show();
		$("#httpDom1").hide();
		$("#httpDom2").hide();
		$("#httpDom3").hide();
		$("#cdInfo").hide();
	}
	var s = getDataSource(val);
	document.getElementById('dataAdapter').value = s;
	var xmlJs = document.getElementById('xmlJs').value;
	var p = new RegExp("<datasource-cc>.+?</datasource-cc>");
	if (p.test(xmlJs)) {
		document.getElementById('xmlJs').value = xmlJs.replace(p, s);
		return false;
	}
	p = new RegExp("<database-source>.+?</database-source>");
	if (p.test(xmlJs)) {
		document.getElementById('xmlJs').value = xmlJs.replace(p, s);
		return false;
	}
	p = new RegExp("(<dataAdapter.+?</dataAdapter>)|(<dataAdapter.+?/>)");
	if (p.test(xmlJs)) {
		document.getElementById('xmlJs').value = xmlJs.replace(p, s);
		return false;
	}
}

function replace(xmljs, el) {
	var start = xmljs.indexOf('<' + el + '>');
	if (start != -1) {
		var end = xmljs.indexOf('</' + el + '>', start);
		if (end == -1) {
			end = xmljs.indexOf('/>', start);
		}
		if (end != -1) {
			var xml = xmljs.substring(0, start);
			xml
		}
	}
	return xmljs;
}

var DWSearcherfields = {};

function changeDataViewSel(obj) {
	var value = obj.value;
	if (value == "")
		return;
	var param = {
		url: './jd',
		type: 'POST',
		dataType: "json",
		data: {
			cmd: "CONSOLE_M_XMLDICT_FIND_DWSEARCHER",
			appId: $('#appId').val(),
			sid: frmMain.sid.value,
			appIdandCate: value
		},
		alert: false,
		success: function (ro) {
			if (ro.result == "ok") {
				$("#dataView").html(ro.data.options);
				DWSearcherfields = ro.data.fields;
				if (ro.data.default) {
					//$("#dataView").customSelect(ro.data.default);
				}
			}
		}
	}
	awsui.ajax.request(param);
}

function setFL(obj) {
	if ($(obj).val() == "0") {
		$("#categoryTr").hide();
		$("#dataViewTr").hide();
		$("#selBoDefIdTr").show();
		($("#selBoDefId").get(0));
	} else {
		$("#selBoDefIdTr").hide();
		$("#categoryTr").show();
		$("#dataViewTr").show();
		getDWTargetField($("#dataView").get(0));
	}
}

//===================
// 对单元格修改进行关闭
function closeCellEdit(rowIndx, dataIndx) {
	var colIndx = !$mappingGrid.awsGrid("getColIndxFromDataIndx", dataIndx);
	var td = !$mappingGrid.awsGrid("getCell", {
		rowIndx: rowIndx,
		colIndx: colIndx
	});
	$(td).css("color", "gray");
	var rowData = !$mappingGrid.awsGrid("getRowData", rowIndx);
	rowData[dataIndx + "_closeEdit"] = true;
	// grid.awsGrid("setEditData", rowData);
}

// 对单元格修改进行打开
function openCellEdit(rowIndx, dataIndx) {
	var colIndx = !$mappingGrid.awsGrid("getColIndxFromDataIndx", dataIndx);
	var td = !$mappingGrid.awsGrid("getCell", {
		rowIndx: rowIndx,
		colIndx: colIndx
	});
	$(td).css("color", "black");
	var rowData = !$mappingGrid.awsGrid("getRowData", rowIndx);
	rowData[dataIndx + "_closeEdit"] = false;
	// grid.awsGrid("setEditData", rowData);
}
function blurselectgrid() {
	$mappingGrid.awsGrid("quitEditMode");
}

function setUIComponentValueNullUI(rowIndx, colIndx, value) {
	var record = $mappingGrid.awsGrid("getSelectedRow")[0];
	if (record != null) {
		record['UIREF'] = '';
		$mappingGrid.awsGrid("setEditData", record);
	}
	$mappingGrid.awsGrid("refreshCell", {
		rowIndx: rowIndx,
		dataIndx: 'UIREFCFG'
	});
	if (value == "范围" || value == "级联") {
		closeCellEdit(rowIndx, "COMPARETYPE");
		closeCellEdit(rowIndx, "UIDEFAULT");
	} else {
		openCellEdit(rowIndx, "UIREFCFG");
		//openCellEdit(rowIndx, "UIDEFAULT");
	}
}
function uiComponentConfig(rowIndx) {
	$mappingGrid.awsGrid("undoSetGridFocus");
	$mappingGrid.awsGrid("quitEditMode");
	var selections = $mappingGrid.awsGrid("getRowData", rowIndx);
	openUiComponentConfigUIDailog(selections, rowIndx);
}
function openUiComponentConfigUIDailog(selections, rowIndex) {
	if (isUIComponentSettingUI(selections['UICOMPONET'])) {
		var rule = selections['UIREF'];
		var postrule = typeof (rule) == "string" ? rule : JSON.stringify(rule);
		var buttons = [{
			text: 保存,
			cls: "blue",
			handler: function () {
				if (selections['UICOMPONET'] == "树形数据字典") {
					var treeConfig = FrmDialog.win().UIConfig.configJson();
					if (treeConfig.error) {
						$.simpleAlert(treeConfig.error, "info", 2000);
						return;
					}
					var rowData = $mappingGrid.awsGrid("getRowData", rowIndex);
					rowData["UIREF"] = treeConfig;
					$mappingGrid.awsGrid("setEditData", rowData);
					$mappingGrid.awsGrid("refreshCell", {
						rowIndx: rowIndex,
						dataIndx: 'UIREFCFG'
					});
					FrmDialog.close();
				} else if (selections['UICOMPONET'] == "地址簿") {
					if (getAddressConfig(selections)) {
						$mappingGrid.awsGrid("refreshCell", {
							rowIndx: rowIndex,
							dataIndx: 'UIREFCFG'
						});
						FrmDialog.close();
					}
				}else if(selections['UICOMPONET'] == "数据字典"){
					$grid = $mappingGrid;
					FrmDialog.win().saveXMLDictConfig(selections);
				} else {
					saveConfig(selections);
				}
				$mappingGrid.awsGrid("refreshCell", {
					rowIndx: rowIndex,
					dataIndx: 'UIREFCFG'
				});
			}
		}, {
			text: 关闭,
			handler: function () {
				FrmDialog.close();
			}
		}]
		var width;
		var height;
		if (selections['UICOMPONET'] == "级联") {
			var autoWin = autoWinSize();
			width = autoWin.width;
			height = autoWin.height;
		} else if (selections['UICOMPONET'] == "地址簿") {
			width = 570;
			height = 390;
		} else if (selections['UICOMPONET'] == "范围") {
			width = 594;
			height = 390;
		} else if (selections['UICOMPONET'] == "树形数据字典") {
			var rowData = $mappingGrid.awsGrid("getRowData", rowIndex);
			if (postrule == "") {
				postrule = "{\"fillBackFields\":\"" + rowData["name"] + "\"}";
			}
			width = 616;
			height = 410;
		} else {
			width = 550;
			height = selections['UICOMPONET'] == "数据字典" ? 270 : 380;
		}
		postrule = escape(postrule);
		var i18n = selections['UICOMPONET'];
		for (var i = 0; i < uiComponent.length; i++) {
			var uiComponentArray = uiComponent[i];
			if (uiComponentArray[0] == i18n) {
				i18n = uiComponentArray[1];
				break;
			}
		}
		FrmDialog.open({
			width: width,
			height: height+30,
			buttons: buttons,
			url: './w',
			title: i18n + " " + 参考值配置,
			data: {
				uiRef: postrule,
				cmd: 'CONSOLE_M_DW_DESIGN_SEARCHER_UICONFIG',
				sid: $("#sid").val(),
				appId: $("#appId").val(),
				uiComponent: selections['UICOMPONET'],
				tableName: $("#tableName").val()
			},
			id: "uiConfigDialog"
		});
	}
}
// 判断是否合法的UI类型
function isUIComponentSettingUI(displayType) {
	switch (displayType) {
		case '列表':
			return true;
		case '数据字典':
			return true;
		case '范围':
			return true;
		case '级联':
			return true;
		case '地址簿':
			return true;
		case '复选组':
			return true;
		case '树形数据字典':
			return true;
		case '网格数据字典':
			return true;
		default:
			return false;
	}
}
//保存
function saveConfig(rowData) {
	var json = {};
	var dia=$("#id-awsui-win-frm-2013-frmuiConfigDialog", window.document);
	var upType = $(dia).contents().find("input[name='upType']:checked").val();
	switch(upType) {
		case  "NORMAL":
			if ("" != $(dia).contents().find("#nomalValue").val()) {
				json["type"] = "NORMAL";
				json["cons"] =  $(dia).contents().find("#nomalValue").val(); //用base64加密
			} else {
				$.simpleAlert("[" + 常量 + "]" + 不允许为空, "info", 2000, {
					model : true
				});
				return false;
			}
			break;
		case  "SQL":
			var display = $(dia).contents().find("#display").val();
			var fileName = $(dia).contents().find("#fileName").val();
			var sql = $(dia).contents().find("#sql").val();
			if (fileName.trim() == "") {
				$.simpleAlert("[" + 取值字段名 + "]" + 不允许为空, "info", 2000, {
					model : true
				});
				return false;
			}
			if (sql.trim() == "") {
				$.simpleAlert("[" + SQL语句 + "]" + 不允许为空, "info", 2000, {
					model : true
				});
				return false;
			}
			json["type"] = "SQL";
			json["sqlget"] = fileName;
			json["sqlshow"] = display;
			json["sqlselect"] = $(dia).contents().find("#sql").val();
			json["dbsource"] = $(dia).contents().find("#DBSOURCE :selected").val();
			break;
		case  "json":
			var jds = $(dia).contents().find('#jsonDataSource').val();
			if (jds == null || jds.trim() == "") {
				$.simpleAlert("[" + 数据源 + "]" + 不允许为空, "info", 2000, {
					model : true
				});
				return false;
			}
			json["type"] = "json";
			json["jsonDataSource"] = $(dia).contents().find('#jsonDataSource').val();
			json["jsonKey"] = $(dia).contents().find('#jsonKey').val();
			json["jsonValue"] = $(dia).contents().find('#jsonValue').val();
			json["jsonRoot"] = $(dia).contents().find('#jsonRoot').val();
			break;
		case  "KEYDICT":
			json["type"] = "KEYDICT";
			if ($.trim($(dia).contents().find("#dictkey").val()) == "") {
				$.simpleAlert("[" + 配置 + "]" + 不允许为空, "info", 2000, {
					model : true
				});
				return false;
			}
			json["keydict"] = $(dia).contents().find("#dictkey").val();
			var dval = $(dia).contents().find('#sel_tbodyKEYDICT').find('#dictkeyField').val();
			var dkfval = $(dia).contents().find('#sel_tbodyKEYDICT').find('#dkFieldValue').val();
			if(dval != null && dval != ""){
				json["dictkeyField"] = $(dia).contents().find('#sel_tbodyKEYDICT').find('#dictkeyField').val();
				json["dkFieldS"] = $(dia).contents().find('#sel_tbodyKEYDICT').find('#dkFieldS').val();
				json["dkFieldValue"] = $(dia).contents().find('#sel_tbodyKEYDICT').find('#dkFieldValue').val();
			}else{
				if(dkfval != ""){
					$.simpleAlert("[" + 数据过滤 + "]" + 信息配置不完整, "info", 2000, {
						model : true
					});
					return false;
				}
			}
			break;
	}
	rowData["UIREF"] = JSON.stringify(json);
	$mappingGrid.awsGrid("setEditData", rowData);
	FrmDialog.close();
}
function getXMLConfig(rowData) {
	// var rowData = parent.grid.awsGrid("getRowData", rowIndex);
	var data = {};
	data.dictionryName = result.getValue();
	for (var i in dicts) {
		if (dicts[i].fileName == data.dictionryName)
			data.dicTitle = dicts[i].title;
	}
	//数据字段
	data.multiple = $("#multiple").prop("checked");
	//是否支持多选选项
	data.validate = false;
	//$("#validate").prop("checked");
	//是否支持数据校验选项
	data.clearData = false;//$("#clearData").prop("checked");
	//是否支持允许清空选项
	if (data.multiple) {
		//data.separated = $("input[name='separated']:checked").val();
		data.separator = ',';
	}
	data["type"] = "xml";
	rowData["UIREF"] = JSON.stringify(data);
	parent.$mappingGrid.awsGrid("setEditData", rowData);
	parent.FrmDialog.close();
}
function getAddressConfig(rowData) {
	var config = FrmDialog.win().getAddressConfig();
	var json = JSON.parse(config);
	if (json.error) {
		FrmDialog.win().$.simpleAlert(json.error, "info", 2000);
		return false;
	}
	rowData["UIREF"] = config;
	$mappingGrid.awsGrid("setEditData", rowData);
	return true;
}
function autoWinSize() {
	var clientHeight = document.documentElement.clientHeight - 100;
	var clientWidth = document.documentElement.clientWidth * 0.85;
	if (clientWidth < 600) {
		clientWidth = 600;
	}
	if (clientWidth > 800) {
		clientWidth = 800;
	}
	if (clientHeight < 200) {
		clientHeight = 200;
	}
	if (clientHeight > 496) {
		clientHeight = 496 + 19;
	}
	return {
		height: clientHeight,
		width: clientWidth
	}
}
function openDebugSqlDialog(title,url){
	buttons =[
		{text:关闭,handler:function(){$("#id-awsui-win-frm-2013xmldict_copy").dialog("close");}}
	]
	dlg = FrmDialog.open({
		title : title,
		width : 400,
		height : 200,
		url : url,
		data : {},
		buttons:buttons,
		id:"xmldict_copy"
	});
}