/*!
 * =====================================================
 * AWS可编辑子表运行时库文件
 * v1.0 (http://www.actionsoft.com.cn)
 * 发布后文件名：client.bpm.form.page.editgrid.js
 * =====================================================
 */
/*升级转移，避免影响2.3gird的使用（后期作废）*/
$(function () {
	//页面单击事件中，判断是否Ajax子表，让表格失去焦点
	$(document).off("click.editgrid").on("click.editgrid", function (e) {
		var isQuit = true;
		if ($(e.target).parents(".aws-grid").length > 0) {
			isQuit = false;
			if ($(e.target).hasClass("aws-grid-toolbar") || $(e.target).parents(".aws-grid-toolbar").length > 0) {
				isQuit = true;
			}
		}
		if (window.AWSGrid && isQuit) {
			// 判断是否有Ajax子表数据修改未保存成功
			for (i = 0; i < AWSGrid.list.length; i++) {
				var gridName = AWSGrid.list[i];
				var grid = AWSGrid.getGrid(gridName);
				if (grid) {
					grid.awsGrid("quitEditMode");
				}
			}
		}
	});
})
/**
 * AWS可编辑子表操作
 */
var AWSGrid = {
	/**
	 * 子表/字段子表的列表
	 */
	list: new Array(),
	/**
	 * 将BO表放入列表中
	 *
	 * @param {String}  boDefName BO表表名
	 */
	put: function (boDefName) {
		this.list.push(boDefName);
	},
	/**
	 * 根据配置信息执行Grid的渲染动作
	 */
	initGrid: function (boDefName) {
		//var start = new Date().getTime();
		var isRender = true;//默认渲染
		//初始化grid
		if ($("#" + boDefName).is(":hidden")) {//初始判断，隐藏情况时，不渲染
			isRender = false;
		}
		var div = $("#" + boDefName);
		if (isRender == false && div.parents(".aws-form-ux-tab-content").length > 0) {//判断特殊情况
			isRender = true;
		} else if (isRender == false && div.parents(".ui-accordion-content").length > 0) {
			//还需要判断手风琴模式的
			isRender = true;
		}
		var obj = this.getObject(boDefName);//如果已经初始化，则不处理了
		if (obj != null) {
			return;
		}
		if (isRender) {
			var init = function (BOGrid, BOGridSetting) {
				$.awsgrid.defaultLanguage = lang;
				BOGridSetting.dragColumn = true;
				BOGridSetting.dataModel.sorting = "local";
				for (var col in BOGridSetting.colModel) {
					BOGridSetting.colModel[col].sortable = true;
				}
				BOGrid.grid = $("#" + boDefName).awsGrid(BOGridSetting);
				AWSGrid.bindingEvent(boDefName);
				BOGrid.grid.awsGrid('enableSelection');
				if (checkGridFnEventExist(boDefName, "_GridReadyEvent")) {
					try {
						//判断是否有加载后事件
						eval(boDefName + "_GridReadyEvent()");
					} catch (e) {
					}
				}
			};
			eval(boDefName + "_init()");
			var BOGrid = eval(boDefName);
			var BOGridSetting = eval(boDefName + "_setting");
			init(BOGrid, BOGridSetting);
			//不在采用这样的机制展示表格标题，恢复原机制 zhanghf 2016.08.29
//			var c = $("div[id='"+boDefName+"']").parent();
//			var btn = c.find("button.form-editgrid-toolbar-title");
//			if (btn.length > 0) {
//				var div = btn.parent().parent();
//				var span = btn.parent();
//				var title = $("<div class='form-editgrid-toolbar-title'>"+btn.text()+"</div>");
//				div.append(title);//拼一个标题
//				var spanSumWidth = 0;//计算按钮的总宽度
//				div.children("span").each(function(){
//					spanSumWidth += $(this).outerWidth();
//				});
//				var spaceWidth = c.find(".aws-grid-toolbar").width()-spanSumWidth;//计算空白区域的宽度
//				var left = (spaceWidth-title.width())/2 + spanSumWidth;//计算出标题需要的left的值
//				title.css({"left":left+"px"});
//				span.remove();
//			}
		}
	},
	/**
	 * 获取子表定义中的grid对象
	 *
	 * @param {String}  boDefName BO表表名
	 *
	 */
	getGrid: function (boDefName) {
		var grid;
		if (this.getObject(boDefName)) {
			grid = eval(boDefName).grid;
		}
		return grid;
	},
	/**
	 * 获取子表定义对象
	 *
	 * @param {String}  boDefName BO表表名
	 *
	 */
	getObject: function (boDefName) {
		var dom = $("#" + boDefName);
		if (dom.length > 0 && dom.is("div")) {
			return eval(boDefName);
		} else {
			return null;
		}
	},
	/**
	 * 获取子表定义中的grid对象
	 *
	 * @param {String}  boDefName BO表表名
	 * @return {Object}  一个API对象，提供了常用的方法
	 *
	 */
	getGridAPI: function (boDefName) {
		var grid = this.getGrid(boDefName);
		var isReady = function () {
			if (grid == null) {
				$.simpleAlert(表格对象未能初始化, "info");
				return false;
			}
			return true;
		};
		return {
			/**
			 * 设置单元格的样式
			 * @param {String} fieldName 字段名称
			 * @param {Number} rowIndx 行索引
			 * @param {Object} style 样式，JSON结构
			 */
			setStyleByCell: function (fieldName, rowIndx, style) {
				if (isReady()) {
					//console.log(grid);
				}
			},
			/**
			 * 设置一行的样式
			 * @param {String} rowIndx 行索引
			 * @param {Object} style 样式，JSON结构
			 */
			setStyleByRow: function (rowIndx, style) {
				if (isReady()) {
					//console.log(grid);
				}
			},
			/**
			 * 获取grid中一行的字段的值
			 * @param {Number} rowIndx 整行字段信息
			 * @param {String} fieldName 字段名称
			 * @return {String} 返回该列的值
			 */
			getFieldValue: function (rowIndx, fieldName) {
				if (isReady()) {
					var data = grid.awsGrid("getData");
					var row = data[rowIndx];//row是每行数据
					return row[fieldName];
				}
			},
			/**
			 * 获取grid中一行的字段的值
			 * @param {Number} rowIndx 行索引
			 * @param {String} fieldName 字段名称
			 * @param {Object} value 要设置的值
			 */
			setFieldValue: function (rowIndx, fieldName, value) {
				if (isReady()) {
					var data = grid.awsGrid("getData");
					var row = data[rowIndx];//row是每行数据
					row[fieldName] = value;//设置这个字段的值
					grid.awsGrid("setEditData", row);
					grid.awsGrid("refreshCell", {
						rowIndx: rowIndx,
						dataIndx: fieldName
					});
				}
			},
			/**
			 * 获取当前grid所选择行的数据（json数组形式,顺序按选中的顺序）
			 */
			getSelectedRowDatas: function () {
				if (isReady()) {
					var selectedItems = grid.awsGrid("getRows");
					return selectedItems;
				}
			},
			/**
			 * 获取当前未选中的行的数据
			 * @return 未选中行的数据
			 */
			getUnSelectedRowDatas: function () {
				if (isReady()) {
					return grid.awsGrid("getUnSelectedRow");
				}
			},
			/**
			 * 获取当前grid所选择行的索引（数组形式，并与所选行的数据相对应,顺序按选中的顺序）
			 */
			getSelectedRowIndxs: function () {
				if (isReady()) {
					var selectedRowIndx = grid.awsGrid("getSelectRowIndx");
					return selectedRowIndx;
				}
			},
			/**
			 * 获取当前grid未选择行的索引（数组形式）
			 */
			getUnSelectedRowIndxs: function () {
				if (isReady()) {
					return grid.awsGrid("getUnSelectRowIndx");
				}
			},
			/**
			 * 获取当前所选中的行的索引值
			 * @return {} 行的索引值，当未有行被选中的时候，返回undefined
			 */
			getCurrentRowIndx: function () {
				if (isReady()) {
					var rowindexs = grid.awsGrid("getSelectRowIndx");
					return currentRowIndex;
				}
			},
			/**
			 * 设置指定的字段为只读/可编辑
			 * @param {String} fieldName 字段名称
			 * @param {boolean} isReadonly 是否只读
			 */
			setColumnReadonly: function (fieldName, isReadonly) {
			}
		};
	},
	/**
	 * 子表单元格编辑时获取值
	 */
	getEditCellData: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var value = "";
		var isQuitDom = ui.$cell.children();
		//不允许编辑返回原值
		if (isQuitDom != null && isQuitDom.attr("name") == "quitEditModeFlag") {
			return isQuitDom.val();
		}
		switch (uiId) {
			case "AWSUI.HTMLEditor" :
				value = AWSGridGetEditCellData.Textarea(ui, boDefName, boItemDefName, uiId, uiSetting);
				break;
			case "AWSUI.Currency" :
				value = AWSGridGetEditCellData.Currency(ui, boDefName, boItemDefName, uiId, uiSetting);
				break;
			case "AWSUI.CheckboxGroups" :
				value = AWSGridGetEditCellData.CheckboxGroups(ui, boDefName, boItemDefName, uiId, uiSetting);
				break;
			case "AWSUI.RadioGroups" :
				value = AWSGridGetEditCellData.RadioGroups(ui, boDefName, boItemDefName, uiId, uiSetting);
				break;
			case "AWSUI.ComboBox" :
				// value = AWSGridGetEditCellData.Select(ui, boDefName, boItemDefName, uiId, uiSetting);
				value = AWSGridGetEditCellData.Select2(ui, boDefName, boItemDefName, uiId, uiSetting);
				break;
			case "AWSUI.Textarea" :
				value = AWSGridGetEditCellData.Textarea(ui, boDefName, boItemDefName, uiId, uiSetting);
				break;
			case "AWSUI.Slider" :
				value = AWSGridGetEditCellData.Slider(ui, boDefName, boItemDefName, uiId, uiSetting);
				break;
			case "AWSUI.Rating" :
				value = AWSGridGetEditCellData.Rating(ui, boDefName, boItemDefName, uiId, uiSetting);
				break;
			case "AWSUI.Address" :
				value = AWSGridGetEditCellData.Address(ui, boDefName, boItemDefName, uiId, uiSetting);
				break;
			case "AWSUI.TreeDictionary" :
				value = AWSGridGetEditCellData.TreeDictionary(ui, boDefName, boItemDefName, uiId, uiSetting);
				break;
			case "AWSUI.GridDictionary" :
				value = AWSGridGetEditCellData.GridDictionary(ui, boDefName, boItemDefName, uiId, uiSetting);
				break;
			case "AWSUI.FlatDictionary" :
				value = AWSGridGetEditCellData.FlatDictionary(ui, boDefName, boItemDefName, uiId, uiSetting);
				break;
			case "AWSUI.SwitchButton" :
				value = AWSGridGetEditCellData.SwitchButton(ui, boDefName, boItemDefName, uiId, uiSetting);
				break;
			case "AWSUI.Team" :
				value = AWSGridGetEditCellData.Team(ui, boDefName, boItemDefName, uiId, uiSetting);
				break;
			case "AWSUI.XCode" :
				value = AWSGridGetEditCellData.XCode(ui, boDefName, boItemDefName, uiId, uiSetting);
				break;
			default :
				value = AWSGridGetEditCellData.Text(ui, boDefName, boItemDefName, uiId, uiSetting);
		}
		if (AWSGrid.editorSaveEvent != null) {
			return AWSGrid.editorSaveEvent(value, ui, boDefName, boItemDefName, uiId, uiSetting);
		}
		return value;
	},
	/**
	 * 单元格渲染
	 */
	render: function (ui, boDefName, boItemDefName, uiId, boItemId, readonly, uiSetting, tooltip) {
		switch (uiId) {
			case "AWSUI.HTMLEditor" :
				return AWSGridRender.HTMLEditor(ui, boDefName, boItemDefName, uiId, boItemId, readonly, uiSetting);
			case "AWSUI.Currency" :
				return AWSGridRender.Currency(ui, boDefName, boItemDefName, uiId, uiSetting);
			case "AWSUI.Textarea" :
				return AWSGridRender.Textarea(ui, boDefName, boItemDefName, uiId, uiSetting, readonly);
			case "AWSUI.FieldTable" :
				return AWSGridRender.FieldTable(ui, boDefName, boItemDefName, uiId, uiSetting);
			case "AWSUI.ComboBox" :
				// return AWSGridRender.Select(ui, boDefName, boItemDefName, uiId, uiSetting);
				return AWSGridRender.Select2(ui, boDefName, boItemDefName, uiId, uiSetting);
			case "AWSUI.RadioGroups" :
				return AWSGridRender.RadioGroups(ui, boDefName, boItemDefName, uiId, uiSetting);
			case "AWSUI.CheckboxGroups" :
				return AWSGridRender.CheckboxGroups(ui, boDefName, boItemDefName, uiId, uiSetting);
			case "AWSUI.Time" :
				return AWSGridRender.Time(ui, boDefName, boItemDefName, uiId, uiSetting);
			case "AWSUI.DateTime" :
				return AWSGridRender.DateTime(ui, boDefName, boItemDefName, uiId, uiSetting);
			case "AWSUI.GridDictionary" :
				return AWSGridRender.GridDictionary(ui, boDefName, boItemDefName, uiId, uiSetting);
			case "AWSUI.Rating" :
				return AWSGridRender.Rating(ui, boDefName, boItemDefName, uiId, uiSetting);
			case "AWSUI.Button" :
				return AWSGridRender.Button(ui, boDefName, boItemDefName, uiId, readonly, uiSetting, tooltip);
			case "AWSUI.Address" :
				return AWSGridRender.Address(ui, boDefName, boItemDefName, uiId, uiSetting);
			case "AWSUI.Team" :
				return AWSGridRender.Team(ui, boDefName, boItemDefName, uiId, uiSetting);
			case "AWSUI.XCode" :
				return AWSGridRender.XCode(ui, boDefName, boItemDefName, uiId, readonly, uiSetting);
			case "AWSUI.SwitchButton" :
				return AWSGridRender.SwitchButton(ui, boDefName, boItemDefName, uiId, uiSetting);
			case "AWSUI.BOAC" :
				return AWSGridRender.BOAC(ui, boDefName, boItemDefName, uiId, readonly, uiSetting);
			case "AWSUI.LogoPhoto" :
				return AWSGridRender.LogoPhoto(ui, boDefName, boItemDefName, uiId, boItemId, readonly, uiSetting);
			case "AWSUI.File" :
				return AWSGridRender.File(ui, boDefName, boItemDefName, uiId, boItemId, readonly, uiSetting, tooltip);
			default :
				return AWSGridRender.Text(ui, boDefName, boItemDefName, uiId, uiSetting, readonly);
		}
	},
	/**
	 * 单元格编辑器
	 */
	editor: function (ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip) {
		if (AWSGrid.isEditorEvent != null) {
			if (!AWSGrid.isEditorEvent(ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip)) {
				var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx, dataCell = $.trim(data[rowIndx][colIndx]);
				$cell.append("<textarea style='display:none;' name=\"quitEditModeFlag\">" + dataCell + "</textarea>");
				AWSGrid.getGrid(boDefName).awsGrid("quitEditMode");
			}
		}
		if (checkGridFnEventExist(boDefName, "_beforeedit")) {
			var uiSettingc = $.extend(true, {}, uiSetting);
			;
			var obj = eval(boDefName + "_beforeedit(ui, boDefName, boItemDefName,  uiSettingc)");
			if (obj === false) {
				var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx, dataCell = $.trim(data[rowIndx][colIndx]);
				$cell.append("<textarea style='display:none;' name=\"quitEditModeFlag\">" + dataCell + "</textarea>");
				AWSGrid.getGrid(boDefName).awsGrid("quitEditMode");
			} else if (obj != null && typeof obj == "object") {
				uiSetting = obj;
				uiSetting.custom = true;
			}
		}
		switch (uiId) {
			case "AWSUI.Currency" :
				AWSGridEditor.Currency(ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip);
				break;
			case "AWSUI.Textarea" :
				AWSGridEditor.Textarea(ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip);
				break;
			case "AWSUI.ComboBox" :
				// AWSGridEditor.Select(ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip);
				AWSGridEditor.Select2(ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip);
				break;
			case "AWSUI.RadioGroups" :
				AWSGridEditor.RadioGroups(ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip);
				break;
			case "AWSUI.CheckboxGroups" :
				AWSGridEditor.CheckboxGroups(ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip);
				break;
			case "AWSUI.DateTime" :
				AWSGridEditor.DateTime(ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip);
				break;
			case "AWSUI.Date" :
				AWSGridEditor.Date(ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip);
				break;
			case "AWSUI.Time" :
				AWSGridEditor.Time(ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip);
				break;
			case "AWSUI.Slider" :
				AWSGridEditor.Slider(ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip);
				break;
			case "AWSUI.Button" :
				AWSGridEditor.Button(ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip);
				break;
			case "AWSUI.Rating" :
				AWSGridEditor.Rating(ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip);
				break;
			case "AWSUI.Address" :
				AWSGridEditor.Address(ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip);
				break;
			case "AWSUI.Team" :
				AWSGridEditor.Team(ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip);
				break;
			case "AWSUI.TreeDictionary" :
				AWSGridEditor.TreeDictionary(ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip);
				break;
			case "AWSUI.GridDictionary" :
				AWSGridEditor.GridDictionary(ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip);
				break;
			case "AWSUI.FlatDictionary" :
				AWSGridEditor.FlatDictionary(ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip);
				break;
			case "AWSUI.XCode" :
				AWSGridEditor.XCode(ui, boDefName, boItemDefName, uiId, uiSetting, tooltip);
				break;
			case "AWSUI.SwitchButton" :
				AWSGridEditor.SwitchButton(ui, boDefName, boItemDefName, uiId, uiSetting, tooltip);
				break;
			default :
				AWSGridEditor.Text(ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip);
		}
	},
	/**
	 * 返回一个子表的过滤条件，后期实现
	 */
	getGridCondition: function (formItemDefId) {
		var advanceCondition = new Array();
		$("#popbox_" + formItemDefId + " input[id*='OBJ_']").each(function () {
			if ($(this).val() != '' && $(this).attr("id").indexOf("_awsui_combobox_display_value_") < 0 && $(this).attr("type") != "radio" && $(this).attr("type") != "checkbox") {
				advanceCondition.push({'T': '', 'C': $(this).attr("compare"), 'F': $(this).attr("id").split("OBJ_")[0], 'V': $(this).val()});
			}
		});
		$("#popbox_" + formItemDefId + " select[id*='OBJ_']").each(function () {
			if ($(this).val() != '') {
				advanceCondition.push({'T': '', 'C': $(this).attr("compare"), 'F': $(this).attr("id").split("OBJ_")[0], 'V': $(this).val()});
			}
		});
		$("#popbox_" + formItemDefId + " input[type='radio']:checked").each(function () {
			if ($(this).val() != "") {
				advanceCondition.push({'T': '', 'C': '=', 'F': $(this).attr("name").split("OBJ_")[0], 'V': $(this).val()});
			}
		});
		$("#popbox_" + formItemDefId + " input[type='checkbox']:checked").each(function () {
			if ($(this).val() != "") {
				advanceCondition.push({'T': '', 'C': 'like', 'F': $(this).attr("name").split("OBJ_")[0], 'V': $(this).val()});
			}
		});
		if (advanceCondition.length > 0) {
			return JSON.stringify(advanceCondition);
		} else {
			return "";
		}
	},
	/**
	 * 子表插入一行记录
	 */
	addRow: function (boDefId, boDefName, isSaveMainWhenAdded) {
		if ($("#isCreate").val() == "true" && isSaveMainWhenAdded === true) {
			$.simpleAlert(请先保存表单数据, "info");
			return;
		}
		if ($("#BTN_CHECKOUT").length > 0) {
			$.simpleAlert(并签任务未获取编辑权时不能新增数据, "info");
			return;
		}
		awsui.ajax.request({
			url: './jd',
			type: 'POST',
			dataType: 'json',
			alert: false,
			data: {
				sid: $("#sid").val(),
				cmd: 'CLIENT_BPM_FORM_EDITGRID_GET_DEFAULT_ROWDATA',
				processInstId: $("#processInstId").val(),
				taskInstId: $("#taskInstId").val(),
				boDefId: boDefId
			},
			success: function (r) {
				if (r.result == "ok") {
					var newRowData = r.data;
					AWSGrid.getGrid(boDefName).awsGrid("addRow", newRowData, 'bottom');
					var row = AWSGrid.getGrid(boDefName).awsGrid("getSelectRowIndx");
					var rowIndx = row[0];
					AWSGrid.getGrid(boDefName).awsGrid("editCell", {
						rowIndx: rowIndx
					});
					//插入后事件
					if (checkGridFnEventExist(boDefName, "_rowsinserted")) {
						eval(boDefName + "_rowsinserted(rowIndx, newRowData)");
					}
				} else if (r.result == "error") {
					$.simpleAlert(r.msg, "error");
				}
			}
		});
	},
	/**
	 * 子表删除记录
	 */
	removeData: function (boDefId, boDefName, formItemDefId) {
		$("#awsui_tooltip").remove();
		var selectionArray = AWSGrid.getGrid(boDefName).awsGrid("getSelectedRow");
		if (selectionArray.length == 0) {
			$.simpleAlert(请选择要删除的记录);
			return;
		}
		var existDB = false;
		//是否存在数据库数据的标志位
		var ids = "";
		for (var i = 0; i < selectionArray.length; i++) {
			var attrColumn = selectionArray[i].FORM_EDITGRID_DATA_ATTR_COLUMN;
			if (typeof (attrColumn) == "string") {
				attrColumn = awsui.decode(attrColumn);
			}
			if (attrColumn.isCreate == false) {
				existDB = true;
				ids += selectionArray[i].ID + ",";
			}
		}
		//如果都不在数据库中，直接删除
		if (existDB == false) {
			var deleteArray = [];
			for (var i = 0; i < selectionArray.length; i++) {
				var attrColumn = selectionArray[i].FORM_EDITGRID_DATA_ATTR_COLUMN;
				if (typeof (attrColumn) == "string") {
					attrColumn = awsui.decode(attrColumn);
				}
				if (attrColumn.isCreate == true) {
					deleteArray.push(selectionArray[i]);
				}
			}
			if (deleteArray.length > 0) {
				AWSGrid.getGrid(boDefName).awsGrid("deleteRows", deleteArray, "local");
				// 行删除后事件
				try {
					if (checkGridFnEventExist(boDefName, "_rowremoved")) {
						eval(boDefName + "_rowremoved(ids)");
					}
				} catch (e) {
				}
			}
		} else {
			//判断是否有未保存的数据
			var grid = this.getGrid(boDefName);
			var m = grid.awsGrid("getEditData");
			if (m != null && m.length > 0) {
				$.simpleAlert(请保存子表数据, "info");
				return;
			}
			grid.awsGrid("quitEditMode");
			awsui.MessageBox.confirm(提示, 确定要删除吗, function () {
				var dataModel = grid.awsGrid("option").dataModel;
				var datasnow = dataModel.data;
				var curPage = dataModel.curPage;
				var isPre = false;
				if (datasnow.length == selectionArray.length && curPage > 1) {
					isPre = true;
				}
				awsui.ajax.request({
					url: './jd',
					type: 'POST',
					dataType: 'json',
					alert: false,
					data: {
						sid: $("#sid").val(),
						cmd: 'CLIENT_BPM_FORM_PAGE_S_EDITGRID_REMOVE_DATA',
						processInstId: $("#processInstId").val(),
						taskInstId: $("#taskInstId").val(),
						openState: $("#openState").val(),
						currentPage: $("#currentPage").val(),
						formItemDefId: formItemDefId,
						ids: ids
					},
					success: function (r) {
						if (r.result == "ok") {
							$.simpleAlert(r.msg, r.result);
							var removeCallback = function () { // 行删除后事件
								try {
									if (checkGridFnEventExist(boDefName, "_rowremoved")) {
										eval(boDefName + "_rowremoved(ids)");
									}
								} catch (e) {
								}
							};
							AWSGrid.refreshData(boDefId, boDefName, false, isPre, removeCallback);
							var m = AWSGrid.getGrid(boDefName).awsGrid("getSelectRowIndx");
							if (m.length > 0) {
								$("#" + boDefName).find("button[id$='_Btn_Remove']").show();
							} else {
								$("#" + boDefName).find("button[id$='_Btn_Remove']").hide();
							}
						} else if (r.result == "error") {
							AWSFormUI.showErrorMsg(r);
						}
					}
				});
			});
		}
	},
	/**
	 * 子表刷新
	 *
	 * @param {String} boDefId BO模型定义ID
	 * @param {String} boDefName BO表名
	 * @param {boolean} showAlert 是否显示提示消息
	 * @param {boolean} isPre 是否要将Grid的分页向前跳一页
	 */
	refreshData: function (boDefId, boDefName, showAlert, isPre, callback) {
		if (boDefName == undefined) {
			return;
		}
		$("#awsui_tooltip").remove();
		var grid = AWSGrid.getGrid(boDefName);
		if (grid) {
			var dataModel = grid.awsGrid("option").dataModel;
			if (isPre) {
				dataModel.curPage -= 1;
				grid.awsGrid("option", {
					dataModel: dataModel
				});
			}
			var refreshCallback = function (r) {
				if (callback) {
					callback();
				}
				if (r.result == "ok") {
					if (r.data.MustCalcMasterData) {
						var mustCalcMasterData = r.data.MustCalcMasterData;
						for (var item in mustCalcMasterData) {
							$("#" + item).val(mustCalcMasterData[item]);
							if ($("#" + item + "_Readonly").length > 0) {
								$("#" + item + "_Readonly").html(mustCalcMasterData[item]);
							}
						}
					}
				}
			};
			grid.awsGrid("refreshDataAndView", false, refreshCallback);
			if (showAlert) {
				$.simpleAlert(数据已刷新, "info");
			}
		}
	},
	/**
	 * 子表保存
	 */
	saveData: function (boDefId, boDefName, isShowMsg, isValidateForm) {
		if (isShowMsg == undefined) {//默认都提示，所以如果未传入时给默认值为true
			isShowMsg = true;
		}
		if (isValidateForm == undefined) {
			isValidateForm = true;//校验子表
		}
		$("#awsui_tooltip").remove();
		if (boDefId == "undefined" || boDefId == null) {
			boDefId = $("#AWSGridBoDefID-" + boDefName).val();
		}
		var gridData = this.getGridData(boDefName, isShowMsg, isValidateForm);
		if (gridData == null) {
			return true;
		}
		if (gridData == false) {
			setTimeout(function () {
				$.simpleAlert("close");
			}, 1700);
			var grid = this.getGrid(boDefName);
			grid.awsGrid("quitEditMode");
			//$.simpleAlert(验证未通过, "info");
			return false;
		}
		var msg = gridData.msg;
		var oldData = [];
		if (window.gridOldValue[boDefName] != undefined) {
			oldData = window.gridOldValue[boDefName]["data"];
		} else {
			oldData = awsui.encode(oldData);
		}
		gridData = awsui.encode(gridData);
		var fieldTableBindId = $("#fieldTableBindId").val();
		if (fieldTableBindId == "") {
			if ($("#rowBoId").length > 0) {
				fieldTableBindId = $("#rowBoId").val();
			}
		} else if (fieldTableBindId != $("#rowBoId").val()) {
			fieldTableBindId = $("#rowBoId").val();
		}
		var axis;
		try {
			axis = isShowMsg == false && parent.$ ? parent : window;//防止跨域出错
		} catch (e) {
			axis = window;
		}
		var returnVal = true;
		var p = function () {
			awsui.ajax.request({
				url: './jd',
				type: 'POST',
				dataType: 'json',
				alert: false,
				async: false,
				axis: axis, //当isShowMsg为false时，是主表单的保存掉用的，这个设置就需要和主表的ajax配置一致
				loading: isShowMsg == false ? true : false, //当isShowMsg为false时，是主表单的保存掉用的，这个设置就需要和主表的ajax配置一致
				data: {
					sid: $("#sid").val(),
					cmd: 'CLIENT_BPM_FORM_PAGE_S_EDITGRID_SAVE_DATA',
					processInstId: $("#processInstId").val(),
					taskInstId: $("#taskInstId").val(),
					openState: $("#openState").val(),
					currentPage: $("#currentPage").val(),
					formItemDefId: $("#AWSGridFormItemDefID-" + boDefName).val(),
					fieldTableBindId: fieldTableBindId,
					boDefId: boDefId,
					gridData: gridData,
					oldData: oldData
				},
				success: function (r) {
					if (r.result == "ok") {
						if (window.gridOldValue[boDefName] != undefined) {
							window.gridOldValue[boDefName] = gridData;
						}
						if (isShowMsg) {
							$.simpleAlert(r.msg, r.result);
						}
						AWSForm.validateMsg = "";//清空验证消息
						AWSGrid.refreshData(boDefId, boDefName, false);
					} else if (r.result == "error") {
						$.simpleAlert("close");
						clearInterval(AWSForm.AWS_INTEVAL_ID);
						enableAll();
						AWSFormUI.showErrorMsg(r);
						returnVal = false;
					}
				}
			});
		};
		if (msg) {
			$.simpleAlert(msg, "info", 2000);
			setTimeout(p, 2000);
			return msg; // 如果是主表保存，把错误信息返回给主表
		} else {
			p();
		}
		return returnVal;
	},
	/**
	 * 复制数据
	 */
	copyData: function (boDefId, boDefName, formItemDefId) {
		if (this.hasUnsavedData(boDefName)) {
			return;
		}
		var selectionArray = this.getGrid(boDefName).awsGrid("getSelectedRow");
		if (selectionArray.length == 0) {
			$.simpleAlert(请选择要复制的数据, "info");
			return;
		}
		if (selectionArray.length > 1) {
			$.simpleAlert(请选择一条数据, "info");
			return;
		}
		var sourceRowBoId = selectionArray[0].ID;
		awsui.MessageBox.prompt(提示, 请输入要复制记录的条数, function (val) {
			if (val == "") {
				$.simpleAlert(请填写正确的数字, "info");
				return false;
			}
			if (isNaN(val)) {
				$.simpleAlert(请填写正确的数字, "info");
				return false;
			}
			if (!(/(^[1-9]\d*$)/.test(val))) {
				$.simpleAlert("请填写大于0的数字", "info");
				return false;
			}
			awsui.ajax.request({
				url: './jd',
				type: 'POST',
				dataType: 'json',
				alert: false,
				data: {
					sid: $("#sid").val(),
					cmd: 'CLIENT_BPM_FORM_PAGE_S_COMMONGRID_COPY_DATA',
					processInstId: $("#processInstId").val(),
					taskInstId: $("#taskInstId").val(),
					openState: $("#openState").val(),
					currentPage: $("#currentPage").val(),
					formItemDefId: formItemDefId,
					fieldTableBindId: $("#fieldTableBindId").val(),
					sourceRowBoId: sourceRowBoId,
					cpCount: val
				},
				success: function (r) {
					if (r.result == "ok") {
						$.simpleAlert(r.msg, r.result);
						// 刷新
						AWSGrid.refreshData(boDefId, boDefName, false);
					} else {
						AWSFormUI.showErrorMsg(r);
					}
					return false;
				}
			});
		}, function () {
		});
	},
	/**
	 * 参考录入
	 */
	insertData: function (boDefId, boDefName, dicName, dictTitle, formItemDefId, isSaveForm) {
		if (this.hasUnsavedData(boDefName)) {
			return;
		}
		var bindVal = awsui.encode(AWSForm.getFormData());
		var fieldTableBoItemNames = "";
		if ($("#isMainForm").val() == "true") {
			fieldTableBoItemNames = $("#fieldTableBoItemNames").val();
		} else {
			fieldTableBoItemNames = parent.$("#fieldTableBoItemNames").val();
		}
		if (fieldTableBoItemNames != '') {
			var fieldTableArr = fieldTableBoItemNames.split("|");
			if (fieldTableArr[fieldTableArr.length - 1] != ' ') {
				bindVal = $("#formData").val();
			}
		}
		if (isSaveForm) {
			if ($("#isMainForm").val() != "true" && $("#isCreate").val() == 'true') {
				$.simpleAlert(请先保存数据);
				return false;
			}
			if ($("#isMainForm").val() == "true" && AWSFormUtil.checkModifyState()) {
				$.simpleAlert(请先保存数据);
				return false;
			}
		}
		var config = {
			multiple: false,
			dictionryName: dicName
		};
		var dialogHeight = $(window).height() - 50;
		if (dialogHeight > 507) {
			dialogHeight = 507;
		}
		FrmDialog.open({
			title: dictTitle,
			width: 800,
			height: dialogHeight,
			url: "./w",
			data: {
				sid: $("#sid").val(),
				cmd: 'CLIENT_UI_XMLDICT_OPEN',
				config: awsui.encode(config),
				appId: $("#appId").val(),
				condition: '',
				pageIndex: 1,
				bindValue: BASE64.encoder(bindVal),
				boId: boDefId,
				processInstId: $("#processInstId").val(),
				taskInstId: $("#taskInstId").val(),
				formItemDefId: formItemDefId,
				containerId: "",
				containerType: "copy2grid"
			},
			buttons: [{
				text: 确定,
				cls: "blue",
				handler: function () {
					var ids = $("#id-awsui-win-frm-2013-frm").contents().find("form[name='frmMain']").get(0).ids.value;
					if (ids == "") {
						$.simpleAlert(请选择记录, "info", 2000);
						return false;
					}
					//js 插入前
					$("#id-awsui-win-frm-2013-frm").get(0).contentWindow.jsBefore();
					var result = $("#id-awsui-win-frm-2013-frm").get(0).contentWindow.insertData();
					if (result.res == "1") {
						//js 插入后
						$("#id-awsui-win-frm-2013-frm").get(0).contentWindow.jsAfter();
						AWSGrid.getGrid(boDefName).awsGrid("quitEditMode");
						AWSGrid.refreshData(boDefId, boDefName, false, false);
						if (result.msg != '') {
							$.simpleAlert(result.msg, "warning", 5000);
						} else {
							FrmDialog.close();
						}
					} else {
						//$.simpleAlert(操作失败, "info");
					}
				}
			}, {
				text: 取消,
				handler: function () {
					FrmDialog.close();
				}
			}]
		});
	},
	getGridData: function (boDefName, isShowMsg, isValidateForm) {
		var gridData = [];
		var grid = this.getGrid(boDefName);
		grid.awsGrid("quitEditMode");
		var m = grid.awsGrid("getData");
		if (m != null) {
			gridData = this.getGridDataAndCheckData(boDefName, m, isValidateForm);
			if (gridData === false) {
				return false;
			}
		}
		m = grid.awsGrid("getEditData");
		if (m == null) {
			$.simpleAlert("close");
			if (isShowMsg) {
				$.simpleAlert(没有被修改的数据, "info");
			}
			return null;
		}
		if (gridData.msg) {
			m.msg = gridData.msg;
		}
		return m;
	},
	getGridDataAndCheckData: function (boDefName, m, isValidateForm) {
		var gridData = [];
		var msg = ""; // 延时返回结果
		for (var i = 0, len = m.length; i < len; i++) {
			rowData = {};
			var rec = m[i];
			rec.rowIndx = i;
			var columns = AWSGrid.getObject(boDefName).getColumnsOrderArray();
			for (var j = 0; j < columns.length; j++) {
				var fieldName = columns[j];
				// 跳过第二列checkbox字段
				if (fieldName == '1' || fieldName == 'selectedRow') {
					continue;
				}
				if (fieldName != '') {
					var cellValue = rec[fieldName];
					//已经显示的列，这些列需要校验
					if (isValidateForm && AWSGrid.getObject(boDefName).getColumnType(fieldName) != undefined) {
						var validateValue = AWSGrid.getObject(boDefName).validateGridData(boDefName, fieldName, cellValue, rec);
						if (!validateValue) {//调用校验方法
							return false;
						} else if (typeof (validateValue) == "string") {
							gridData.msg = validateValue;
						}
					}
					if (String.valueOf(cellValue) != '') {
						rowData[fieldName] = cellValue;
					}
				}
			}
			gridData.push(rowData);
		}
		return gridData;
	},
	renderCheckbox: function (ui, boDefName) {
		var rowData = ui.rowData;
		var isRemove = rowData.FORM_EDITGRID_DATA_ATTR_COLUMN.remove;
		if (isRemove == false) {//不能删除
			rowData.AWS_Grid_noCheckbox = true;
			return "";
		} else {
			var isCheck = (rowData.selectedRow != null && rowData.selectedRow == true) ? true : false;
			return "<input type='checkbox' " + (isCheck ? "checked=checked" : "") + " />";
		}
	},
	getFieldTableBindId: function () {
		if ($("#fieldTableBindId").length > 0) {
			var fieldTableBindId = $("#fieldTableBindId").val();
			if (fieldTableBindId == "" || fieldTableBindId == null) {
				if ($("#rowBoId").length > 0) {
					fieldTableBindId = $("#rowBoId").val();
				}
			} else if (fieldTableBindId != $("#rowBoId").val()) {
				fieldTableBindId = $("#rowBoId").val();
			}
			return fieldTableBindId;
		} else {
			return "";
		}
	},
	hasUnsavedData: function (boDefName) {
		AWSGrid.getGrid(boDefName).awsGrid("quitEditMode");
		var $tr = AWSGrid.getGrid(boDefName).awsGrid("getEditData");
		if ($tr != null && $tr.length > 0) {
			$.simpleAlert(请先保存子表数据, "info");
			return true;
		} else {
			return false;
		}
	},
	bindingEvent: function (boDefName) {
		var $grid = AWSGrid.getGrid(boDefName);
		$grid.on("awsgridrowselect", function (evt, ui) {
			var rowIndx = ui.rowIndxPage, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
			var m = $grid.awsGrid("getSelectRowIndx");
			if (m.length > 0) {
				$("#" + boDefName).find("button[id$='_Btn_Remove']").attr("style", "display:inline-block !important");
			} else {
				$("#" + boDefName).find("button[id$='_Btn_Remove']").hide();
			}
			try {
				if (checkGridFnEventExist(boDefName, "_rowselect")) {
					eval(boDefName + "_rowselect(rowIndx, colIndx, column, dataModel, data)");
				}
			} catch (e) {
			}
		});
		$grid.on("awsgridrowunselect", function (evt, ui) {
			var rowIndx = ui.rowIndxPage, data = ui.dataModel.data;
			var m = $grid.awsGrid("getSelectRowIndx");
			if (m.length > 1) {
				$("#" + boDefName).find("button[id$='_Btn_Remove']").attr("style", "display:inline-block !important");
			} else {
				$("#" + boDefName).find("button[id$='_Btn_Remove']").hide();
			}
		});
		$grid.on("awsgrideditkeydown", function (evt, ui) {
			if (evt.keyCode == $.ui.keyCode.ENTER) {
				var data = ui.data, dataIndx = ui.dataIndx, colIndx = ui.colIndx, rowIndx = ui.rowIndx;
				if (data.length == rowIndx + 1) {
					return;//最后一行不触发
				}
				$grid.awsGrid("editCell", {colIndx: colIndx, rowIndx: rowIndx + 1});
			}
		});
		$grid.on("awsgridcellclick", function (evt, ui) {
			var rowIndx = ui.rowIndxPage, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
			var check = ui.$td.find("input[type=checkbox]");
			if (column && column.dataIndx == 1) {
				if (data[rowIndx]["selectedRow"]) {
					$grid.awsGrid("selection", {
						type: 'row',
						method: 'remove',
						rowIndx: rowIndx
					});
				} else {
					$grid.awsGrid("selection", {
						type: 'row',
						method: 'add',
						rowIndx: rowIndx
					});
				}
				evt.stopPropagation();
				return false;
			}
			//事件设置了只读，则不能编辑
			var rowData = data[rowIndx];
			var isReadonly = rowData.FORM_EDITGRID_DATA_ATTR_COLUMN.readonly;
			if (isReadonly) {
				return false;
			}
			try {
				if (checkGridFnEventExist(boDefName, "_cellclick")) {
					eval(boDefName + "_cellclick(rowIndx, colIndx, column, dataModel, rowData, data)");
				}
			} catch (e) {
			}
		}),
			// 编辑状态键盘事件
			$grid.on("awsgridcelleditkeydown", function (evt, ui) {
				var rowIndx = ui.rowIndxPage, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
				var $cell = ui.$cell, $td = ui.$td;
				try {
					if (checkGridFnEventExist(boDefName, "_celleditkeydown")) {
						eval(boDefName + "_celleditkeydown(rowIndx, colIndx, column, dataModel, data, $cell, $td)");
					}
				} catch (e) {
				}
			});
		// 退出编辑状态时的事件(修改显示)
		$grid.on("awsgridquiteditmode", function (evt, ui) {
			// 不按Esc 或者 Tab
			if (evt.keyCode != 27 && evt.keyCode != 9) {
				$grid.awsGrid("saveEditCell");
			}
			// 编辑后事件
			var rowIndx = ui.$td.parent().attr("pq-row-indx"), colIndx = ui.$td.attr("pq-col-indx"), dataModel = ui.dataModel, data = dataModel.data;
			var editData = ui.editData;
			try {
				if (checkGridFnEventExist(boDefName, "_afteredit")) {
					eval(boDefName + "_afteredit(rowIndx, colIndx, dataModel, data)");
				}
			} catch (e) {
			}
		});
		$grid.on("awsgridrefresh", function (evt, ui) {
			// 表格刷新事件
			var dataModel = ui.dataModel, data = dataModel.data;
			var m = $grid.awsGrid("getSelectRowIndx");
			if (m.length > 0) {
				$("#" + boDefName).find("button[id$='_Btn_Remove']").show();
			} else {
				$("#" + boDefName).find("button[id$='_Btn_Remove']").hide();
			}
			try {
				if (checkGridFnEventExist(boDefName, "_refresh")) {
					eval(boDefName + "_refresh(dataModel, data)");
				}
			} catch (e) {
			}
			bindUIEvent(ui, boDefName);
			var rows = ui.data.length;
			for (var i = 0; i < rows; i++) {
				var rowStyle = ui.data[i].FORM_EDITGRID_DATA_ATTR_COLUMN.rowStyle;
				if (rowStyle != null && rowStyle != undefined && rowStyle != 'undefined' && rowStyle != '') {
					console.log(rowStyle);
					var style = {};
					rowStyle = rowStyle.replace(/"([^"]*)"/g, "'$1'");
					rowStyle = rowStyle.substring(rowStyle.indexOf("'") + 1, rowStyle.lastIndexOf("'"));
					var styleArr = rowStyle.split(";");
					for (var j = 0; j < styleArr.length; j++) {
						if (styleArr[j] != null && styleArr[j].trim() != '') {
							style[styleArr[j].substring(0, styleArr[j].indexOf(':'))] = styleArr[j].substring(styleArr[j].indexOf(':') + 1);
						}
					}
					var $tr = $grid.awsGrid("getRow", {
						rowIndxPage: i
					});
					$($tr).find('td').each(function (i) {
						if (i >= 2) {
							$(this).css(style);
						}
					});
				}
			}
			//处理awsui-qtip
			var textDiv = $grid.find(".pq-td-div.pq-wrap-text");
			var isChrome = $.browser.isChrome;
			textDiv.each(function () {
				var obj = $(this);
				var baseScrollWidth = this.scrollWidth;
				var baseText = obj.text();
				if (isChrome) { //chrome下更精准
					if (obj.outerWidth() < this.scrollWidth) {
						obj.attr("awsui-qtip", "text:'" + baseText + "',position:'top'");
					}
				} else {
					if (obj.children().length == 0) { //火狐或ie，复杂dom会清空
						obj.text(baseText + "_");//其他浏览器需加字符来判断
						if (baseScrollWidth != this.scrollWidth && obj.outerWidth() < this.scrollWidth) {
							obj.attr("awsui-qtip", "text:'" + baseText + "',position:'top'");
						}
						obj.text(baseText);//其他浏览器还原字符 （重点号）
					}
				}
			});
		});
		$grid.on("awsgridrender", function (evt, ui) {
			var rowIndx = ui.rowIndxPage, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		});
		$grid.on("awsgridload", function (dataModel, data) {
			if (checkGridFnEventExist(boDefName, "_load")) {
				eval(boDefName + "_load(dataModel, data)");
			}
		});
		//查找上传按钮，绑定一下上传事件
		$("#" + boDefName).find("button[type='button'][id$='Btn_ImportExcel']").each(function () {
			AWSGridUtil.initUploadBtnEvent(this);
		});
	},
	setEditGridWidth: function (boDefName) {
		var c = $("div[id='" + boDefName + "']").parent();
		var cWidth = c.width();
		var $grid = AWSGrid.getGrid(boDefName);
		if ($grid) {
			$grid.awsGrid("option", "width", cWidth);
			$grid.awsGrid("refresh");
		}
		var btn = c.find("button.form-editgrid-toolbar-title");
		if (btn.length > 0) {
			var div = btn.parent().parent();
			var span = btn.parent();
			var spanWidth = span.width();
			var title = span.val();
			div.append("<div class='form-editgrid-toolbar-title' style='left: 718px;'>" + title + "</div>");
			span.remove();
		}
		return false;
	},
	//检测Ajax子表的工具条是不是没有可见的按钮，没有话的隐藏工具条
	checkToolbar: function () {
		for (var i = 0; i < this.list.length; i++) {
			var boDefName = this.list[i];
			var grid = $("#" + boDefName);
			var toolbar = grid.find(".aws-grid-toolbar");
			if (toolbar.length == 0) {
				continue;
			}
			var toolbarHeight = toolbar.outerHeight();
			var allHidden = true;
			toolbar.find("button").each(function () {
				var btn = $(this);
				if (btn.is(":visible")) {
					allHidden = false;
				}
			});
			if (allHidden) {
				toolbar.hide();
				grid.height(grid.height() - toolbarHeight);
				grid.awsGrid("refresh");
			}
		}
	},
	advancedSearchRest: function (formItemId) {
		$("#popbox_" + formItemId + " input[id*='OBJ_']").each(function () {
			if ($(this).val() != '') {
				$(this).val("");
			}
		});
		$("#popbox_" + formItemId + " select").each(function () {
			if ($(this).val() != '') {
				$(this).customSelect("");
			}
		});
		$("#popbox_" + formItemId + " input.dict").each(function () {
			if ($(this).val() != '') {
				$(this).val("");
			}
		});
		$("#popbox_" + formItemId + " input[type='radio']").each(function () {
			$(this).check("option", "checked", false);
		});
		$("#popbox_" + formItemId + " input[type='checkbox']").each(function () {
			$(this).check("option", "checked", false);
		});
	},
	popSearcher: function (formItemId, obj) {
		$('#popbox_' + formItemId).appendTo("body");
		$("#popbox_" + formItemId).show();
		$("#popbox_" + formItemId).popbox({target: obj, width: 'auto', height: 'auto'});
		$("#popbox_" + formItemId).css("z-index", 6);
		$("#popbox_" + formItemId).css("overflow", "visible");
		//var containerWidth = $("#popbox_" + formItemId).find("td.dwSenTdR:first").width();
		var setselect2Width = function (sel) {
			sel.next().width("102%");
		}
		$("#popbox_" + formItemId).find("select").each(function () {
			setselect2Width($(this));
		});
		if (typeof initMultipleComboBox === 'function') {
			if (!isInitMultipleComboBox) {
				initMultipleComboBox();
				isInitMultipleComboBox = true;
			}
		}
	},
	searchData: function (boDefName, formItemId) {
		if (boDefName == undefined) {
			return;
		}
		var grid = AWSGrid.getGrid(boDefName);
		if (grid) {
			var dataModel = grid.awsGrid("option").dataModel;
			dataModel.curPage = 1;
			grid.awsGrid("option", {
				dataModel: dataModel
			});
			grid.awsGrid("refreshDataAndView");
		}
		$("#popbox_" + formItemId).popbox("close");
	},
	getDataSummary: function (boDefName) {
		var curPageData = "";
		var grid = AWSGrid.getGrid(boDefName);
		if (grid) {
			var girdObj = AWSGrid.getGrid(boDefName).awsGrid('option');
			if (girdObj.dataModel.data) {
				curPageData = awsui.encode(girdObj.dataModel.data);
			}
		}
		var summaryData;
		awsui.ajax.request({
			url: './jd',
			type: 'POST',
			dataType: 'json',
			data: {
				sid: $("#sid").val(),
				cmd: 'CLIENT_BPM_FORM_PAGE_S_EDITGRID_GET_DATA_SUMMARY',
				processInstId: $("#processInstId").val(),
				taskInstId: $("#taskInstId").val(),
				openState: $("#openState").val(),
				formItemDefId: $("#AWSGridFormItemDefID-" + boDefName).val(),
				fieldTableBindId: "",
				condition: AWSGrid.getGridCondition($("#AWSGridFormItemDefID-" + boDefName).val()),
				curPageData: curPageData
			},
			ok: function (r) {
				summaryData = r.data.summaryData;
			},
			err: function (r) {
				alert(r);
			}
		});
		return summaryData;
	},
	getGroupDisplayVal: function (boDefName, boItemDefName, val, firstRowData) {
		if (firstRowData) {
			if (firstRowData[boItemDefName + "_DISPLAYVALUE"])
				return firstRowData[boItemDefName + "_DISPLAYVALUE"];
		}
		var config = AWSGrid.getObject(boDefName).getColumnConfig(boItemDefName);
		if (config) {
			var data = config.data;
			if (data) {
				for (var i in data) {
					var row = data[i];
					if (row.value == val) {
						return row.label;
					}
				}
			}
		}
		return val;
	}
};
var datelang = {
	en: "en",
	cn: "zh-cn",
	big5: "zh-tw"
};

function bindUIEvent(ui, boDefName) {
	var cks = $(".aws-grid-cell .awsui-checkbox");
	cks.each(function () { // 如果一列只有一个选项，则隐藏label，并且居中显示
		if ($(this).parent().children().length == 2) {
			$(this).parent().css("text-align", "center");
			$(this).next().hide();
		}
	});
	cks.off("click").on("click", function () {
		var isChecked = $(this).prop("checked");
		var rowIndx = $(this).parent().parent().parent().attr("pq-row-indx");　// 行号
		var id = $(this).attr("id"); // 列号
		var separator = $(this).attr("separator");
		var data = ui.data;
		var record = data[rowIndx];
		var val = $(this).attr("value");
		var arr = new Array();
		if (record[id] != "") {
			arr = record[id].split(separator);
		}
		if (isChecked && $.inArray(val, arr) == -1) {
			arr.push(val);
		} else if (!isChecked && $.inArray(val, arr) > -1) {
			arr.splice($.inArray(val, arr), 1);
		}
		record[id] = arr.toString();
		if (separator.indexOf(",") != 0) {
			record[id] = record[id].replace(/,/g, separator);
		}
		AWSGrid.getGrid(boDefName).awsGrid("setEditData", record);
	});
}

var AWSGridEditor = {
	Text: function (ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip) {
		$("#awsui_tooltip").remove();
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
		var record = AWSGrid.getGrid(boDefName).awsGrid("getRowData", rowIndx);
		var dataCell = $.trim(data[rowIndx][colIndx]).replace(/'/g, "&apos;").replace(/"/g, "&quot;");
		if (tooltip == undefined) {
			tooltip = "";
		}
		if (uiId == "AWSUI.Text") {
			var dataType, ccId, sql, pageSize, source, query;
			query = $("#Grid_" + boDefName + boItemDefName).val();
			if (uiSetting && uiSetting.search == 1) {
				$cell.append("<input title='" + tooltip + "' " + componentExtendCode + " style='border:0px;outline:none;width:90%;' type='text' id='Grid_" + boDefName + boItemDefName + "' value='" + dataCell + "'/>");
				$cell.children("input").attr("placeholder", uiSetting.placeholder);
				var opt = {};
				var url = "./jd?sid=" + $("#sid").val() + "&cmd=CLIENT_UI_TEXT_LIVESEARCH&config=" + encodeURIComponent(awsui.encode(uiSetting)) + "&opt=";
				new LiveSearch("Grid_" + boDefName + boItemDefName, $("#sid").val(), opt, url);
			} else {
				$cell.append("<input title='" + tooltip + "' " + componentExtendCode + " style='padding-left:0px;' id='Grid_" + boDefName + boItemDefName + "' class='aws-grid-editor-default' type='text' value='" + dataCell + "'>");
				$cell.children("input").attr("placeholder", uiSetting.placeholder);
			}
		} else {
			var align = "";
			if (uiId == "AWSUI.Number") {
				align = "text-align: right;";
			}
			$cell.append("<input  title='" + tooltip + "' " + componentExtendCode + " style='" + align + "padding-left:0px;' id='Grid_" + boDefName + boItemDefName + "' class='aws-grid-editor-default' type='text' value='" + dataCell + "'>");
			$cell.children("input").attr("placeholder", uiSetting.placeholder);
			// 编辑状态下，取消input的禁选状态
			$(document).off("selectstart").on("selectstart", "input", function () {
				return true;
			});
		}
	},
	Textarea: function (ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip) {
		$("#awsui_tooltip").remove();
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
		var dataCell = $.trim(data[rowIndx][colIndx]);
		if (tooltip == undefined) {
			tooltip = "";
		}
		var flexH = AWSGrid.getGrid(boDefName).awsGrid("option").flexHeight;
		var height = $("#" + boDefName + " tr[pq-row-indx=" + rowIndx + "]").height();
		var contH = $("#" + boDefName).find(".pq-cont").height();
		height = contH > height ? height : contH;//最大高度
		if (!flexH) { //如果非自动高度
			var minH = uiSetting.listHeight == "" ? "50" : uiSetting.listHeight;
			height = minH < height ? height : minH;//最小高度
		}
		var inputId = "Grid_" + boDefName + boItemDefName;
		$cell.append("<textarea title='" + tooltip + "' " + componentExtendCode + " style='height:" + height + "px;width:100%;margin-top:-1px;margin-left:-1px;outline:none;border:1px solid #63abf7;'>" + dataCell + "</textarea>");
		$cell.children("textarea").attr("placeholder", uiSetting.placeholder);
	},
	Currency: function (ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip) {
		$("#awsui_tooltip").remove();
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
		var record = AWSGrid.getGrid(boDefName).awsGrid("getRowData", rowIndx);
		var dataCell = $.trim(data[rowIndx][colIndx]);
		var classStyle = "";
		var style = "";
		if (uiId == "AWSUI.Currency") {
			if (uiSetting.currencySymbol == "￥") {
				classStyle = "RMB";
			} else if (uiSetting.currencySymbol == "$") {
				classStyle = "dollar";
			} else if (uiSetting.currencySymbol == "HK") {
				classStyle = "hk_RMB";
			} else if (uiSetting.currencySymbol == "EUR") {
				classStyle = "EUR";
			} else if (uiSetting.currencySymbol == "other") {
				style = "padding-left: 16px !important;background: transparent url(" + uiSetting.symbol + ") no-repeat left center !important;";
			}
			if (tooltip == undefined) {
				tooltip = "";
			}
			var num = "", cents = "";
			if (dataCell.indexOf(".") > 0) {
				num = dataCell.substring(0, dataCell.indexOf("."));
				cents = dataCell.substring(dataCell.indexOf("."));
			} else {
				num = dataCell;
			}
			for (var i = 0; i < Math.floor((num.length - (1 + i)) / 3); i++) {
				num = num.substring(0, num.length - (4 * i + 3)) + ',' + num.substring(num.length - (4 * i + 3));
			}
			value = num + cents;
			$cell.append("<input title='" + tooltip + "' " + componentExtendCode + " style='text-align: right;width:" + ($cell.width() - 20) + "px; " + style + "' id='Currency_" + boDefName + boItemDefName + "' class='aws-grid-editor-default " + classStyle + "' type='text' value='" + dataCell + "'/>");
			$cell.children("input").attr("placeholder", uiSetting.placeholder);
			UIUtil.formatCurrency('Currency_' + boDefName + boItemDefName, uiSetting);
		} else {
			AWSGridEditor.Text(ui, boDefName, boItemDefName, uiId, uiSetting, tooltip);
		}
	},
	RadioGroups: function (ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip) {
		$("#awsui_tooltip").remove();
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
		var record = AWSGrid.getGrid(boDefName).awsGrid("getRowData", rowIndx);
		var dataCell = realValue = $.trim(data[rowIndx][colIndx]);
		var isSingle = true;
		if (uiId == "AWSUI.RadioGroups") {
			isSingle = false;
		}
		var separated = uiSetting.separator || ",";
		var cellData = dataCell.split(separated);
		dataCell = UIUtil.getGridComboxValue(cellData, uiSetting.data, isSingle, separated);
		if (dataCell == undefined) {
			dataCell = "";
		}
		if (tooltip == undefined) {
			tooltip = "";
		}
		$cell.append("<input title='" + tooltip + "' event=" + componentExtendCode + " style='border:0px;outline:none;width:100%;' type='text' id='Grid_" + boDefName + boItemDefName + "' value='" + cellData + "'/>");
		var disable = false;
		if ($("#Grid_" + boDefName + boItemDefName).attr("disabled") || $("#Grid_" + boDefName + boItemDefName).attr("disabled") == "disabled") {
			disable = true;
		}
		$("#Grid_" + boDefName + boItemDefName + "_menu").remove();
		if (uiSetting.dataType) {
			$("#Grid_" + boDefName + boItemDefName).combobox({
				height: 22,
				width: '100%',
				target: $("#Grid_" + boDefName + boItemDefName),
				multiple: isSingle,
				seperator: uiSetting.separator,
				listWidth: '100%',
				listHeight: 180,
				editable: false,
				disable: disable,
				data: uiSetting.data
			});
			$("#Grid_" + boDefName + boItemDefName).combobox("option", "value", realValue);
			$("#Grid_" + boDefName + boItemDefName).attr("boName", boDefName);
			// 回显combobox
		}
	},
	CheckboxGroups: function (ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip) {
		$("#awsui_tooltip").remove();
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
		var record = AWSGrid.getGrid(boDefName).awsGrid("getRowData", rowIndx);
		var dataCell = realValue = $.trim(data[rowIndx][colIndx]);
		var isSingle = true;
		var separated = ",";
		if (uiId == "AWSUI.RadioGroups") {
			isSingle = false;
			separated = "";
		} else {
			separated = uiSetting.separator;
		}
		if (tooltip == undefined) {
			tooltip = "";
		}
		var cellData = dataCell.split(separated);
		if (uiSetting.data.length > 3) {
			dataCell = UIUtil.getGridComboxValue(cellData, uiSetting.data, isSingle, separated);
			if (dataCell == undefined) {
				dataCell = "";
			}
			$cell.append("<input title='" + tooltip + "' event=" + componentExtendCode + " style='border:0px;outline:none;width:100%;' type='text' id='Grid_" + boDefName + boItemDefName + "' value='" + cellData + "'/>");
			var disable = false;
			if ($("#Grid_" + boDefName + boItemDefName).attr("disabled") || $("#Grid_" + boDefName + boItemDefName).attr("disabled") == "disabled") {
				disable = true;
			}
			$("#Grid_" + boDefName + boItemDefName + "_menu").remove();
			if (uiSetting.dataType) {
				$("#Grid_" + boDefName + boItemDefName).combobox({
					height: 22,
					width: '100%',
					target: $("#Grid_" + boDefName + boItemDefName),
					multiple: isSingle,
					seperator: uiSetting.separator,
					listWidth: '100%',
					listHeight: 180,
					editable: false,
					disable: disable,
					data: uiSetting.data
				});
				$("#Grid_" + boDefName + boItemDefName).combobox("option", "value", realValue);
				$("#Grid_" + boDefName + boItemDefName).attr("boName", boDefName);
				// 回显combobox
			}
		}
	},
	Select2: function (ui, boDefName, boItemName, uiId, config, componentExtendCode, tooltip) {
		$("#awsui_tooltip").remove();
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndx, colIndx = ui.colIndx;
		var record = AWSGrid.getGrid(boDefName).awsGrid("getRowData", rowIndx);
		var value = record[boItemName];
		var inputId = "Grid_" + boDefName + boItemName;
		var select = $("<select title='" + tooltip + "' type='text' id='" + inputId + "' value='" + value + "'" + componentExtendCode + "></select>");
		select.data("colIndxNum", colIndx); // 列号，getData存显示值用
		$cell.append(select);
		var multiple = config.multiple ? config.multiple : false;
		var initSelect2 = function (inputId, config) { //渲染方法
			var select = $("#" + inputId);
			var editable = config.editable == true;
			var opt = {
				width: "100%",
				multiple: multiple,
				placeholder: config.placeholder || '请选择',
				allowClear: true,
				tags: editable,
				data: config.dataSource
			};
			select.select2(opt);
			var separator = config.separator ? config.separator : ",";
			select.data("separator", separator); // 标记分隔符
			value = value || ""; // 没有默认值的时候，确保默认为空
			var arr = value.split(separator);
			if (arr.length > 0) { // 添加用户编辑的选项
				var html = "";
				for (var i = 0; i < arr.length; i++) {
					var val = arr[i];
					if (val == null || val == "") {
						continue;
					}
					if (select.find("option[value=\"" + val + "\"]").length == 0) {
						html += "<option  data-select2-tag=\"true\" value=\"" + val + "\">" + val + "</option>";
					}
				}
				select.append(html);
			}
			select.val(multiple ? arr : value).trigger("change"); // 触发级联
			var span = select.next();
			var selection = span.find(".select2-selection");
			
			function fixSelect2() {
				$(".select2-selection--single .select2-selection__clear").css("top", "4px");
				$(".select2-selection--multiple .select2-selection__clear").css("margin-right", "0px");
			}
			
			selection.find(".select2-selection__rendered").attr("style", "line-height:24px !important;")
			span.css("top", "-1px").css("left", "-1px");
			selection.width(selection.width() + 2).height(25);
			selection.find("li.select2-selection__choice").css("margin-top", "3px").height(16);
			fixSelect2();
			select.on("change", function () {
				fixSelect2();
			});
		};
		if (Object.prototype.toString.call(config.data) == '[object Array]') { // 判断数据源是数组
			var newData = [];
			for (var i in config.data) {
				var temp = config.data[i];
				if (temp.id) {
					newData = config.data;
					break;
				}
				if (temp.value) {
					var item = {
						id: temp.value,
						text: temp.label
					};
					newData.push(item);
				}
			}
			config.dataSource = newData;
			initSelect2(inputId, config);
		} else { // 加载数据源
			var bindValue = "";
			if (config.cascade) {
				bindValue = {};
				var cascade = config.cascade;
				for (var k in config.cascade) { // 把要级联的数据分别转数组
					var id = cascade[k];
					var separator = $("#" + id).data("separator") || ",";
					var v = (data[id] + "").split(separator);
					bindValue[id] = v;
				}
				bindValue = JSON.stringify(bindValue)
			}
			awsui.ajax.request({
				type: "POST",
				url: "./jd",
				dataType: "json",
				data: {
					sid: $("#sid").val(),
					cmd: "CLIENT_UI_SELECT2_SOURCE",
					boEntityName: boDefName,
					boItemName: boItemName,
					config: BASE64.encoder(awsui.encode(config)),
					bindValue: bindValue
				},
				success: function (r) {
					config.dataSource = r; // 使用dataSource装载数据源是因为，data（sql）要在下次查询数据的时候使用
					$("#" + inputId).html("");
					initSelect2(inputId, config);
				}
			});
		}
	},
	Select: function (ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip) {
		$("#awsui_tooltip").remove();
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx, colIndxNum = ui.colIndxNum;
		var record = AWSGrid.getGrid(boDefName).awsGrid("getRowData", rowIndx);
		var isAdvance = uiSetting.isAdvance;
		var dataType = uiSetting.dataType;
		// 0表示常量，1表示sql数据
		var isMultiple = false;
		// false表示可多选true表示单选
		var separated = isAdvance ? uiSetting.separator : ",";
		// 分隔符
		var dataCell = realValue = $.trim(data[rowIndx][colIndx]);
		var disable = false;
		if (componentExtendCode.indexOf("disabled") >= 0) {
			disable = true;
		}
		var editable = false;
		/**
		 *渲染组件
		 */
		var inputId = "Grid_" + boDefName + boItemDefName;
		var displayValue = $("tr[pq-row-indx=" + rowIndx + "]").find("#" + boItemDefName).html();
		var combo = $("<input title='" + tooltip + "' style='border:0px;outline:none;width:100%;' type='text' id='" + inputId + "' value='" + dataCell + "' displayValue='" + displayValue + "'/>");
		combo.attr("event", componentExtendCode);
		var cellData = dataCell.split(separated);
		if (isAdvance) {
			isMultiple = uiSetting.multiple;
			// false表示可多选true表示单选
			separated = uiSetting.separator;
			// 分隔符
			editable = uiSetting.editable;
			if (componentExtendCode.indexOf("readonly") >= 0) {
				editable = false;
			}
			// 是否只读 表示可修改true 表示只读 false
			if (uiSetting.data instanceof Array) {
				dataCell = UIUtil.getGridComboxValue(cellData, uiSetting.data, isMultiple, separated);
			}
			if (dataCell == undefined) {
				dataCell = "";
			}
			$("#" + inputId + "_menu").remove();
			if (tooltip == undefined) {
				tooltip = "";
			}
		}
		/**
		 *初始化组件，绑定事件
		 */
		var initCombobox = function (source) {
			var combobox = $("#" + inputId).combobox({
				height: 22,
				source: source,
				width: '100%',
				multiple: isMultiple,
				listWidth: parseInt(uiSetting.listWidth),
				seperator: separated,
				placeholder: uiSetting.placeholder,
				listHeight: parseInt(uiSetting.maxHeight),
				editable: editable,
				disable: disable,
				autoFocus: false,
				// selectVal : '',
				select: function (item, data) {
					var value = data.value;
					var changeEvent = window.onComboboxChangeEvent;
					if (changeEvent) {
						window.onComboboxChangeEvent(boItemDefName, $(this), value);
					}
					// 把dataSource放到对应的td，供render使用
					var rowIndx = $("#" + inputId).data("rowIndx");
					var colIndxNum = $("#" + inputId).data("colIndxNum");
					if (item != null) {
						var dataSource = item.dataSource;
						$("tr[pq-row-indx=" + rowIndx + "] td[pq-col-indx=" + colIndxNum + "]").data("dataSource", dataSource);
					}
				}
			});
			$("#" + inputId).data("rowIndx", rowIndx);
			$("#" + inputId).data("colIndxNum", colIndxNum);
		};
		var isCombo = true;
		if (dataType == "sampleText") {//常量
			if (isAdvance) {
				$cell.append(combo);
				initCombobox(uiSetting.data);
			} else {
				var str = "";
				var configData = uiSetting.data;
				if (configData.length > 0 && UIValidate.isNullable(boDefName, boItemDefName, uiSetting)) {
					str += "<option value=''></option>";
				}
				for (var i = 0; i < configData.length; i++) {
					if (dataCell == configData[i].value) {
						str += "<option value='" + configData[i].value + "' selected>" + configData[i].label + "</option>";
					} else {
						str += "<option value='" + configData[i].value + "'>" + configData[i].label + "</option>";
					}
				}
				isCombo = false;
				$("<select title='" + tooltip + "' " + componentExtendCode + " style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px' >" + str + "</select>").appendTo($cell);
				$cell.children("select").attr("placeholder", uiSetting.placeholder);
			}
		} else if (dataType == "dictKey" || dataType == "json") { // dict,json
			$cell.append(combo);
			var tempConf = uiSetting;
			if (tempConf.custom) {
				initCombobox(uiSetting.data);
			} else {
				tempConf.data = "";
				tempConf.dataSource = "";
				var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_UI_COMBOBOX_SOURCE&bindValue=&boEntityName=" + boDefName + "&boItemName=" + boItemDefName + "&config=" + encodeURIComponent(awsui.encode(tempConf)) + "&query=" + dataType + "&cascadeValue=";
				initCombobox(url);
			}
		} else {//sql数据源
			//判断是否级联，若级联则绑定事件；
			$cell.append(combo);
			if (uiSetting.cascade && uiSetting.cascade != "") {
				var cascade = uiSetting.cascade;
				var cascadeId = "";
				for (var o in cascade) {
					cascadeId += o + ";";
				}
				cascadeId = cascadeId.toLocaleUpperCase();
				var allCascade = AWSForm.getFormData($('#frmMain'), cascadeId.replace(/\$/g, ""));
				var cascadeComboboxReset = function () {
					var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_UI_COMBOBOX_SOURCE&bindValue=&boEntityName=" + boDefName + "&boItemName=" + boItemDefName + "&config=" + encodeURIComponent(awsui.encode(uiSetting)) + "&query=&cascadeValue=" + encodeURIComponent(JSON.stringify(allCascade));
					initCombobox(url);
				};
				var isArray = function (obj) {
					return Object.prototype.toString.call(obj) === '[object Array]';
				};
				var cascadeValueStr = "";
				for (var o in cascade) {
					var cascadeValue = [];
					if (isMultiple) {
						query = "multiple";
					}
					cascadeValue = [];
					var fieldName = cascade[o].toLocaleUpperCase();
					var cascadeValueData = data[rowIndx][fieldName];
					if ($("#" + cascade[o]) && $("#" + fieldName).attr("separator")) {
						cascadeValueData = cascadeValueData.split($("#" + fieldName).attr("separator"));
					} else {
						cascadeValueData = cascadeValueData.split(",");
					}
					if (isArray(cascadeValueData)) {
						for (var i = 0; i < cascadeValueData.length; i++) {
							cascadeValue.push(cascadeValueData[i]);
						}
					} else {
						cascadeValue.push(cascadeValueData);
					}
					allCascade[fieldName] = cascadeValue;
					//过滤旧数据
					cascadeValueStr += cascadeValue + ",";
					var oldValues = realValue.split(separated);
					var newValues = "";
					for (var r in oldValues) {
						if (cascadeValueStr.indexOf(oldValues[r]) > -1) {
							newValues += oldValues[r] + separated;
						}
					}
					if (newValues.length > 0) {
						newValues = newValues.substr(0, newValues.length - 1);
					}
					combo.attr("value", newValues);
				}
				cascadeComboboxReset();
			} else {
				$("#" + inputId).val() == "";
				var query = $("#" + boItemDefName).val();
				var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_UI_COMBOBOX_SOURCE&bindValue=&boEntityName=" + boDefName + "&boItemName=" + boItemDefName + "&config=" + encodeURIComponent(awsui.encode(uiSetting)) + "&query=" + query + "&cascadeValue=";
				initCombobox(url);
			}
		}
		if (isCombo && realValue) {
			$("#" + inputId).setComboboxVal(realValue);
			$("#" + inputId).combobox("option", "value", realValue);
		}
		$("#" + inputId).attr("boName", boDefName);
		// 回显combobox
	},
	Date: function (ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip) {
		$("#awsui_tooltip").remove();
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
		var dc = $.trim(data[rowIndx][colIndx]);
		if (tooltip == undefined) {
			tooltip = "";
		}
		tooltip = tooltip.replace(/\s+/g, " ");
		$cell.css('padding', '0');
		var option = {
			changeMonth: true,
			changeYear: true,
			onClose: function () {
				$inp.focus();
			}
		};
		var config = {};
		config.minDate = uiSetting.minDate;
		config.maxDate = uiSetting.maxDate;
		config.doubleCalendar = uiSetting.showtype == "singleCalendar" ? false : true;
		var lang = $("#lang").val() || parent.$("#lang").val() || "cn";
		lang = datelang[lang];
		config.lang = lang;
		var set = uiSetting.advSetting;
		//高级配置
		if (set) {
			set = awsui.decode(set);
			config = $.extend(config, set);
		}
		var configStr = JSON.stringify(config);
		var isReadOnly = "";
		if (componentExtendCode.indexOf("readonly") < 0) {
			isReadOnly = " onfocus='WdatePicker(" + configStr + ")'";
		}
		tooltip = tooltip.length > 0 ? "awsui-qtip=\"text:'" + tooltip + "',position:'left'\"" : "";
		var $inp = $("<input " + tooltip + componentExtendCode + " type='text' style='text-align: center;padding:2px;border:0;vertical-align:bottom;width:90%;outline:none;' id='Grid_" + boDefName + boItemDefName + "' value='" + dc + "' " + isReadOnly + "/>").appendTo($cell).val(dc);
		if ($inp.parent().height() - 12 > $inp.height()) {
			$inp.height($inp.parent().height() - 12);
		}
		$cell.children("input").attr("placeholder", uiSetting.placeholder);
//		$('#Grid_' + boDefName + boItemDefName).datepicker(config);
//		$('#Grid_' + boDefName + boItemDefName).trigger("mousedown");
	},
	DateTime: function (ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip) {
		$("#awsui_tooltip").remove();
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
		var dc = $.trim(data[rowIndx][colIndx]);
		$cell.css('padding', '0');
		if (tooltip == undefined) {
			tooltip = " ";
		}
		tooltip = tooltip.replace(/\s+/g, " ");
		var config = {};
		config.minDate = uiSetting.minDate;
		config.maxDate = uiSetting.maxDate;
		config.doubleCalendar = uiSetting.showtype == "singleCalendar" ? false : true;
		config.dateFmt = uiSetting.dateFmt ? uiSetting.dateFmt : "yyyy-MM-dd HH:mm:ss";
		var lang = $("#lang").val() || parent.$("#lang").val() || "cn";
		lang = datelang[lang];
		config.lang = lang;
		var set = uiSetting.advSetting;
		//高级配置
		if (set) {
			set = awsui.decode(set);
			config = $.extend(config, set);
		}
		var configStr = JSON.stringify(config);
		var isReadOnly = "";
		if (componentExtendCode.indexOf("readonly") < 0) {
			isReadOnly = " onfocus='WdatePicker(" + configStr + ")'";
		}
		tooltip = tooltip.length > 0 ? " awsui-qtip=\"text:'" + tooltip + "',position:'left'\"" : "";
		var $inp = $("<input type='text' " + componentExtendCode + tooltip + "  id='Grid_" + boDefName + boItemDefName + "' style='text-align: center;padding:2px;border:0;vertical-align:bottom;width:90%;outline:none;' value='" + dc + "' " + isReadOnly + "/>").appendTo($cell).val(dc);
		if ($inp.parent().height() - 12 > $inp.height()) {
			$inp.height($inp.parent().height() - 12);
		}
		$cell.children("input").attr("placeholder", uiSetting.placeholder);
//		$("#Grid_" + boDefName + boItemDefName).datepicker({
//			doubleCalendar: config.doubleCalendar,
//			dateFmt: config.dateFmt,
//			lang: config.lang,
//			changeMonth: true,
//			changeYear: true,
//			onClose: function () {
//				$inp.focus();
//			}
//		});
//		$("#Grid_" + boDefName + boItemDefName).trigger("mousedown");
	},
	Time: function (ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip) {
		$("#awsui_tooltip").remove();
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
		var dc = $.trim(data[rowIndx][colIndx]);
		$cell.css('padding', '0');
		if (tooltip == undefined) {
			tooltip = " ";
		}
		tooltip = tooltip.replace(/\s+/g, " ");
		var dateFmt = uiSetting.dateFmt ? uiSetting.dateFmt : "HH:mm:ss";
		var lang = $("#lang").val() || parent.$("#lang").val() || "cn";
		lang = datelang[lang];
		var option = {
			dateFmt: dateFmt,
			changeMonth: true,
			lang: lang,
			onClose: function () {
				$inp.focus();
			}
		};
		var event = "";
		if (componentExtendCode.indexOf("readonly") < 0) {
			if (uiSetting.error) {
				componentExtendCode += " readonly";
			} else {
				event = " onfocus='WdatePicker({dateFmt : \"" + dateFmt + "\",lang : \"" + lang + "\"})'";
			}
		}
		tooltip = tooltip.length > 0 ? "awsui-qtip=\"text:'" + tooltip + "',position:'left'\" " : " ";
		var $inp = $("<input " + tooltip + componentExtendCode + " type='text' id='Grid_" + boDefName + boItemDefName + "' style='text-align: center;padding:2px;border:0;vertical-align:bottom;width:90%;outline:none;' value='" + dc + "' " + event + " />").appendTo($cell).val(dc);
		if ($inp.parent().height() - 12 > $inp.height()) {
			$inp.height($inp.parent().height() - 12);
		}
		$cell.children("input").attr("placeholder", uiSetting.placeholder);
	},
	Slider: function (ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip) {
		$("#awsui_tooltip").remove();
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
		var record = AWSGrid.getGrid(boDefName).awsGrid("getRowData", rowIndx);
		var dataCell = realValue = $.trim(data[rowIndx][colIndx]);
		$("#Slider_" + boDefName + boItemDefName + "_menu").remove();
		var min = uiSetting.min;
		var max = uiSetting.max;
		var minIncrement = uiSetting.minIncrement;
		if (minIncrement == undefined || minIncrement == '' || minIncrement == 0) {
			minIncrement = 1;
		}
		var forMax = Math.round((max - min) / minIncrement) + 1;
		var tags = [];
		for (var i = 0; i < forMax; i++) {
			data = {};
			if (i == 0) {
				data.label = min + "";
				data.value = min + "";
			} else if (i == forMax - 1) {
				data.label = max + "";
				data.value = max + "";
			} else {
				var addNum = parseInt(min) + minIncrement * i;
				data.label = addNum + "";
				data.value = addNum + "";
			}
			tags.push(data);
		}
		if (tooltip == undefined) {
			tooltip = "";
		}
		$cell.append("<input title='" + tooltip + "' " + componentExtendCode + " style='text-align: right;border:0px;width:100%;outline:none;' type='text' id='Slider_" + boDefName + boItemDefName + "' value='" + dataCell + "' />");
		$("#Slider_" + boDefName + boItemDefName).combobox({
			height: 22,
			width: '100%',
			target: $("#Slider_" + boDefName + boItemDefName),
			seperator: '|',
			listWidth: '100%',
			listHeight: 180,
			editable: false,
			disable: false,
			data: tags
		});
		$("#Slider_" + boDefName + boItemDefName).combobox("option", "value", realValue);
		$("#Slider_" + boDefName + boItemDefName).attr("boName", boDefName);
	},
	Button: function (ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip) {
	},
	Rating: function (ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip) {
		$("#awsui_tooltip").remove();
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
		var record = AWSGrid.getGrid(boDefName).awsGrid("getRowData", rowIndx);
		var dataCell = realValue = $.trim(data[rowIndx][colIndx]);
		$("#Rating_" + boDefName + boItemDefName + "_menu").remove();
		dataCell = UIUtil.getGridComboxValue(dataCell, uiSetting.data, false, '');
		if (dataCell == undefined) {
			dataCell = "";
		}
		if (tooltip == undefined) {
			tooltip = "";
		}
		$cell.append("<input title='" + tooltip + "' " + componentExtendCode + " style='border:0px;outline:none;width:100%;' type='text' id='Rating_" + boDefName + boItemDefName + "' value='" + dataCell + "'/>");
		$("#Rating_" + boDefName + boItemDefName).combobox({
			height: 22,
			multiple: false,
			editable: false,
			target: $("#Rating_" + boDefName + boItemDefName),
			listHeight: 180,
			source: uiSetting.data
		});
		$("#Rating_" + boDefName + boItemDefName).combobox("option", "value", dataCell);
		$("#Rating_" + boDefName + boItemDefName).attr("boName", boDefName);
		// 回显combobox
	},
	GridDictionary: function (ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip) {
		$("#awsui_tooltip").remove();
		uiSetting.boItemName = boItemDefName;
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
		var record = AWSGrid.getGrid(boDefName).awsGrid("getRowData", rowIndx);
		var dataCell = $.trim(data[rowIndx][colIndx]);
		var css = "";
		if (tooltip == undefined) {
			tooltip = "";
		}
		$cell.append("<input title='" + tooltip + "' " + componentExtendCode + " style='padding:0px;width:100%;height: 23px;margin:0px !important' id='Grid_" + boDefName + boItemDefName + "' class='aws-grid-editor-default' type='text' value='" + dataCell + "'>");
		$cell.children("input").attr("placeholder", uiSetting.placeholder);
		uiSetting.mode = "dialog";
		// 模式：1对话框模式，
		var isMultiple = uiSetting.multiple;
		var dialogHeight = $(window).height() - 75;
		if (dialogHeight > 535) {
			dialogHeight = 535;
		}
		//var scrollTop=$(document).scrollTop();
		//alert($("#" + boItemDefName).width());
		var top = 0;
		uiSetting.placeholder = "";
		//防止有特殊字符，影响字符串转json
		var left = $("#" + boItemDefName).width() - 42;
		if (componentExtendCode.indexOf("disabled") >= 0) {
			uiSetting.clearData = false;
		}
		$("#Grid_" + boDefName + boItemDefName).buttonedit({
			isClearData: uiSetting.clearData,
			clearField: uiSetting.clearField,
			validate: uiSetting.validate,
			config: awsui.encode(uiSetting),
			multiple: uiSetting.multiple,
			record: awsui.encode(record),
			rowIndx: rowIndx,
			boDefName: boDefName,
			callback: function () {
				if (window.dictCallBack) {
					window.dictCallBack(boItemDefName);
				}
			},
			onClick: function () {
				if (componentExtendCode.indexOf("disabled") >= 0) {
					return;
				}
				var formData = AWSForm.getFormData($('#frmMain'), $("#boItemList").val());
				formData.rowData = record;
				var setting = {
					title: uiSetting.dicTitle,
					width: !isMultiple ? 800 : 800,
					height: dialogHeight,
					url: "./w",
					data: {
						sid: $("#sid").val(),
						cmd: 'CLIENT_UI_XMLDICT_OPEN',
						config: awsui.encode(uiSetting),
						appId: $("#appId").val(),
						condition: formDictValueValidate,
						isGrid: true,
						pageIndex: 1,
						bindValue: BASE64.encoder(awsui.encode(formData)),
						boId: $("#AWSGridBoDefID-" + boDefName).val(),
						processInstId: frmMain.processInstId.value,
						taskInstId: frmMain.taskInstId.value,
						containerId: "",
						containerType: !isMultiple ? "common" : "multichoice",
						rowIndx: rowIndx,
						boDefName: boDefName
					}
				};
				//记录onchange事件
				AWSGridEditor.changeSupport = {};
				AWSGridEditor.changeSupport[boDefName] = {};
				AWSGridEditor.changeSupport[boDefName][boItemDefName] = $("#Grid_" + boDefName + boItemDefName).get(0);
				if (uiSetting.multiple) {
					setting.buttons = [{
						text: 确定,
						cls: "blue",
						handler: function () {
							AWSGrid.getGrid(boDefName).awsGrid("quitEditMode");
							var beforVal = record[boItemDefName];
							var json = $("#id-awsui-win-frm-2013-frm")[0].contentWindow.getFormValue();
							if (json === false) {
								return false;
							}
							json = awsui.decode(json);
							for (var o in json) {
								record[o] = json[o].substring(0, json[o].length - 1);
								AWSGrid.getGrid(boDefName).awsGrid("setEditData", record);
								AWSGrid.getGrid(boDefName).awsGrid("refreshCell", {
									rowIndx: rowIndx,
									dataIndx: o
								});
							}
							var inp = $cell.find("input").get(0); //onchange 触发
							if (inp.onchange && beforVal != record[boItemDefName]) {
								if (inp.fireEvent) {
									inp.fireEvent("onchange");
								} else {
									var evt = document.createEvent('HTMLEvents');
									evt.initEvent('change', true, true);
									inp.dispatchEvent(evt);
								}
							}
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
				;
				FrmDialog.open(setting);
			}
		});
	},
	FlatDictionary: function (ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip) {
		$("#awsui_tooltip").remove();
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
		var record = AWSGrid.getGrid(boDefName).awsGrid("getRowData", rowIndx);
		var dataCell = $.trim(data[rowIndx][colIndx]);
		if (tooltip == undefined) {
			tooltip = "";
		}
		$cell.append("<input title='" + tooltip + "' " + componentExtendCode + " style='padding:0px;width:100%;height: 23px;margin:0px !important' id='Grid_" + boDefName + boItemDefName + "' name='" + boItemDefName + "' class='aws-grid-editor-default' type='text' value='" + dataCell + "' title='" + dataCell + "'>");
		$cell.children("input").attr("placeholder", uiSetting.placeholder);
		$("#Grid_" + boDefName + boItemDefName).buttonedit({
			onClick: function () {
				if (componentExtendCode.indexOf("disabled") >= 0) {
					return;
				}
				FrmDialog.open({
					title: 分类选择,
					width: 650,
					height: 440,
					url: "./w",
					data: {
						sid: $("#sid").val(),
						cmd: 'CLIENT_UI_FLATDICTIONARY_OPEN',
						config: escape(awsui.encode(uiSetting)),
						boItemName: "Grid_" + boDefName + boItemDefName,
						grid: '',
						group1Value: '',
						boItemValue: $("#Grid_" + boDefName + boItemDefName).val()
					},
					buttons: [{
						text: 关闭,
						handler: function () {
							FrmDialog.close();
						}
					}]
				});
			}
		});
	},
	TreeDictionary: function (ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip) {
		$("#awsui_tooltip").remove();
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
		var record = AWSGrid.getGrid(boDefName).awsGrid("getRowData", rowIndx);
		var dataCell = $.trim(data[rowIndx][colIndx]);
		if (tooltip == undefined) {
			tooltip = "";
		}
		$cell.append("<input id='Grid_" + boDefName + boItemDefName + "' title='" + tooltip + "' " + componentExtendCode + " style='padding:0px;width:100%;height: 23px;margin:0px !important' class='aws-grid-editor-default' type='text' value='" + dataCell + "' title='" + dataCell + "'>");
		$cell.children("input").attr("placeholder", uiSetting.placeholder);
		var divId = "popbox_tree_" + boItemDefName + "";
		var iframeId = divId + "_frm";
		if ($(document.body).find("#" + divId).length == 0) {
			var div = "<div id='" + divId + "' class='awsui-popbox' style='display:none;border: 1px solid #C0C2C4;' >";
			div += "<iframe name='" + iframeId + "' id='" + iframeId + "'  frameborder='0' style='width:100%;height:100%' src=''></iframe></div>";
			$(document.body).append(div);
		}
		$("#Grid_" + boDefName + boItemDefName).off("click").on("click", function () {
			uiSetting.isGrid = true;
			uiSetting.boDefName = boDefName;
			uiSetting.boItemDefName = boItemDefName;
			var data = {
				sid: $("#sid").val(),
				cmd: 'CLIENT_UI_TREEDICTIONARY_FILLBACK_GETDATA',
				boItemName: boItemDefName,
				config: awsui.encode(uiSetting)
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
				$("#" + iframeId).get(0).contentWindow.document.write(html);
			}, 50);
			setTimeout(function () {
				$("#" + iframeId).contents().find("#postData_form").submit();
				return false;
			}, 100);
			var width = 400;
			var height = 400;
			$("#" + divId).popbox({
				target: $("#Grid_" + boDefName + boItemDefName),
				width: width,
				height: height,
				hideArrow: true
			});
			if (uiSetting.multiselect === true) {
				if ($("#" + divId).find('#tree_ok' + boItemDefName).length == 0) {
					var button = $('<button type="button" id="tree_ok' + boItemDefName + '" name="tree_ok' + boItemDefName + '" class="button blue" style="float:right;">' + 确定 + '</button>');
					$("#" + divId).append(button);
					$("#" + divId + "_frm").height($("#" + divId).height() - 45);
					button.off("click").on("click", function () {
						var value = $("#" + divId + "_frm").get(0).contentWindow.getValue();
						if (value == "") {
							$("#" + divId).remove();
							return;
						}
						AWSGrid.getGrid(boDefName).awsGrid("quitEditMode");
						var json = awsui.decode(value);
						for (var o in json) {
							record[o] = json[o];
							AWSGrid.getGrid(boDefName).awsGrid("setEditData", record);
							AWSGrid.getGrid(boDefName).awsGrid("refreshCell", {
								rowIndx: rowIndx,
								dataIndx: o
							});
						}
						$("#" + divId).remove();
					});
					var button2 = $('<button type="button" id="tree_cancel' + boItemDefName + '" name="tree_cancel' + boItemDefName + '" class="button" style="float:right;">' + 清空 + '</button>');
					$("#" + divId).append(button2);
					button2.off("click").on("click", function () {
						$("#Grid_" + boDefName + boItemDefName).val("");
						$("#popbox_tree_" + boItemDefName + "_frm").get(0).contentWindow.clearSelect();
					});
				}
			} else {
				var fn = function (json) {
					$("#" + divId).hide();
					AWSGrid.getGrid(boDefName).awsGrid("quitEditMode");
					for (var o in json) {
						record[o] = json[o];
						AWSGrid.getGrid(boDefName).awsGrid("setEditData", record);
						AWSGrid.getGrid(boDefName).awsGrid("refreshCell", {
							rowIndx: rowIndx,
							dataIndx: o
						});
					}
				};
				eval("window." + boDefName + boItemDefName + "=fn");//注册一个函数，供树的界面调用
			}
		});
		$("#Grid_" + boDefName + boItemDefName).click();
		return false;
	},
	Address: function (ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip) {
		$("#awsui_tooltip").remove();
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
		var record = AWSGrid.getGrid(boDefName).awsGrid("getRowData", rowIndx);
		var dataCell = $.trim(data[rowIndx][colIndx]);
		if (tooltip == undefined) {
			tooltip = "";
		}
		var disable = "";
		if (componentExtendCode.indexOf("disable") >= 0) {
			disable = "disable";
		}
		$cell.append("<input title='" + tooltip + "' " + componentExtendCode + " style='padding:0px;width:100%;margin:0px !important;height: 23px;' id='Address_" + boItemDefName + "' class='aws-grid-editor-default " + disable + "' type='text' value='" + dataCell + "' title='" + dataCell + "'>");
		$cell.children("input").attr("placeholder", uiSetting.placeholder);
		var addressType = uiSetting.addressType;
		var isAdvMode = uiSetting.isAdvMode;
		if (addressType == "user" && !isAdvMode) {// 普通地址簿
			$("#Address_" + boItemDefName).address();
			// 普通地址簿LiveSearch
			var liveSearchConfig = {
				data: {
					sql: "select * from orguser"
				},
				dataType: "localJDBC",
				mapping: {
					source: "USERNAMEALIAS",
					target: "this"
				},
				pageSize: 20,
				search: 1
			};
			var opt = {};
			var url = "./jd?sid=" + $("#sid").val() + "&cmd=CLIENT_UI_TEXT_LIVESEARCH&config=" + encodeURIComponent(awsui.encode(liveSearchConfig)) + "&opt=";
			new LiveSearch("Address_" + boItemDefName, $("#sid").val(), opt, url);
			$("#Address_" + boItemDefName).css("border", "0px");
			$("#Address_" + boItemDefName + "_menu").css("min-width", "150px");
		} else if ((addressType == "user" && isAdvMode) || addressType == "dept") {// 高级地址簿和部门地址簿
			$("#Address_" + boItemDefName).address({
				filter: uiSetting,
				isGrid: true, // 在grid中打开
				gridId: boDefName, // 初始化grid的jquery对象
				gridRowIndx: rowIndx
				// grid行索引
			});
		}
	},
	Team: function (ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode, tooltip) {  //TEAMee
		$("#awsui_tooltip").remove();
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
		var record = AWSGrid.getGrid(boDefName).awsGrid("getRowData", rowIndx);
		var dataCell = $.trim(data[rowIndx][colIndx]);
		if (undefined == tooltip) {
			tooltip = "";
		}
		var disable = "";
		if (componentExtendCode.indexOf("disable") >= 0) {
			disable = "disable";
		}
		var separator = uiSetting.teamSetting.selimiter;
		var showvalue = '';
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			async: false,
			data: {
				sid: $("#sid").val(),
				cmd: 'CLIENT_UI_TEAM_GET_TEAMNAMEBYID',
				teamid: dataCell,
				selimiter: separator
			},
			ok: function (r) {
				showvalue = r.data.showvalue;
			},
			err: function (r) {
				alert('error');
			}
		});
		$cell.append("<input type='hidden' " + componentExtendCode + " style='padding:0px;width:100%;margin:0px !important;height: 23px;' id='Team_" + boDefName + boItemDefName + "' class='aws-grid-editor-default " + disable + "' type='text' value='" + dataCell + "'>");
		$cell.append("<input title='" + tooltip + "' " + componentExtendCode + " style='padding:0px;padding-left:4px;width:100%;margin:0px !important;height: 23px;' id='Team_" + boDefName + boItemDefName + "VAL" + "' class='aws-grid-editor-default " + disable + "' type='text' value='" + showvalue + "' title='" + showvalue + "'>");
		$cell.children("input").attr("placeholder", uiSetting.placeholder);
		var clearData = true;
		if (componentExtendCode.indexOf("disabled") >= 0) {
			clearData = false;
		}
		$("#Team_" + boDefName + boItemDefName + "VAL").buttonedit({
			iconCls: "team",
			onClick: click,
			isClearData: true,
			boDefName: boDefName,
			rowIndx: rowIndx,
			config: awsui.encode(uiSetting),
			record: awsui.encode(record),
			clearField: boItemDefName,
			callback: function () {
				$("#Team_" + boDefName + boItemDefName + "VAL").val('');
				$("#Team_" + boDefName + boItemDefName).val('');
			}
		});
		
		function click() {
			if (componentExtendCode.indexOf("disabled") >= 0) {
				return;
			}
			var height = window.screen.availHeight / 2;
			var bb = [{
				text: '刷新',
				cls: "",
				handler: function () {
					FrmDialog.close();
					option.data.showval = $("#Team_" + boDefName + boItemDefName + "VAL").val();
					option.data.hidval = $("#Team_" + boDefName + boItemDefName).val();
					FrmDialog.open(option);
				}
			}];
			if (uiSetting.teamSetting.choiceType == 'multiple') {
				bb = [{
					text: 确定,
					cls: "blue",
					handler: function () {
						var fram = window.frames["id-awsui-win-frm-2013-frmfrmteamAjaxdia"].getTeamValue("Team_" + boDefName + boItemDefName, uiSetting);
						FrmDialog.close();
					}
				}, {
					text: '刷新',
					cls: "",
					handler: function () {
						FrmDialog.close();
						option.data.showval = $("#Team_" + boDefName + boItemDefName + "VAL").val();
						option.data.hidval = $("#Team_" + boDefName + boItemDefName).val();
						FrmDialog.open(option);
					}
				}
				];
			}
			var showval = $("#Team_" + boDefName + boItemDefName + "VAL").val();
			var hidval = $("#Team_" + boDefName + boItemDefName).val();
			var option = {
				name: "frmteamAjaxdia",
				id: "frmteamAjaxdia",
				type: "POST",
				title: "选择小组",
				width: 650,
				height: height,
				url: "./w",
				data: {
					sid: $("#sid").val(),
					cmd: 'CLIENT_UI_TEAM_OPEN',
					config: escape(awsui.encode(uiSetting)),
					boItemName: "Team_" + boDefName + boItemDefName,
					boItemValue: '',
					showval: showval,
					hidval: hidval
				},
				buttons: bb,
				onClose: function () {
					$.mask("close");
				},
				onClick: function () {
					alert('fg');
				}
			};
			FrmDialog.open(option);
			;
		}
	},
	BOAC: function (ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode) {
	},
	XCode: function (ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode) {
	},
	SwitchButton: function (ui, boDefName, boItemDefName, uiId, uiSetting, componentExtendCode) {
		$("#awsui_tooltip").remove();
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
		var record = AWSGrid.getGrid(boDefName).awsGrid("getRowData", rowIndx);
		var value = $.trim(data[rowIndx][colIndx]);
		var str = "";
		var selected1, selected2 = "";
		var val1, val2;
		if (!uiSetting.onText) {
			uiSetting.onText = "开";
		}
		if (!uiSetting.offText) {
			uiSetting.offText = "关";
		}
		if (uiSetting.storeFlag == "0") {
			val1 = "1";
			val2 = "0";
			if (value == "1") {
				selected1 = "selected";
				selected2 = "";
			} else {
				selected1 = "";
				selected2 = "selected";
			}
		} else {
			val1 = "true";
			val2 = "false";
			if (value == "true") {
				selected1 = "selected";
				selected2 = "";
			} else {
				selected1 = "";
				selected2 = "selected";
			}
		}
		str += "<option value='" + val1 + "' " + selected1 + ">" + uiSetting.onText + "</option>";
		str += "<option value='" + val2 + "' " + selected2 + ">" + uiSetting.offText + "</option>";
		$("<select " + componentExtendCode + " style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px' >" + str + "</select>").appendTo($cell);
	}
};
var AWSGridRender = {
	Text: function (ui, boDefName, boItemDefName, uiId, uiSetting, readonly) {
		var record = ui.rowData;
		var dataIndx = ui.dataIndx;
		var value = record[dataIndx];
		value = UIUtil.showDisplayValue(record, boItemDefName, value);
		var html = value;
		if (html == "" && uiSetting.placeholder && readonly == false) {
			return "<div style='color:#A9A9A9;'>" + uiSetting.placeholder + "</div>";
		}
		return html;
	},
	File: function (ui, boDefName, boItemDefName, uiId, boItemId, readonly, uiSetting, tooltip) {
		var record = ui.rowData;
		var boDefId = uiSetting.boDefId;
		var boId = record.ID;
		var value = record[boItemDefName];
		if (value.length > 0) {
			value = value.replace(/@@@@/g, ",");
		} else {
			value = 附件;
		}
		var img = "";
		// if (record[ui.dataIndx] != null && record[ui.dataIndx] != "") {
		img = "<img src=\"../commons/js/jquery/themes/default/ui/images/icon_12.png\" style=\"vertical-align: top;margin-top: 3px;margin-left: 2px;\"> ";
		// }
		return "<div style='cursor:pointer;word-break: normal;overflow: hidden;text-overflow: ellipsis;' title='" + tooltip + "' onclick=UIUtil.openFile('" + boDefId + "','" + boId + "'," + readonly + ",'" + boItemDefName + "'," + awsui.encode(uiSetting).replace(/\ /g, "nbsp;") + "," + ui.rowIndxPage + "); >" + img + value + "</div>";
	},
	Textarea: function (ui, boDefName, boItemDefName, uiId, uiSetting, readonly) {
		var record = ui.rowData;
		var dataIndx = ui.dataIndx;
		var value = record[dataIndx];
		value = UIUtil.showDisplayValue(record, boItemDefName, value);
		var html = value;
		if (html == "" && uiSetting.placeholder && readonly == false) {
			return "<div style='color:#A9A9A9;'>" + uiSetting.placeholder + "</div>";
		}
		return html;
	},
	HTMLEditor: function (ui, boDefName, boItemDefName, uiId, boItemId, readonly, uiSetting) {
		var record = ui.rowData;
		var boId = record.ID;
		var value = record[boItemDefName];
		return "<div style='cursor:pointer' onclick=UIUtil.openHTMLEditor('" + boDefName + "','" + boId + "'," + readonly + ",'" + boItemDefName + "'," + awsui.encode(uiSetting) + "," + ui.rowIndxPage + "); >" + 详细信息 + "</div>";
	},
	Select2: function (ui, boDefName, boItemDefName, uiId, config) {
		var record = ui.rowData, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx, dataIndx = ui.dataIndx;
		var separator = config.separator || ",";
		var value = record[dataIndx], displayValue = record[boItemDefName + "_DISPLAYVALUE"]; // 初始显示值
		displayValue = displayValue || value || "";
		if (displayValue == "" && config.placeholder) {
			return "<div style='color:#A9A9A9;'>" + config.placeholder + "</div>";
		}
		return "<span id='" + boItemDefName + "' name='" + boItemDefName + "' separator ='" + separator + "'>" + displayValue + "</span>";
	},
	Select: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var record = ui.rowData;
		var dataIndx = ui.dataIndx;
		var value = record[dataIndx];
		var editorValue = record[dataIndx];
		var rowIndx = ui.rowIndx;
		var colIndx = ui.colIndx;
		var dataType = uiSetting.dataType;
		var data;
		if (dataType == "sampleText") {
			data = uiSetting.dataSource;
		} else {
			data = $("tr[pq-row-indx=" + rowIndx + "] td[pq-col-indx=" + colIndx + "]").data("dataSource");
		}
		if (data == undefined && record[dataIndx + "_FINDTEXT"] == true) { // 获取数据源
			record[dataIndx + "_FINDTEXT"] = false;
			awsui.ajax.request({
				url: './jd',
				type: 'POST',
				async: false,
				data: {
					sid: $("#sid").val(),
					cmd: 'CLIENT_UI_COMBOBOX_SOURCE',
					bindValue: '',
					boEntityName: boDefName,
					boItemName: boItemDefName,
					config: awsui.encode(uiSetting),
					query: '',
					cascadeValue: ''
				},
				success: function (r) {
					data = r;
				}
			});
		}
		var isAdvance = uiSetting.isAdvance;
		var separator = isAdvance ? uiSetting.separator : ",";
		var valueArray = value.split(separator);
		//遍历data中的value-label对获取显示值；
		var getLabel = function () {
			var isMultiple = uiSetting.multiple;
			var values = value.split(separator);
			value = "";
			if (data) {
				if (!(data instanceof Array)) {
					var arr = [];
					for (var o in data) {
						var tempObj = {};
						tempObj.value = o;
						tempObj.label = data[o];
						arr.push(tempObj);
					}
					data = arr;
				}
				for (var i = 0; i < data.length; i++) {
					if ($.inArray(data[i].value, values) > -1) {
						value += data[i].label + separator;
					}
				}
				if (value.length > 0) {
					value = value.substring(0, value.length - 1);
				} else {
					value = values.toString();
				}
				record[boItemDefName + "_DISPLAYVALUE"] = value;
			} else {
				// 1.初始渲染值 2.其他字典回填
				value = record[boItemDefName + "_DISPLAYVALUE"] || values.toString() || "";
			}
		};
		//render时如果是级联下拉列表处理显示值，列表数据源data第一次需ajax请求获取
		if (uiSetting.cascade && uiSetting.cascade != "") {
			var cascadeValue = {};
			for (var key in uiSetting.cascade) {
				var fieldName = uiSetting.cascade[key].toUpperCase();
				var tempValue = record[fieldName];
				if (!(tempValue instanceof Array)) {
					tempValue = tempValue.split(",");
				}
				cascadeValue[uiSetting.cascade[key]] = tempValue;
			}
			if (!tempCascadeDataSource[ui.colIndx]) {
				tempCascadeDataSource[ui.colIndx] = {};
			}
			if (!tempCascadeDataSource[ui.colIndx][boItemDefName]) {
				tempCascadeDataSource[ui.colIndx][boItemDefName] = [];
			}
			if (tempCascadeDataSource[ui.colIndx][boItemDefName].length == 0) {
				awsui.ajax.request({
					url: './jd',
					type: 'POST',
					async: false,
					data: {
						sid: $("#sid").val(),
						cmd: 'CLIENT_UI_COMBOBOX_SOURCE',
						bindValue: '',
						boEntityName: boDefName,
						boItemName: boItemDefName,
						config: awsui.encode(uiSetting),
						query: '',
						cascadeValue: JSON.stringify(cascadeValue)
					},
					success: function (r) {
						data = r;
						getLabel();
					}
				});
			} else {
				data = tempCascadeDataSource[ui.colIndx][boItemDefName] ? tempCascadeDataSource[ui.colIndx][boItemDefName] : [];
				getLabel();
			}
		} else {
			getLabel();
		}
		return "<span id='" + boItemDefName + "' name='" + boItemDefName + "' separator ='" + separator + "'>" + value + "</span>";
	},
	Currency: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
		var width = ui.column.width - 32;
		var record = AWSGrid.getGrid(boDefName).awsGrid("getRowData", rowIndx);
		var dataCell = $.trim(data[rowIndx][colIndx]);
		var record = ui.rowData;
		var dataIndx = ui.dataIndx;
		var value = record[dataIndx];
		var classStyle = "";
		var style = "";
		if (uiSetting.currencySymbol == "￥") {
			classStyle = "RMB";
		} else if (uiSetting.currencySymbol == "$") {
			classStyle = "dollar";
		} else if (uiSetting.currencySymbol == "HK") {
			classStyle = "hk_RMB";
		} else if (uiSetting.currencySymbol == "EUR") {
			classStyle = "EUR";
		} else if (uiSetting.currencySymbol == "other") {
			style = "padding-left: 16px !important;background: transparent url(" + uiSetting.symbol + ") no-repeat left center !important;";
		}
		if (value) {
			var num = "", cents = "";
			var val = new String(value);
			if (val.indexOf(".") > 0) {
				num = val.substring(0, val.indexOf("."));
				cents = val.substring(val.indexOf("."));
			} else {
				num = value;
			}
			for (var i = 0; i < Math.floor((num.length - (1 + i)) / 3); i++) {
				num = num.substring(0, num.length - (4 * i + 3)) + ',' + num.substring(num.length - (4 * i + 3));
			}
			value = num + cents;
			value = value.replace("-,", "-");
		} else {
			value = "";
		}
		value = "<span style='width:" + width + "px;text-align: right;" + style + "' id='Currency_" + boItemDefName + "' class='aws-grid-editor-default " + classStyle + "'>" + value + "</span>";
		return value;
	},
	Number: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var record = ui.rowData;
		var dataIndx = ui.dataIndx;
		//var value = record[dataIndx]+"<span id='"+boItemDefName+"' name='"+boItemDefName+"'></span>";
		var value = record[dataIndx];
		return value;
	},
	RadioGroups: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var record = ui.rowData;
		var dataIndx = ui.dataIndx;
		var value = record[dataIndx];
		var data = uiSetting.data;
		for (var i = 0; i < data.length; i++) {
			if (data[i].value == value) {
				value = data[i].label;
				break;
			}
		}
		value = UIUtil.showDisplayValue(record, boItemDefName, value);
		return value;
	},
	CheckboxGroups: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var record = ui.rowData;
		var dataIndx = ui.dataIndx;
		var editorValue = record[dataIndx];
		var data = uiSetting.data;
		var separated = uiSetting.separator;
		var cellDataArray = editorValue.split(separated);
		if (data.length <= 3) { // 数据源小于３个，直接横向显示
			var html = "";
			for (var i = 0; i < data.length; i++) {
				var json = data[i];
				var isChecked = "";
				if (editorValue && $.inArray(json.value, cellDataArray) > -1) {
					isChecked = "checked";
				}
				html += "&nbsp;<input id='" + boItemDefName + "' class='awsui-checkbox' separator='" + separated + "' " + isChecked + " value='" + json.value + "' type='checkbox'>&nbsp;";
				html += "<label class='awsui-checkbox-label' for='ck1'>" + json.label + "</label>&nbsp;&nbsp;";
			}
			return html;
		} else {
			var value = UIUtil.getGridComboxValue(cellDataArray, data, true, separated);
			if (value == "" && editorValue != "") {
				value = editorValue;
			}
			value = UIUtil.showDisplayValue(record, boItemDefName, value);
			return "<span id='" + boItemDefName + "' name='" + boItemDefName + "' separator ='" + uiSetting.separator + "'>" + value + "</span>";
		}
	},
	Date: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var record = ui.rowData;
		var dataIndx = ui.dataIndx;
		var value = record[dataIndx];
		return value;
	},
	DateTime: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var record = ui.rowData;
		var dataIndx = ui.dataIndx;
		var value = record[dataIndx];
//		if(value == ""){
//			return value;
//		}
//		var fmt = uiSetting.dateFmt?uiSetting.dateFmt:"yyyy-MM-dd HH:mm:ss";
//		var values = value.split(":"); // 格式化
//		if(values.length == 1){
//			if (fmt.indexOf("mm") > 0){
//				value += ":00";
//			}
//			if (fmt.indexOf("ss") > 0){
//				value += ":00";
//			}
//		} else if(values.length == 2){
//			if(fmt.indexOf("ss") > 0){
//				value += ":00";
//			}else if(fmt.indexOf("mm") < 0){
//				value = values[0];
//			}
//		} else if(values.length == 3){
//			if (fmt.indexOf("HH") > 0 && fmt.indexOf("mm") < 0){
//				value = values[0];
//			} else if (fmt.indexOf("ss") < 0){
//				value = values[0] + values[1];
//			}
//		}
		return value;
	},
	Time: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var record = ui.rowData;
		var dataIndx = ui.dataIndx;
		var value = record[dataIndx];
//		if(value == ""){
//			return value;
//		}
//		var fmt = uiSetting.dateFmt?uiSetting.dateFmt:"HH:mm:ss";
//		var values = value.split(":"); // 格式化
//		if(values.length == 1){
//			if (fmt.indexOf("mm") > 0){
//				value += ":00";
//			}
//			if (fmt.indexOf("ss") > 0){
//				value += ":00";
//			}
//		} else if(values.length == 2){
//			if(fmt.indexOf("ss") > 0){
//				value += ":00";
//			}else if(fmt == "HH"){
//				value = value.substring(0,2);
//			}
//		} else if(values.length == 3){
//			if (fmt == "HH"){
//				value = value.substring(0,2);
//			} else if (fmt == "HH:mm"){
//				value = value.substring(0,5);
//			}
//		}
		if (value == "" && uiSetting.placeholder) {
			return "<div style='color:#A9A9A9;'>" + uiSetting.placeholder + "</div>";
		}
		return value;
	},
	Slider: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var record = ui.rowData;
		var dataIndx = ui.dataIndx;
		var value = record[dataIndx];
		return value;
	},
	FieldTable: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var record = ui.rowData;
		var dataIndx = ui.dataIndx;
		var value = record[dataIndx];
		var FORM_EDITGRID_DATA_ATTR_COLUMN = record.FORM_EDITGRID_DATA_ATTR_COLUMN;
		if (typeof (FORM_EDITGRID_DATA_ATTR_COLUMN) == "string") {
			FORM_EDITGRID_DATA_ATTR_COLUMN = awsui.decode(FORM_EDITGRID_DATA_ATTR_COLUMN);
		}
		if (FORM_EDITGRID_DATA_ATTR_COLUMN.isCreate == true) {
			return "";
		}
		var formItemDefId = uiSetting.formItemDefId;
		var boId = record.ID;
		var openMode = uiSetting.openMode;
		var dlgWidth = '';
		var dlgHeight = '';
		if (openMode == "dialog") {
			dlgWidth = uiSetting.dlgWidth;
			dlgHeight = uiSetting.dlgHeight;
		} else {
			dlgWidth = uiSetting.sideWidth;
			dlgHeight = true;
		}
		var fieldTableBindId = boId;
		var link = "";
		var isDetail = $("#isDetail").val();
		var eventEdit = "编辑";
		var eventList = "明细";
		if (value.indexOf("|") > -1) {
			var array = value.split("|");
			eventEdit = array[0];
			eventList = array[1];
		}
		if (!FORM_EDITGRID_DATA_ATTR_COLUMN.readonly && isDetail != 'true' && eventEdit.length > 0) {
			link += "<a href='#' onclick=\"return AWSCommonGrid.openRowData('" + formItemDefId + "', '" + boId + "', '" + dlgWidth + "', '" + dlgHeight + "', '" + openMode + "','" + fieldTableBindId + "',false,'" + boItemDefName + "');\">" + 编辑 + "</a>&nbsp;";
		}
		if (eventList.length > 0) {
			link += "<a href='#' onclick=\"return AWSCommonGrid.openRowData('" + formItemDefId + "', '" + boId + "', '" + dlgWidth + "', '" + dlgHeight + "', '" + openMode + "','" + fieldTableBindId + "', true, '" + boItemDefName + "');\">" + 明细 + "</a>";
		}
		return link;
	},
	Button: function (ui, boDefName, boItemDefName, uiId, readonly, uiSetting, tooltip) {
		var record = ui.rowData;
		var dataIndx = ui.dataIndx;
		var value = record[dataIndx];
		var click = "";
		if (!uiSetting.JavaScript) {
			click = "onclick=\"UIUtil.winOpen('" + uiSetting.buttonValue + "');return false;\"";
		} else {
			click = "onclick=\'" + uiSetting.buttonValue + "\';";
			var click = "";
			if (!uiSetting.JavaScript) {
				click = "onclick=\"UIUtil.winOpen('" + uiSetting.buttonValue + "')\";return false;";
			} else {
				click = "onclick=\'" + uiSetting.buttonValue + "\';";
			}
		}
		if (!readonly || uiSetting.readonlyEfficient) {
			return "<a><span class='button blue' " + click + " title='" + tooltip + "'>" + uiSetting.buttonName + "</span></a>";
		} else {
			return "";
		}
	},
	Rating: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var record = ui.rowData;
		var dataIndx = ui.dataIndx;
		var value = record[dataIndx];
		return value;
	},
	GridDictionary: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var record = ui.rowData;
		var dataIndx = ui.dataIndx;
		var value = record[dataIndx];
		value = UIUtil.showDisplayValue(record, boItemDefName, value);
		return "<span id='" + boItemDefName + "' name='" + boItemDefName + "' separator ='" + uiSetting.separator + "'>" + value + "</span>";
	},
	FlatDictionary: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var record = ui.rowData;
		var dataIndx = ui.dataIndx;
		var value = record[dataIndx];
		value = UIUtil.showDisplayValue(record, boItemDefName, value);
		return value;
	},
	TreeDictionary: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var record = ui.rowData;
		var dataIndx = ui.dataIndx;
		var value = record[dataIndx];
		value = UIUtil.showDisplayValue(record, boItemDefName, value);
		return value;
	},
	Address: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var record = ui.rowData;
		var dataIndx = ui.dataIndx;
		var value = record[dataIndx];
		var separator = uiSetting.addressSetting ? uiSetting.addressSetting.delimiter : ",";
		value = UIUtil.showDisplayValue(record, boItemDefName, value);
		return "<span id='" + boItemDefName + "' name='" + boItemDefName + "' separator ='" + separator + "'>" + value + "</span>";
	},
	Team: function (ui, boDefName, boItemDefName, uiId, uiSetting) {  //teame
		var showvalue;
		var record = ui.rowData;
		var dataIndx = ui.dataIndx;
		var value = record[dataIndx];
		var separator = uiSetting.teamSetting.selimiter ? uiSetting.teamSetting.selimiter : ",";
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			async: false,
			data: {
				sid: $("#sid").val(),
				cmd: 'CLIENT_UI_TEAM_GET_TEAMNAMEBYID',
				teamid: value,
				selimiter: separator
			},
			ok: function (r) {
				showvalue = r.data.showvalue;
			},
			err: function (r) {
				alert('error');
			}
		});
		return showvalue;
	},
	XCode: function (ui, boDefName, boItemDefName, uiId, readonly, uiSetting) {
		var record = ui.rowData;
		var dataIndx = ui.dataIndx, rowIndx = ui.rowIndxPage;
		var value = record[dataIndx];
		var codeType = uiSetting.codeType;
		var png = "AWSUI.BarXCode.png";
		if (codeType == "qrCode") {
			png = "AWSUI.XCode.png";
		}
		var dlgTitle = uiSetting.title;
		AWSGridGetEditCellData.XCode(ui, boDefName, boItemDefName, uiId, uiSetting);
		var showV = uiSetting.gridShowType == "value" ? value : "<img src='../apps/_bpm.platform/img/ui/" + png + "' style='cursor:pointer;width:16px'>";
		return "<div id='" + boItemDefName + rowIndx + "' style='cursor:pointer;text-align: center;' onclick=\"UIUtil.openXcode('" + value + "','" + rowIndx + "','" + uiSetting.boDefId + "','" + boItemDefName + "','" + dlgTitle + "');return false;\">" + showV + "</div>";
	},
	BOAC: function (ui, boDefName, boItemDefName, uiId, readonly, uiSetting) {
		var record = ui.rowData;
		if (readonly) {
			return "<img src='../apps/_bpm.platform/img/ui/AWSUI.BOAC.READONLY.png' border=0 >";
		}
		return "<div style='cursor:pointer' id=BOAC_" + boItemDefName + " name = 'PERMISSION'  title='' onclick=\"UIUtil.openBOAC('" + ui.rowIndxPage + "','" + record.ID + "');\" ><img src='../apps/_bpm.platform/img/ui/AWSUI.BOAC.png' border=0 ></div>";
	},
	LogoPhoto: function (ui, boDefName, boItemDefName, uiId, boItemId, readonly, uiSetting) {
		var url = uiSetting.url;
		if (readonly) {
			return "<img style='width:16px;height:16px;' src='" + uiSetting.src + "'>";
		}
		var className = boDefName + "_" + boItemDefName + "_" + url;
		AWSGridGetEditCellData.LogoPhoto(ui, boDefName, boItemDefName, uiId, uiSetting);
		return "<img style='width:16px;height:16px;cursor:pointer;' class='" + className + "'onclick=\"openLogoPhotoDialog('" + boItemDefName + "','" + $("#appId").val() + "','" + url + "','" + boItemId + "','" + boDefName + "','" + uiSetting.pic_width + "','" + uiSetting.pic_height + "','" + uiSetting.pic_title + "')\" src='" + uiSetting.src + "'>";
	},
	SwitchButton: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var record = ui.rowData;
		var dataIndx = ui.dataIndx, rowIndx = ui.rowIndxPage;
		var value = record[dataIndx];
		if (value == "") {
			return "";
		}
		if (value == "1" || value == "true") {
			if (!uiSetting.onText) {
				uiSetting.onText = "开";
			}
			return uiSetting.onText;
		} else {
			if (!uiSetting.offText) {
				uiSetting.offText = "关";
			}
			return uiSetting.offText;
		}
	}
};
var AWSGridGetEditCellData = {
	Text: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var $cell = ui.$cell;
		var $cellVal = $cell.children().val();
		var length = uiSetting.length;
		var decimal = 0;
		if (uiId == 'AWSUI.Number') {
			$cellVal = $cellVal.replace(/,/g, '');
			if (length.indexOf(',') > -1) {
				decimal = parseInt(length.substring(length.indexOf(",") + 1));
				return Math.round($cellVal * Math.pow(10, decimal)) / Math.pow(10, decimal);
			}
			return $cellVal;
		} else {
			return $cellVal;
		}
	},
	Textarea: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var $cell = ui.$cell;
		return $cell.children().val();
	},
	Currency: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		// var decimal = $cell.children().attr('decimal');
		// dataCell = Math.round(dataCell*Math.pow(10,decimal))/Math.pow(10,decimal);
		var $cell = ui.$cell;
		return $cell.children().val().replace(/,/g, "");
	},
	CheckboxGroups: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var val = "";
		var $cell = ui.$cell;
		var separator = uiSetting.separator;
		if (uiSetting.data.length > 3) {
			val = $cell.find("#Grid_" + boDefName + boItemDefName).val();
		}
		return val;
	},
	Select2: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var $cell = ui.$cell;
		var rowIndx = ui.rowIndx;
		var dataIndx = ui.dataIndx;
		var isAdvance = uiSetting.isAdvance;
		var separator = uiSetting.separator || ",";
		var select = $cell.find("select");
		var value = "";
		var valueData = select.select2("data");
		var displayValue = "";
		$.each(valueData, function (i, item) {
			displayValue += item.text + separator;
			value += item.id + separator;
		});
		if (displayValue) {
			value = value.substring(0, value.length - 1);
			displayValue = displayValue.substring(0, displayValue.length - 1);
		}
		var grid = AWSGrid.getGrid(boDefName);
		var rowData = grid.awsGrid("getRowData", rowIndx);
		rowData[boItemDefName + "_DISPLAYVALUE"] = displayValue;
		return value;
	},
	Select: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var $cell = ui.$cell;
		var isAdvance = uiSetting.isAdvance;
		var separator = ",";
		if (isAdvance && uiSetting.multiple) {
			separator = uiSetting.separator;
			var val = $cell.children().find("#Grid_" + boDefName + boItemDefName).val();
			return val;
		} else if (uiSetting.dataType == "sampleText") {
			if (isAdvance) {
				return $cell.find("input").val();
			} else {
				return $cell.find("select").val();
			}
		}
		return $cell.children().find("#Grid_" + boDefName + boItemDefName).val();
	},
	RadioGroups: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var $cell = ui.$cell;
		return $cell.children().find("#Grid_" + boDefName + boItemDefName).val();
	},
	Date: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
	},
	DateTime: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
	},
	Time: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
	},
	Slider: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var $cell = ui.$cell;
		return $cell.children().find("#Slider_" + boDefName + boItemDefName).val();
	},
	Button: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
	},
	Rating: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var $cell = ui.$cell;
		return $cell.children().find("#Rating_" + boDefName + boItemDefName).val();
	},
	GridDictionary: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var $cell = ui.$cell;
		return $cell.children().find("input[type=text]").val();
	},
	FlatDictionary: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var $cell = ui.$cell;
		return $cell.children().find("input[type=text]").val();
	},
	TreeDictionary: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var $cell = ui.$cell;
		return $cell.children("input[type=text]").val();
	},
	Address: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var $cell = ui.$cell;
		return $cell.children().find("input[type=text]").val();
	},
	Team: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var $cell = ui.$cell;
		return $cell.children("#Team_" + boDefName + boItemDefName).val();
	},
	BOAC: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
	},
	XCode: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var rowIndx = ui.rowIndx, data = ui.data;
		data[rowIndx][boItemDefName] = uiSetting.codeInfo;
		return '';
	},
	LogoPhoto: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var rowIndx = ui.rowIndx, data = ui.data;
		data[rowIndx][boItemDefName] = uiSetting.url;
		return '';
	},
	SwitchButton: function (ui, boDefName, boItemDefName, uiId, uiSetting) {
		var $cell = ui.$cell;
		return $cell.find("select").val();
	}
};
var UIUtil = {
	showDisplayValue: function (record, boItemDefName, value) {
		//处理显示规则
		var displayValue = record[boItemDefName + "_DISPLAYVALUE"];
		if (displayValue != undefined && displayValue != "") {
			return displayValue;
			//如果显示值存在，显示该值
		} else {
			return value;
		}
	},
	getGridComboxValue: function (realValue, data, isMultpart, separated) {
		var renderValue = "";
		if (!isMultpart) {
			for (var i = 0; i < data.length; i++) {
				if (data[i].value == realValue) {
					renderValue = data[i].label;
					break;
				}
			}
		} else if (!(realValue instanceof Array)) {
			for (var i = 0; i < data.length; i++) {
				if (data[i].value == realValue) {
					renderValue = data[i].label;
					break;
				}
			}
		} else {
			for (var i = 0; i < realValue.length; i++) {
				for (var j = 0; j < data.length; j++) {
					if (data[j].value == realValue[i]) {
						renderValue = renderValue + separated + data[j].label;
						break;
					}
				}
			}
			if (renderValue.startWith(separated)) {
				renderValue = renderValue.substring(separated.length, renderValue.length);
			}
		}
		return renderValue;
	},
	winOpen: function (url) {
		var srcURL = encodeURI(url);
		window.open(srcURL, "_newWin", 'left=50,top=50,width=860,height=430,location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=no,resizable=no');
	},
	openXcode: function (value, rowIndx, boId, boItemName, dlgTitle) {
		awsui.ajax.request({
			url: './jd',
			type: 'POST',
			dataType: 'json',
			alert: false,
			data: {
				sid: $("#sid").val(),
				cmd: 'CLIENT_BPM_FORM_PAGE_S_EDITGRID_GET_GRID_XCODE',
				boId: boId,
				value: value,
				boItemName: boItemName
			},
			success: function (r) {
				if (r.result == "ok") {
					/*
					var url = r.data.url;
					var html = "<div id='" + boItemName + "_" + rowIndx + "' style='text-align:center;'><div style='width:395px;height:312px;position: absolute;overflow:auto;'><img src='" + url + "' style='padding-top:50px;'></div></div>";
					if ($("#" + boItemName + "_" + rowIndx).length == 0) {
						$(html).appendTo(document.body);
					}
					*/
					var xcodeHtml = r.data.xcodeHtml;
					$(".grid-xcode-dlg").empty();
					$("#" + boItemName + "_" + rowIndx).remove();
					var html = "<div id='" + boItemName + "_" + rowIndx + "' class='grid-xcode-dlg' style='text-align:center;'>";
					html += "<div style='width:395px;height:312px;position: absolute;overflow:auto;'><div style='padding-top:50px;'>" + xcodeHtml + "</div></div>";
					html += "</div>";
					if ($("#" + boItemName + "_" + rowIndx).length == 0) {
						$(html).appendTo(document.body);
					}
					$("#" + boItemName + "_" + rowIndx).find(".awsui-ui-xcode").find("div").css("margin", "-5px auto 0 auto");
					$("#" + boItemName + "_" + rowIndx).dialog({
						width: 400,
						height: 400,
						title: dlgTitle,
						buttons: [{
							text: 关闭,
							handler: function () {
								$("#" + boItemName + "_" + rowIndx).dialog("close");
							}
						}]
					});
				}
				return false;
			}
		});
	},
	formatCurrency: function (id, config) {
		$("#" + id).bind("change", function () {
			var val = $("#" + id).val();
			var moneyType = config.currencySymbol;
			if (config.currencySymbol == '$') {// 将数值型输入转换成货币格式
				val = val.replace('\$', '');
				$("#" + id).val(val);
			} else {
				val = val.replace(moneyType, '');
				$("#" + id).val(val);
			}
			var stmp = "";
			if (val == stmp)
				return;
			var ms2 = val;
			var ms3 = '';
			if (ms2.indexOf('-') == 0 && ms2.length > 1) {
				ms3 = '-';
			}
			var ms = val.replace(/[^\d\.]/g, "").replace(/(\.\d{2}).+$/, "$1").replace(/^0+([1-9])/, "$1").replace(/^0+$/, "0");
			var txt = ms.split(".");
			while (/\d{4}(,|$)/.test(txt[0]))
				txt[0] = txt[0].replace(/(\d)(\d{3}(,|$))/, "$1,$2");
			val = ms3 + txt[0] + (txt.length > 1 ? "." + txt[1] : "");
			$("#" + id).val(val);
			if (txt[0].length > 16) {
				$.simpleAlert(数值超出范围支持的最大数值为, 'info', '2000', {
					mode: true
				});
			}
		});
	},
	openBOAC: function (rowIndx, boId) {
		var dlg = FrmDialog.open({
			title: 自定义权限,
			width: 700,
			height: 380,
			url: "./w",
			data: {
				sid: $("input[name=sid]").val(),
				cmd: "CLIENT_COMMON_AC_ACTION_OPEN",
				resourceId: boId,
				resourceType: "platform.process"
			},
			buttons: [{
				text: "添加",
				cls: "blue",
				handler: function () {
					dlg.win().saveAC();
				}
			}, {
				text: 关闭,
				handler: function () {
					dlg.close();
				}
			}]
		});
	},
	openFile: function (boDefId, boId, readonly, boItemName, uiSetting, rowIndx) {
		var dlg = FrmDialog.open({
			title: 附件上传,
			width: 700,
			height: 380,
			url: "./w",
			data: {
				sid: $("input[name=sid]").val(),
				cmd: "CLIENT_BPM_FORM_PAGE_S_EDITGRID_GET_GRID_FILE",
				boDefId: boDefId,
				boId: boId,
				rowIndx: rowIndx,
				boItemName: boItemName,
				processInstId: $("#processInstId").val(),
				taskInstId: $("#taskInstId").val(),
				uiSetting: awsui.encode(uiSetting),
				readonly: readonly
			}
		});
	},
	openHTMLEditor: function (boDefName, boId, readonly, boItemName, value, rowIndx) {
		var buttons;
		if (!readonly) {
			buttons = [{
				text: 保存,
				cls: "blue",
				handler: function () {
					FrmDialog.win().saveHTMLCallBack();
					$.simpleAlert(保存成功, "ok", 2000);
					//	FrmDialog.win().saveTEXTAREACallBack();
				}
			}, {
				text: 关闭,
				handler: function () {
					FrmDialog.close();
				}
			}];
		}
		var dialogHeight = $(window).height() - 75;
		if (dialogHeight > 535) {
			dialogHeight = 535;
		}
		var dlg = FrmDialog.open({
			title: 详细信息,
			width: 800,
			height: dialogHeight,
			buttons: buttons,
			url: "./w",
			data: {
				sid: $("input[name=sid]").val(),
				cmd: "CLIENT_BPM_FORM_PAGE_S_EDITGRID_GET_GRID_HTML",
				boDefName: boDefName,
				boId: boId,
				rowIndx: rowIndx,
				boItemName: boItemName,
				readonly: readonly
			}
		});
	},
	escapeStr: function (str) {
		str = str == null ? "" : new String(str);
		return str.replace(/\</g, "&lt").replace(/\>/g, "&gt");
	}
};

function checkGridFnEventExist(boDefName, fnName) {
	if ($("#isMainForm").val() == "true") {
		if (typeof window[boDefName + fnName] == "function") {
			return true;
		}
	} else {
		if (typeof parent.window[boDefName + fnName] == "function") {
			window[boDefName + fnName] = parent.window[boDefName + fnName];
			return true;
		}
	}
	return false;
}

/**
 *设置Grid滚动条
 */
function setGridOverflow(boDefName) {
	$("#" + boDefName).removeClass("aws-grid-new").addClass("aws-grid-new");
}

/**
 *恢复grid的 滚动条
 */
function reSetGridOverflow(boDefName) {
	$("#" + boDefName).removeClass("aws-grid-new");
}
