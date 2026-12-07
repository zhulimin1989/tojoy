document.write("<script type='text/javascript' src='../apps/_bpm.portal/js/client.dw.api.js'></script>");
var DWGrid = {
	version: "2.4.1",
	countColumn: {},
	awsgridRegional: {
		'cn': {"strLoading": "正在加载", "strAdd": "添加", "strEdit": "编辑", "strDelete": "删除", "strSearch": "搜索", "strNothingFound": "暂无结果", "strNoRows": "暂无结果", "strSelectedmatches": "选择{0}{1}匹配", "strPrevResult": "上一结果", "strNextResult": "下一结果"},
		'big5': {"strLoading": "正在加載", "strAdd": "添加", "strEdit": "編輯", "strDelete": "刪除", "strSearch": "搜索", "strNothingFound": "暫無結果", "strNoRows": "暫無結果", "strSelectedmatches": "選擇{0}{1}匹配", "strPrevResult": "上壹結果", "strNextResult": "下壹結果"}
	},
	awsGridPagerRegional: {
		'cn': {"strPage": "第 {0} 页（共 {1} 页）", "strFirstPage": "第一页", "strPrevPage": "上一页", "strNextPage": "下一页", "strLastPage": "尾页", "strRefresh": "刷新", "strRpp": false, "strDisplay": "显示 {0} 到 {1} 条，共 {2} 条"},
		'big5': {"strPage": "第 {0} 頁（共 {1} 頁）", "strFirstPage": "第壹頁", "strPrevPage": "上壹頁", "strNextPage": "下壹頁", "strLastPage": "尾頁", "strRefresh": "刷新", "strRpp": false, "strDisplay": "顯示 {0} 到 {1} 條，共 {2} 條"}
	},
	/**
	 * 扩展配置信息
	 */
	extendSetting: function () {
		var that = this, DWGridSetting = gridobj, grid = $grid;
		//国际化
		$.extend(DWGridSetting, this.awsgridRegional[DWGridSetting.language]);
		$.extend(DWGridSetting.pageModel, this.awsGridPagerRegional[DWGridSetting.language]);
		//editor边框
		if (DWGridSetting.editModel) {
			DWGridSetting.editModel.cellBorderWidth = 1;
		} else {
			DWGridSetting.editModel = {cellBorderWidth: 1}
		}
		//边框样式
		if (DWGridSetting.cls) {
			grid.addClass(DWGridSetting.cls);
		}
		//其他样式
		if (DWGridSetting.collapsible) {
			DWGridSetting.collapsible.css = {zIndex: 497}
		} else {
			DWGridSetting.collapsible = {css: {zIndex: 497}}
		}
		DWGridSetting.collapsible.ctitle = 展开;
		DWGridSetting.collapsible.etitle = 收起;
		DWGridSetting.collapsible.ttitle = 最大化;
		DWGridSetting.toggle = function (event, obj) {
			if (obj.state == "max") {
				$("#" + boDefName).find(".ui-icon.ui-icon-arrow-4-diag").attr("title", 还原窗口);
			} else {
				$("#" + boDefName).find(".ui-icon.ui-icon-arrow-4-diag").attr("title", 最大化);
			}
		}
		//DWGridSetting.dragColumns = {enabled  :  false};
		DWGridSetting.swipeModel = {on: false};
		//空数据显示
		DWGridSetting.noRows = function (obj) {
			return that.noRowsShow(obj);
		}
		//优化中文排序
		for (var i = 0; i < DWGridSetting.colModel.length; i++) {
			var CM = DWGridSetting.colModel[i];
			if (CM.sortable) {
				CM.sortType = this.sortType;
			}
		}
		//冻结列优化没有check情况
		if (DWGridSetting.freezeCols > 0) {
			DWGridSetting.freezeCols += (gridobj.colModel.length > 0 && gridobj.colModel[0].dataIndx == "$fx1" ? 0 : 1)
		}
		if (this.customGridSetting) {
			this.customGridSetting(DWGridSetting);
		}
		//翻页事件
		// if (DWGridSetting.pageModel) {
		// 	DWGridSetting.pageModel.beforeChange = function () {
		// 		//翻页事件
		// 		var grid = that.getGrid(boDefName)
		// 		var m = grid.awsGrid("getEditData");
		// 		if (m != null && m.length > 0) {
		// 			$.simpleAlert("请保存数据后再翻页，如不需保存数据请点击刷新再翻页", "info", 3000)
		// 			return false;
		// 		}
		// 		return true;
		// 	}
		// }
	},
	/**
	 * 根据配置信息执行Grid的渲染动作
	 */
	initGrid: function (id) {
		var that = this;
		that.extendSetting();
		$grid = $("#" + id).awsGrid(gridobj);
		that.bindingEvent();
		$grid.awsGrid('enableSelection');
	},
	bindingEvent: function () {
		var that = this;
		if (isSingleRecord) {
			$("#toolbar").addClass("singleRecord");
			if ($(".dw-toolbar").length > 0) {
				$(".dw-toolbar").addClass("singleRecord");
				$("#simple-right").css("border", "0");
			}
			$(".ui-grid-toolbar.pq-toolbar").eq(0).appendTo($("#toolbar"));
			$grid.on('awsgridcellclick', function (evt, ui) {
				var rowData = ui.rowData;
				var BINDID = getGridFieldValue(rowData, 'BINDID');
				if (BINDID == 'aws_dw_column_value_null') {
					return;
				}
				openFromById(BINDID);
			});
			return;
		}
		var doGridSelectEvent = function (evt, ui) {
			for (var k in ui.rows) {
				if (typeof ui.rows[k] == "function") {
					continue;
				}
				var rows = ui.rows[k];
				var rowData = rows.rowData, rowIndx = rows.rowIndx;
				if (rowData && rowData.AWS_Grid_noCheckbox) {
					$grid.awsGrid("selection", {type: 'row', method: 'remove', rowIndx: rowIndx});
				}
			}
		}
		$grid.on('awsgridselectchange', function (event, ui) {
			isShowButtonBySelected("selectchange", $(this), event, ui);
			doGridSelectEvent(event, ui);
		});
		$grid.on("awsgridcellmousedown", function (evt, ui) { //mousedown用于阻止选择事件
			var target = evt.toElement;
			if ($(target).attr("onclick") || $(target).parent().attr("onclick")) {
				evt.stopPropagation();
				evt.preventDefault();
				return false;
			}
		})
		$grid.on("awsgridnumcellclick", function (evt, ui) { //点击序号时触发选中
			//暂时闲置
		})
		$grid.on("awsgridcellclick", function (evt, ui) {
			var rowIndxPage = ui.rowIndxPage, rowIndx = ui.rowIndx, dataIndx = ui.dataIndx, colIndx = ui.colIndx, column = ui.column, rowData = ui.rowData;
			//事件设置了只读，则不能编辑
			var isReadonly = rowData.DW_EXTEND && rowData.DW_EXTEND.readonly;
			if (isReadonly) {
				return false;
			}
			return true;
		})
		// 退出编辑状态时的事件(修改显示)
		$grid.on("awsgrideditorend", function (evt, ui) {
			// 不按Esc 或者 Tab
			if (evt.keyCode != $.ui.keyCode.ESCAPE && evt.keyCode != $.ui.keyCode.TAB) {
				if (ui.$editor.attr("needsave") == "true") {//不使用blur触发save
					$grid.awsGrid("saveEditCell");
				}
			}
		});
		$grid.on('awsgridbeforeselection', function (eveƒt, obj) {
			//选中前事件
			var instance = $grid.awsGrid("getInstance").grid;
			var rowData = obj.data[obj.rowIndxPage];
			if (gridobj.selectionModel.mode == "single") {
				//完全重写
				if (instance.iRows.isSelected({
					rowIndx: obj.rowIndxPage,
					rowData: rowData
				})) {
					rowData["$fx1"] = false;
					$grid.awsGrid("selection", {type: 'row', method: 'remove', rowIndx: obj.rowIndx});
				} else {
					$(".aws-grid-cell input[type=checkbox]").prop("checked", false);
					instance.setSelection(null);
					rowData["$fx1"] = true;
					$grid.awsGrid("selection", {type: 'row', method: 'add', rowIndx: obj.rowIndx});
				}
				$grid.awsGrid('refreshCell', {rowIndxPage: obj.rowIndxPage, dataIndx: '$fx1'});
				obj.result.result = true;
			} else {
				//多选check选中
				if (instance.iRows.isSelected({
					rowIndx: obj.rowIndxPage,
					rowData: rowData
				})) {
					rowData["$fx1"] = false;
				} else {
					rowData["$fx1"] = true;
				}
				$grid.awsGrid('refreshCell', {rowIndxPage: obj.rowIndxPage, dataIndx: '$fx1'});
			}
			//没有check时不阻止userSelect事件，可能对select有影响暂且没问题
			// if (rowData && rowData.AWS_Grid_noCheckbox) {
			// 	return false;
			// }
		});
		$grid.on('awsgridrowselect', function (event, obj) {
			//取消选中
			var rowData = obj.rowData;
			if (rowData) {
				rowData["$fx1"] = true;//使gridrowselect加入选=择缓存
				DWGridEvent.gridrowselect(rowData);
			} else {
				//全选时
				var rows = obj.rows;
				for (var i = 0, size_i = rows.length; i < size_i; i++) {
					var row = rows[i];
					DWGridEvent.gridrowselect(row.rowData);
				}
			}
		});
		$grid.on('awsgridrowunselect', function (event, obj) {
			//取消选中
			var rows = [];
			if (obj.rowData) {
				rows.push({rowData: obj.rowData});
			} else {
				rows = obj.rows;
			}
			for (var i = 0, size_i = rows.length; i < size_i; i++) {
				var rowData = rows[i].rowData;
				if (rowData["$fx1"] != null) {
					rowData["$fx1"] = false;//1.使gridrowselect取消选择缓存，2.解决gridbug，check字段仍然是true问题
					//rowData["dw_dontcheck"] = true; // 20180627 解决点击check框时，取消不掉选中，加的标记
					DWGridEvent.gridrowselect(rowData);
				}
			}
		});
		$grid.on("awsgridrefresh", function (evt, ui) {
			//	selectBackgroudAll();
			$("#awsui_tooltip").remove();
			gridOtherRefresh();
			if ($.browser.isChrome) { //chrome下更精准
				var CMs = $grid.awsGrid("option").colModel;
				$grid.find("td.aws-grid-cell").each(function () {
					var obj = $(this);
					var baseScrollWidth = this.scrollWidth;
					var baseText = obj.text();
					if (obj.outerWidth() < this.scrollWidth) {
						var idx = $(this).attr("pq-col-indx");
						if (idx == null) {
							baseText = HtmlUtil.htmlEncode($(this).text());
						} else {
							var dataIndx = $grid.awsGrid("getCellIndices", {$td: $(this)}).dataIndx;
							if (window.DW_Encode_Column[dataIndx]) {
								baseText = HtmlUtil.htmlEncode(baseText);
								baseText = baseText.replace(/'/g, "");
							}
						}
						obj.attr("awsui-qtip", "text:'" + baseText.replace(/'/g, "\\'") + "',position:'bottom'");
					}
				});
			}
			scrollToolBar(); // 工具条滚动机制
			//设置机制
			if (typeof DWDesigner != "undefined") {
				if (DWDesigner.refreshGrid) {
					DWDesigner.refreshGrid();
				}
			}
			setTimeout(function () {
				$grid.awsGrid("scrollRow", {rowIndxPage: 0})
			})
		});
		$grid.on("pqscrollbardrag", function (event, ui) {
			if (ui.evt != null) {
				//滚动条时退出编辑
				$grid.awsGrid("quitEditMode");
			}
		});
		$grid.on("pqpagerbeforechange", function (event, ui) {
			that.recordSelection();
		});
		$grid.on("awsgrideditorblur", function (evt, ui) {
			if (ui.$editor.attr("needsave") == "true") {//不使用blur触发save
				return false;
			}
			return true
		});
		$grid.on("awsgridcolumnresize", function (event, ui) {
			columnSet.saveResize(ui.column, ui.newWidth);
		});
	},
	recordSelection: function () {
		//记录选中状态
		var cols = $grid.awsGrid("option").colModel;
		if (cols[0] != null && cols[0].dataIndx == "$fx1" && cols[0].hidden !== true) {
			var datas = $grid.awsGrid("option").dataModel.data;
			for (var k in datas) {
				if (typeof datas[k] == "function") {
					continue;
				}
				DWGridEvent.gridrowselect(datas[k]);
			}
		}
	},
	columnCustomHtml: function () {
		return "<span style='margin-left: 6px;cursor: pointer;word-break: normal;font-size: 12px;letter-spacing: 2px;' onclick='columnSet.openCusClu()'>▪▪▪</span>";
	},
	columnEditable: function (obj) { //是否可编辑方法
		if ($("div.ui-tooltip-content").length > 0) {
			//validate警告时不允许编辑
			return false;
		}
		return true;
	},
	validate: function (obj, uiType) {
		var c = obj.column, editRule = c.editRule, val = obj.value;
		var checkObj = this.checkData(val, editRule);
		if (!checkObj.isOk) {
			obj.msg = checkObj.title;
			return false;
		}
		return true;
	},
	checkData: function (val, editRule) {
		val += "";//转换字符串
		//required存储相反的
		var dataIsOk = false, fieldname = editRule["lable"], req = !editRule["required"], length = editRule["length"], dataType = editRule["dateType"], fmtnum = editRule["fmtnum"], ty = editRule["type"];
		if ((ty == "num" || dataType == "NUMBER") && typeof val == "string") {
			val = val.replace(/,/g, "");
		}
		var error = false;
		var title = "[" + fieldname + "]";
		if (req && (val === "" || val == null)) {
			title = title + " " + 不允许为空;
			error = true;
		}
		if (length != "0" && length != "" && !error) {
			if (val != null && val.length > parseInt(length, 10)) {
				title = title + " " + 长度不能大于 + " " + length + " " + 个字符;
				error = true;
			}
		}
		if ((ty == "num" || dataType == "NUMBER") && !error) {
			var finalmax = "9223372036854775807";
			if (val != "" && val != null) {
				if (isNaN(val)) {
					title = title + " " + 必须为数字;
					error = true;
				}
				if (!error) {
					var tempVal = val, tempArr = tempVal.split("."), tempLong = tempArr[0];
					if (tempLong.length > finalmax.length || (tempLong.length == finalmax.length && tempLong > finalmax)) {
						title = title + " " + 数值过大;
						error = true;
					}
				}
				if (!error) {
					if (null != fmtnum && $.trim(fmtnum) != "") {
						var temp = (val).split(".");
						if (temp[1] != null && temp[1].length > parseInt(fmtnum, 10)) {
							title = title + " " + 必须保留 + " " + fmtnum + " " + 位小数;
							error = true;
						}
					}
				}
			}
		}
		if (error) {
			// obj.focus();
			// var td = $grid.awsGrid("getCell", {
			// 	rowIndx:  json["rowIndx"],
			// 	dataIndx:  json["dataIndx"]
			// });
			// td.tooltip({
			// 	autoClose: true,
			// 	bordercolor: "#ff0000",
			// 	color: "#ff0000",
			// 	text: title,
			// 	position: "right"
			// });
			dataIsOk = false;
		} else {
			dataIsOk = true;
		}
		return {title: title, isOk: dataIsOk};
	},
	ajaxSave: function (evt, obj) {
		var rowIndx, fieldName, inValue, rowData;
		for (var i in obj.rowList) {
			if (typeof obj.rowList[i] == "function") {
				continue;
			}
			var row = obj.rowList[i];
			for (var k in row.newRow) {
				if (typeof row.newRow[k] == "function") {
					continue;
				}
				fieldName = k;
				inValue = row.newRow[k];
			}
			rowData = row.rowData;
			rowIndx = row.rowIndx;
		}
		var option = $grid.awsGrid("option"), curPage = option.pageModel.curPage, rPP = option.pageModel.rPP;
		updateRuleSave(inValue, fieldName, rowIndx % rPP, rowData);
	},
	hideCheck: function (rowData) {
		var styleInfo = getGridFieldValue(rowData, 'AWS_DW_FIXED_COLUMN_STYLE');
		if (styleInfo != null && styleInfo.noCheck) {
			rowData.AWS_Grid_noCheckbox = true;
			return;
		}
		if (styleInfo != null && styleInfo.isCanDelete == 0) {
			rowData.AWS_Grid_noCheckbox = true;
		}
	},
	sortRemote: function (obj, cond) {
		if (obj.dataModel.sorting == "remote" && obj.dataModel.sortIndx != null) {
			var sortObjs = [{
				sortIndx: obj.dataModel.sortIndx,
				sortDir: obj.dataModel.sortDir
			}];
			if (cond) {
				cond = JSON.parse(cond);
				cond.headOrder = sortObjs;
			} else {
				cond = {headOrder: sortObjs};
			}
			headOrder = sortObjs;
			condition = JSON.stringify(cond);
			return condition;
		}
		return cond;
	},
	sortType: function (rowData1, rowData2, dataIndx) {
		var d1 = rowData1[dataIndx] == null ? "" : rowData1[dataIndx];
		var d2 = rowData2[dataIndx] == null ? "" : rowData2[dataIndx];
		return d1.localeCompare(d2, "zh");
	},
	noRowsShow: function (obj) {
		if ($grid == null || $grid.awsGrid("getInstance").grid.showLoadingCounter > 0) {
			return "";
		}
		var B_$CONT_H = 435, B_$CONT_CONVERT = 95;
		var $cont = obj.$cont, hscrollHeight = $cont.find(".pq-hscroll.pq-sb-horiz.pq-sb-horiz-wt").height(), h = $cont.height() - hscrollHeight, imgw = 135, noRowsStr = 暂无搜索结果;
		if (h < B_$CONT_CONVERT) {
			imgw = 25;
			h = h < 25 ? 25 : h;
		} else if (h < B_$CONT_H) {
			imgw = (imgw) / B_$CONT_H * h;
			imgw = imgw < 50 ? 50 : imgw;
		}
		var t = (h - imgw) / 2;
		t -= t * 0.35;
		var styleDiv = " style='height:" + h + "px;padding-top:" + t + "px;'";
		if (h < B_$CONT_CONVERT) {
			return "<div class='noRowShow' " + styleDiv + ">" +
				"<img   style= 'height:" + imgw + "px' src='../commons/js/jquery/themes/default/ui/images/noResult.png'/>" +
				"<div style='font-size:12px;display: inline-block;vertical-align: top;margin-top: 5px'>" + noRowsStr + "</div>" +
				"</div>";
		}
		var img = " style= 'height:" + imgw + "px;'";
		var html = "<div class='noRowShow' " + styleDiv + ">" +
			"<div>" +
			"<img  " + img + " src='../commons/js/jquery/themes/default/ui/images/noResult.png'/>" +
			"<div style='margin-top:14px;'>" + noRowsStr + "</div>" +
			"</div></div>"
		$cont.append(html);
	},
	doDatasExcute: function (json, opt) {
		var jsonArray = json.data.maindata;
		var defaultData = [];
		var highestSecurity = -1;
		for (var i = 0; i < jsonArray.items.length; i++) {
			var data = jsonArray.items[i];
			if (opt.isShowHighSecurity) {
				var hsecurity = data.AWS_DW_FIXED_COLUMN_STYLE.h_s_l;
				if (hsecurity && hsecurity > highestSecurity) {
					highestSecurity = hsecurity
				}
			}
			if (opt.hideCheck) {
				DWGrid.hideCheck(data);
			}
			DWGridEvent.setSelect(data);
			defaultData.push(JSON.parse(JSON.stringify(data)));
		}
		if (opt.isShowHighSecurity) {//&& highestSecurity > -1){
			highestSecurity = highestSecurity < 0 ? 0 : highestSecurity;
			var label = securityText[highestSecurity] + "<span>*</span>";
			if ($("#showHighSecurityDiv").length > 0) {
				$("#showHighSecurityDiv").html(label);
				$("#showHighSecurityDiv").show();
			} else {
				$("body").append("<div id=\"showHighSecurityDiv\" class=\"highSecurityDiv\">" + label + "</div>")
			}
			$("#viewMenuDiv").css("right", "72px");
		} else {
			$("#showHighSecurityDiv").hide();
			$("#viewMenuDiv").css("right", "5px");
		}
		return {defaultData: defaultData};
	},
	summary: {
		datas: {},
		$summary: null,
		summaryRender: function (evt, ui, that) {
			this.$summary = $("<div id='totalid' class='aws-grid-summary'></div>").prependTo($(".aws-grid-bottom", that));
		},
		doSumShow: function (ui, grid, visualCount) {
			grid = grid ? grid : $grid;
			ui = ui ? ui : grid.awsGrid("option");
			if (!ui.dataModel.data || ui.dataModel.data.length == 0) {
				if (this.$summary.height() > 0) {
					this.$summary.hide();
					grid.awsGrid("getInstance").grid.iRefresh.setContAndHeaderHeight()
				}
				return;
			}
			this.$summary.show();
			var that = this;
			var newDatas = [];
			//处理虚拟统计
			if (visualCount && visualCount.length > 0) {
				var tos = calculateSummary(ui != null ? ui.data : [], visualCount);
				$.extend(that.datas[0], tos);
			}
			//货币格式化
			for (var i in that.datas) {
				if (typeof that.datas[i] == "function") {
					continue;
				}
				for (var k in that.datas[i]) {
					if (typeof that.datas[i][k] == "function") {
						continue;
					}
					that.datas[i][k] = formaterTool.formatterObject(that.datas[i][k]);
				}
			}
			//组合数据生成表格
			newDatas.push({forceSummary: true, rowData: that.datas[0], cellTitle: 合计, index: 0})
			newDatas.push({forceSummary: true, rowData: that.datas[1], cellTitle: 统计, index: 1})
			grid.awsGrid("createTable", {data: newDatas, $cont: that.$summary, isCount: true});
			//优化合计标题，有序号和checkbox时合并
			if (gridobj.colModel[0].dataIndx == "$fx1" && gridobj.numberCell.show) {
				$("#totalid .pq-summary-row").each(function () {
					var $tds = $(this).find("td");
					$tds.eq(1).remove();
					$tds.eq(0).attr("colspan", 2);
				});
			}
			//遮挡多出的部分
			that.createFender(); //调用挡泥板
		},
		createFender: function () {
			if (gridobj.customSet) {
				//创建挡泥板：2行以上时由于上边框存在时会导致第一行的下边框消失，解决办法table设置背景色，在通过这个方法进行遮挡自定义列时的空白区域
				var width = "47", height = $("#totalid table:first").height() + 1, borderTop = "";
				if ($(".pq-sb-slider.pq-sb-slider-h.ui-draggable:visible").length > 0) {
					borderTop = "border-top:1px solid  #D0D0D0;"
				}
				var style = borderTop + "z-index:1;background-color:#fff;position:absolute;width:" + width + "px;height:" + height + "px;top:-1px;left:" + ($("#totalid table:last").width() - $("#totalid .aws-grid-cont-inner:first").width() - 46) + "px";
				$("#totalid .aws-grid-cont-inner:last").append("<div style='" + style + "'></div>");
			}
		},
		calculateSummary: function (datas, array) {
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
		},
		getSumData: function (totalsum) {
			var jas = {
				AWS_DW_FIXED_COLUMN_STYLE: {
					isT: true,
					color: "black"
				}
			};
			var jat = {
				AWS_DW_FIXED_COLUMN_STYLE: {
					isT: true,
					color: "black"
				}
			};
			var cs = gridobj.columnModel;
			for (var i = 0; i < cs.length; i++) {
				if (totalsum[cs[i].dataIndx] != null) {
					jas[cs[i].dataIndx] = totalsum[cs[i].dataIndx].sum;
					jat[cs[i].dataIndx] = totalsum[cs[i].dataIndx].total;
				}
			}
			return [jas, jat];
		}
	},
	initDesignerToolbar: function () {
		if (typeof DWDesigner != "undefined") {
			DWDesigner.toolbar.init();
		} else {
			$(function () {
				if (typeof DWDesigner != "undefined") {
					DWDesigner.toolbar.init();
				}
			});
		}
	}
}

function refreshGridData() {
	var fn = function () {
		$.simpleAlert(数据已刷新, "info", 2000);
	}
	if (window.DWdataList) {
		DWPC.dataModel.refreshData({callback: fn});
		return;
	}
	if (!isSingleRecord) {
		refreshQueryBtn();
		$grid.awsGrid("refreshDataAndView", {callback: fn});
	} else {
		var pageNow = $("#pageNow").val();
		gotoRecordPage(pageNow == null || pageNow == "" ? 1 : pageNow, null, null, fn);
	}
}

function refreshQueryBtn() {
	var btns = $("button[name=DW_toobar_searcher]");
	var params = {
		cmd: "CLIENT_DW_QUERYBTDATA_JSON",
		sid: sessionId,
		dwViewId: dwViewId,
		appId: $("#appId").val(),
		processGroupId: processGroupId,
		condition: condition
	}
	if (btns.length > 0) {
		var p = {
			type: "POST",
			url: "./jd",
			data: params,
			dataType: "json",
			alert: false,
			success: function (r) {
				if (r.result == "ok") {
					btns.each(function (i) {
						$(this).find("span").text("(" + r.data.ls[i] + ")");
					});
				}
			}
		}
		awsui.ajax.request(p);
	}
}

// 不允许删除时显示复选框
function getGridSelectedDel() {
	var list = "";
	var selectedItems = getGridSelectedRows();
	var rPP = $grid ? $grid.awsGrid("option").pageModel.rPP : -1; //兼容卡片
	if (selectedItems.length) {
		for (var i = 0; i < selectedItems.length; i++) {
			var selectedobj = selectedItems[i], selectedItem = selectedobj.rowData, rowIndx = selectedobj.rowIndx;
			if (selectedItem !== null && getGridFieldValue(selectedItem, "AWS_DW_SELECTED_ID")) {
				var styleInfo = getGridFieldValue(selectedItem, "AWS_DW_FIXED_COLUMN_STYLE");
				var no = rPP == -1 ? rowIndx : (rowIndx % rPP);
				list += " " + selectedItem.AWS_DW_SELECTED_ID + "|" + styleInfo.isCanDelete + "|" + (no + 1) + "|" + styleInfo.dMsg + "|" + selectedItem._ID;
			} // end if
		}
	}// end if
	return list;
}

function getScrollBarWidth(id) {
	var noScroll, scroll, oDiv = document.createElement("DIV");
	oDiv.style.cssText = "position:absolute; top:-1000px; width:100px; height:100px; overflow:hidden;";
	noScroll = document.body.appendChild(oDiv).clientWidth;
	oDiv.style.overflowY = "scroll";
	scroll = oDiv.clientWidth;
	document.body.removeChild(oDiv);
	return noScroll - scroll;
}

// 重置高度
function resizeDwGrid() {
	var isDesigner = typeof DWDesigner != "undefined";
	scrollBarWidth = getScrollBarWidth("div_4");
	try {
		var isDesign = typeof isDWDesign != "undefined";
		var bnds = $("button[name=DW_toobar_searcher]");
		if (bnds.length > 0 || isDesign) {
			var $dwStbDiv = $("#dw_stb_div");
			$dwStbDiv.append(bnds);
			// 计算高度
			var toolbarDiv = $("div.ui-grid-toolbar.pq-toolbar");
			var toolbarDivHeight = 58;
			if (isDesign) {
				if (bnds.length == 0 && !$dwStbDiv.hasClass("designEdit")) {
					toolbarDivHeight = 44;
					$dwStbDiv.addClass("dwQseacherBtnEmpty")
				} else {
					toolbarDivHeight = 66;
					//$dwStbDiv.removeClass("dwQseacherBtnEmpty")
				}
			}
			if ($("#select_workflow:visible").length > 0 || toolbarDiv.find("#scroll button").length > 0 || toolbarDiv.find("> button").length > 0) {
				toolbarDiv.css({
					height: toolbarDivHeight,
					overflow: "visible",
					"background-color": "#FFF"
				});
				if (!isDesign) {
					if ($dwStbDiv.length == 1) {
						$("#scroll").after($dwStbDiv);
					}
				}
			} else {
				toolbarDiv.css({
					height: isDesign ? toolbarDivHeight : "28px",
					overflow: "visible"
				});
				$dwStbDiv.width(toolbarDiv.width() - toolbarDiv.find("img").length * 24);//作用防止遮挡右侧按钮
			}
		}
		var nullZero = function (obj) {
			return obj ? obj : 0;
		}
		var searchHeight = nullZero($("#searchertoolbar").outerHeight()) + ($("button[name=popbtn]").length > 0 ? 4 : 0); //列表情况补充4padding
		var backUrlDivHeight = nullZero($("#backUrlDiv").outerHeight());
		var tabHeight = nullZero($("#awsui-tabs").height());
		var headHeight = nullZero($('#simple-head').height());
		var printDivHeight = nullZero($("#DWprintDiv").outerHeight());
		var unknowH = window.DWdataList && $("#independent_toolbar").length == 0 ? 0 : 23;
		var gridHeight = $(window).height() - printDivHeight - searchHeight - tabHeight - unknowH - headHeight - backUrlDivHeight;
		var hasTreeWidth = 0; //导航树布局宽度适应
		if ($('#tree').length > 0) {
			hasTreeWidth = 17;
			window.setTimeout(function () {
				var treeSearcherH = $("#dw_tree_searcherDiv").length > 0 ? $("#dw_tree_searcherDiv").height() : 0;
				$('#tree').height($('#tree').parent().height() - 18 - treeSearcherH);
			}, 1);
		}
		// if (gridHeight < 400) {
		// 	var parentDW = $("div[id=" + dwViewId + "]", parent.document);
		// 	if (parentDW.length > 0 && parentDW.hasClass('urlFrameContainer')) {
		// 		gridHeight = parentDW.height();
		// 	}
		// }
		resizeReport(gridHeight);
		// var dw_centerGridPLeft = parseInt($("#dw_centerGrid").css("padding-left"), 10);
		// var dw_centerGridPRight = parseInt($("#dw_centerGrid").css("padding-right"), 10);
		var dwcalendarWidth = $(".dwcalendar").length > 0 ? ($(".dwcalendar").outerWidth() + 11) : 0;  //16 , 32
		var gridWidth = $(window).width() - $('#simple-left').outerWidth() - $('#simple-layout-separater').outerWidth() - dwcalendarWidth - hasTreeWidth - 19;
		if (isSingleRecord) {
			// 单记录布局ifram高度/宽度
			var gridth = $(".aws-grid-toolbar").height();
			$("#pageFrameDiv").css({
				height: gridHeight - (!gridth ? 0 : gridth) - 35,
				width: gridWidth + 18,
				"overflow": "hidden"
			});
			$grid.awsGrid('option', 'width', $('#singleDlg').width() - 11);
			$grid.awsGrid('option', 'height', $('#singleDlg').height() - 21);
			$grid.awsGrid("refresh");
			return false;
		}
		if (!window.DWdataList) {
			$grid.awsGrid('option', 'width', gridWidth);
		}
		if ($("#InnerPane").is(":visible")) {
			gridHeight -= $("#InnerPane").height();
		}
		if (gridHeight - $(".aws-grid-header-table").height() < 100) {
			$("#firstmainid").height($(window).height() - tabHeight - 10 - (!headHeight ? 0 : headHeight));
			gridHeight = gridobj.dataModel.rPP * 34 + 10 + $(".aws-grid-bottom").height() + $(".aws-grid-toolbar").height() + $(".aws-grid-header-table").height()
		} else {
			$("#firstmainid").css("height", "auto");
		}
		if (window.DWdataList) {
			DWPC.resize({
				width: gridWidth,
				height: gridHeight - ($("#independent_toolbar").length > 0 ? ($("#independent_toolbar").outerHeight() - 6) : 0)
			});
		} else {
			$grid.awsGrid('option', 'height', gridHeight);
			$grid.awsGrid("refresh");
		}
		if ($(".dwcalendar").length > 0) {
			//日历模式 表格优化
			$(".dwcalendar").css({
				"float": "left",
				"margin-top": 0,
				"margin-left": 8
			});
			if ($(".aws-grid").length > 0) {
				$("#dw_centerGrid").css({
					display: "inline-block"
				});
				$(".aws-grid").css({
					"box-shadow": "0px 0px 0px #DDD",
					"border-color": "#ececec"
				});
			} else {
				$("#dw_centerGrid").css({
					width: gridWidth + 9
				});
				if (DWPC.dataModel.type == "card") {
					$(".dataDiv").width(gridWidth - 3);
				}
			}
		}
		var $inner = $("#InnerPane");
		$inner.width($inner.parent().width() - 3); //内嵌容器
		if (isDesigner) {
			DWDesigner.resize();
		}
	} catch (e) {
	}
}

//针对打印的初始化
function initPrint() {
	$("#dw_centerGrid").css("height", "");
	$("#table_div").height($("#table_div").height());
	$("body").css("overflow", "auto");
	$("#center_Table ").css("table-layout", "");
	$("#printPagDiv").width($("#d_header").width()).css("text-align", "center");
}

function gotoPage(pageNow) {
	var params = {};
	params['cmd'] = 'CLIENT_DW_DATA_GRIDJSON';
	params['processGroupName'] = processGroupName;
	params['processGroupId'] = processGroupId;
	params['isDesign'] = typeof DWDesigner != "undefined";
	params['appId'] = $("#appId").val();
	params['dwViewId'] = dwViewId;
	params['pageNow'] = pageNow;
	params['condition'] = condition;
	doAjax(params);
}

// 手动默认查询
function startSearch() {
	if (typeof (advancedSearchSubmitFunction) == "function") {
		advancedSearchSubmitFunction();
	} else {
		doSearch();
	}
}

var sType;

// 0 高级 ,1 快速
function doBtnQuery(id) {
	if (DWSearcher.check()) {
		return;
	}
	if (setBtnState(id)) {
		return;
	}
	if (isLike || sType == 0) {
		if (window.advancedSearchSubmitFunction != null) {
			advancedSearchSubmitFunction(true);
		} else {
			doSearch(getFixedValAll(true));
		}
	} else {
		doSearch(getFixedValAll(true));
	}
}

function setBtnState(id) {
	var obj = id != null ? $("#" + id) : $("button[name=DW_toobar_searcher]:first");
	if (obj.hasClass("dw-sbtn-select") || obj.length == 0) {
		return true;
	}
	if (!obj.hasClass("disable")) {
		$("button[name=DW_toobar_searcher].dw-sbtn-select").removeClass("dw-sbtn-select").addClass("dw-sbtn-unselect");
		obj.removeClass("dw-sbtn-unselect").addClass("dw-sbtn-select");
	}
}

// 处理查询的动作
var condition;

// 如有统计修改将会用作统计 options 参数统计配置
function doSearch(cs, isOrder, isTree, isClickScope, options) {
	options = options ? options : {};
	if (window.tree) {
		cs = getTreeCondition(cs, isTree);
	}
	var contemp = {};
	if (!isOrder) {
		cs = cs != null ? cs : {};
		var flag = true;
		if (typeof (diyCheckCondition) == "function") {
			flag = diyCheckCondition(cs);
		}
		if (flag == false) {
			return;
		}
		if (DWSearcher.check(cs)) {
			return;
		}
		var tabsearch = $("button.button.dw-sbtn-select");
		var tcond;
		if (tabsearch.length > 0) {
			tcond = getFixedVal(tabsearch);
		} else {
			tcond = "";
		}
		contemp.cond = {};
		if (cs.likeC) {
			contemp.cond.likeC = cs.likeC;
		}
		if (dwType == 2) {
			//TODO 条件重新规整
		} else {
			if ($grid != null && $grid.urlcont) {
				contemp.cond.likeC = contemp.cond.likeC != null ? contemp.cond.likeC : [];
				for (var i = 0; i < $grid.urlcont.length; i++) {
					var fd = $grid.urlcont[i].fd || $grid.urlcont[i].Field;
					if (fd != null && fd.indexOf("OBJ_") > -1 && fd.length > 36) {
						continue;
					}
					contemp.cond.likeC.push($grid.urlcont[i]);
				}
			}
		}
		if (cs.qk && cs.qk.length > 0) {
			contemp.cond.qk = cs.qk;
		}
		if (cs.xCond && cs.xCond != "") {
			contemp.cond.xCond = cs.xCond;
		}
		contemp.tcond = {
			qk: tcond
		};
	} else {
		contemp = condition ? JSON.parse(condition) : {};
	}
	if (headOrder != null) {
		contemp.headOrder = headOrder; //表头排序
	}
	if (queryOrder != null) {
		contemp.queryOrder = queryOrder;
	} else {
		queryOrder = $("li[name=DWorders]:first").attr("value");
		if (queryOrder != null) {
			contemp.queryOrder = queryOrder;
		}
	}
	if (window.DW_Calendar_Conf) {
		DWCalendarHelper.buildCondition(contemp);
	}
	condition = JSON.stringify(contemp);
	if (dwType == 2 && window.$grid == null) {
		if (dwReportType == 3) {
			// 报表查询方式
			if (window.dwChartBuilder)
				window.dwChartBuilder.queryReportDatas(getReportCondition());
		} else if (dwReportType == 1) {// 普通
			window.tableBuilder.queryReportDatas(getReportCondition(), isClickScope);
		} else if (dwReportType == 2) { // 交叉
			window.crossBuilder.queryReportDatas(getReportCondition(), isClickScope);
		} else if (dwReportType == 4) {
			if (window.diyReportUrlSearch) {
				if (!window.diyReportUrlSearch()) {
					return;
				}
			}
			openUrlByFrame("pageFrame", {action: DWReportBaseUrl, needTarget: true, condition: condition});
		}
	} else {
		if (window.DWdataList) {
			condition = getReportCondition();
			DWPC.dataModel.refreshData();
		} else {
			var DM = $grid.awsGrid("option", "dataModel");
			var PM = $grid.awsGrid("option", "pageModel");
			PM.curPage = 0;
			DM.location = "remote";
			DM.getUrl = function (obj) {
				return {
					url: './jd',
					data: {
						cmd: "CLIENT_DW_DATA_GRIDJSON",
						sid: $("#sid").val(),
						isDesign: typeof DWDesigner != "undefined",
						appId: $("#appId").val(),
						pageNow: obj.pageModel.curPage == 0 ? 1 : obj.pageModel.curPage,
						dwViewId: dwViewId,
						processGroupId: processGroupId,
						processGroupName: processGroupName,
						limit: obj.pageModel.rPP,
						condition: DWGrid.sortRemote(obj, condition)
					}
				};
			};
			if (isSingleRecord && $('#singleDlg').is(":hidden")) {
				$('#singleDlg').dialog();
				$grid.width($('#singleDlg').width() - 11);
				$grid.height($('#singleDlg').height() - 21);
				$grid.awsGrid("refresh");
			}
			$grid.awsGrid("refreshDataAndView");
		}
	}
	if (window.DW_Calendar_Conf && !options.isCalendar) {
		if (DW_Calendar_Conf.calendar) {
			DW_Calendar_Conf.calendar.setPoints();
		}
	}
}

function getTreeCondition(cs, isTree) {
	if (isTree) {
		// 树条件缓存
		tree.treeCondition = cs;
	} else {
		// 主条件缓存
		tree.condition = cs;
	}
	if (tree.condition == null && tree.treeCondition == null) {
		return;
	}
	if (tree.treeCondition == null) {
		return tree.condition;
	}
	if (tree.condition == null) {
		if (condition != null) {
			cs = condition ? JSON.parse(condition)["cond"] : {};
			cs.qk = [];
			if (!$.isArray(tree.treeCondition.qk)) {
				tree.treeCondition.qk = JSON.parse(tree.treeCondition.qk);
			}
			for (var i = 0; i < tree.treeCondition.qk.length; i++) {
				cs.qk.push(tree.treeCondition.qk[i]);
			}
			return cs;
		}
		return tree.treeCondition;
	}
	cs = tree.condition ? JSON.parse(JSON.stringify(tree.condition)) : {};
	if (cs.qk) {
		if (tree.treeCondition) {
			if (typeof tree.treeCondition.qk == "string") {
				tree.treeCondition.qk = JSON.parse(tree.treeCondition.qk);
			}
			// 如果存在qk则把树的条件加入主条件中
			for (var i = 0; i < tree.treeCondition.qk.length; i++) {
				cs.qk.push(tree.treeCondition.qk[i]);
			}
		}
	} else {
		cs.qk = tree.treeCondition.qk;
	}
	return cs;
}

var queryOrder;
var headOrder;

function setQueryOrder(obj) {
	if (typeof $grid != "undefined") {
		$grid.awsGrid("option", "dataModel.sortIndx", null);
	}
	queryOrder = $(obj).attr("value");
}

function orderSel() {
	$("#orderSel").menu({
		target: $("#orderListBtn"),
		position: "right"
	});
}

// 重置查询
function doSearchReset(obj) {
	if (obj != null && $(obj).hasClass("qSearchFilterd")) {
		return;
	}
	resetVal();
	if (window.advancedSearchRestFunction) {
		advancedSearchRestFunction();
	}
	// $("#searchertoolbar input").val("");
	// advancedSearchRestFunction();
	doSearch();
}

function resetVal() {
	$("#searchertoolbar select[name=qkcond]").each(function (i) {
		$(this).val($(this).find("option").first().val()).trigger("change");
	});
	$("#highSearcherLayout .awsui-checkbox ,#searchertoolbar .awsui-checkbox").check("option", "checked", false);
	$("input[name=xcond]").val("");
	$("#DW_srBtn").attr("disabled", "true");
	$("#DW_srBtn").addClass("disable");
}

// 导出弹出配置
function AWSDWExportDataPop(obj, event) {
	if (event != null && $("#reportDownLoadPoint").length == 0) {
		var tl = $("#DW_Report_Div").offset()
		var top = tl.top;
		var left = tl.left;
		$("body").append("<div id='reportDownLoadPoint' style='position: absolute;width:16px;height:16px;z-index:-1;'>&nbsp;</div>");
		$("#reportDownLoadPoint").css({
			top: top + event.target.transform[5] - 8,
			left: left + event.target.transform[4] - 8
		});
		obj = $("#reportDownLoadPoint").get(0);
	}
	$("#DW_content_export").popbox({
		target: obj,
		width: 412
	});
	if (dwType == 2 && (dwReportType == 1 || dwReportType == 2)) {
		$("#maxNum").attr("title", 填写0或不填为导出模板);
	}
	$("#DW_content_export").css({
		height: "auto"
	});
	var eh = $("#econtentdiv").height();
	if (eh > 480) {
		$("#econtentdiv").height(480);
	}
	//是否显示导出选中行
	if (window.$grid != null && !window.isSingleRecord) {
		var sels = getGridSelectedRows();
		if (sels.length > 0) {
			$("#exportSelectedtr").show();
		} else {
			$("#maxNum").removeAttr("disabled");
			$("#exportSelected").check("option", "checked", false);
			$("#exportSelectedtr").hide();
		}
	}
}

// 导出
function AWSDWExportData() {
	$("#DW_content_export").popbox("close");
	var showName = [];
	var type = $("#DW_content_export input[name='dwexportradio']:checked").val();
	var objReg = /^\d+$/;
	var maxNum = $("#maxNum").val();
	if (maxNum != "" && !objReg.test(maxNum)) {
		$.simpleAlert(限制条数需要填写正整数, "info", 2000);
		return;
	}
	if (parseInt(maxNum, 10) > 100000) {
		awsui.MessageBox.confirm(提示, 如果实际数据大于 + " 100000 " + 条数据需要更多的等待时间是否继续, goOnEx);
	} else {
		goOnEx();
	}
	
	function goOnEx() {
		var paperSize = $("#paperSize").val();
		var paperLayout = $("#paperLayout").val();
		/*
		 * var begin = $("#beginNum").val(); var end = $("#endNum").val(); if (begin != "" && !objReg.test(begin)) {
		 * $.simpleAlert("[开始数据条数]不是正整数", "info", 2000); return; } if (end != "" && !objReg.test(end)) {
		 * $.simpleAlert("[结束数据条数]不是正整数", "info", 2000); return; } if(end != "" && begin != "" && parseInt(end,10) <
		 * parseInt(begin,10)){ $.simpleAlert("[开始数据条数]不能大于[结束数据条数]", "info", 2000); return; }
		 */
		var dwExportshowNames = $("#dwExportHideNames").find("input[name='dwExportHideName']");
		dwExportshowNames.each(function () {
			if (this.checked) {
				showName.push(this.value);
			}
		});
		if (showName.length == 0 && !(dwType == 2 && dwReportType == 3)) {
			$.simpleAlert("请至少选择一列导出", "info", 2000);
			return;
		}
		var pageSize = 0, pageNow = 0, currentTotal = -1;
		var isCp = $("#exportPScp").prop("checked");
		if (isCp) {
			if (dwType == 1 || dwType == 0) {
				var pageModel = $grid.awsGrid("option").pageModel;
				pageSize = pageModel.rPP;
				pageNow = pageModel.curPage;
				currentTotal = $grid.awsGrid("option").dataModel.data.length;
			} else if (dwType == 2 && dwReportType == 1) {
				pageSize = dwPageInfo.pageSize;
				pageNow = dwPageInfo.pageNow;
				if (pageSize == pageNow) {
					var s = 0;
					for (var i in reportData) {
						if (typeof reportData[i] == "function") {
							continue;
						}
						s++;
					}
					currentTotal = s;
				} else {
					currentTotal = pageSize;
				}
			}
		}
		var config = {
			// begin: begin,
			// end: end,
			maxNum: maxNum,
			pageNow: pageNow,
			pageSize: pageSize,
			currentTotal: currentTotal,
			isCp: isCp,
			useShowRule: $("#useShowRule").prop("checked"),
			paperSize: paperSize,
			paperLayout: paperLayout,
			hideName: showName + ""
		}
		if ($("#exportSelected").prop("checked")) {
			var exportIds = [];
			var selectedDatas = getGridSelectedRows();
			for (var i = 0, size_i = selectedDatas.length; i < size_i; i++) {
				var selectedDatum = selectedDatas[i].rowData;
				exportIds.push(getGridFieldValue(selectedDatum, identifier));
			}
			config.exportSelectDatas = exportIds;
			config.exportType = "exportSelected";
		}
		var params = {
			cmd: "CLIENT_DW_DATA_EXPORT",
			appId: $("#appId").val(),
			processGroupId: processGroupId,
			dwViewId: dwViewId,
			type: type,
			config: JSON.stringify(config),
			condition: getReportCondition()
		}
		doExportAjax(params);
	}
}

// 导出按钮check
function changeExportType() {
	if ($("#eepdf").is(":checked")) {
		$("#pdfconfig").show();
	} else {
		$("#pdfconfig").hide();
	}
}

var intId = "";
var BPMHostName = "";

// ajax调用类
function doExportAjax(params) {
	disableAll();
	params = params ? params : {};
	params['sid'] = sessionId;
	var p = {
		type: "POST",
		url: "./jd",
		data: params,
		dataType: "json",
		alert: false,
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
				BPMHostName = r.data.BPMHostName;
				params["cacheId"] = r.data.cacheId;
				params["BPMHostName"] = r.data.BPMHostName;
				params["cmd"] = "CLIENT_DW_DATA_EXPORT_CHECK";
				intId = self.setInterval(function () {
					doExportAjaxCheckShow(params, intId);
				}, 1000);
			} else if (r.result == "error") {
				$.simpleAlert(导出失败 + "：" + r.msg, r.result);
			} else {
			}
		},
		error: function (data, ioArgs) {
			$.simpleAlert(数据加载失败 + data, "error", 2000, {
				model: true
			});
		}
	}
	awsui.ajax.request(p);
}

// 导出检测(无界面)
function doExportAjaxCheck(params, intId) {
	params = params ? params : {};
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
				if (r.data.complete == true) {
					window.clearInterval(intId);
					var urljson = r.data.urljson;
					if (urljson.result == "error") {
						$.simpleAlert(导出失败 + "：" + urljson.msg, "error");
					} else {
						$("#DWdownFileFrame").attr("src", urljson.msg);
					}
				} else {
					// $.simpleAlert("当前数据：" + r.data.nownum, "info", 500);
				}
			}
		},
		error: function (data, ioArgs) {
			window.clearInterval(intId);
			$.simpleAlert(数据加载失败 + data, "error", 2000, {
				model: true
			});
		}
	}
	awsui.ajax.request(p);
}

// 导出检测(界面化)
function doExportAjaxCheckShow(params, intId) {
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
						tds.eq(3).html("<a title=\"" + 删除 + "\" onclick=\"removeExport('" + cacheId + "')\"><img src=\"../commons/img/instance/task/delete16.png\"/></a>");
					} else if (urljson.result == "warning") {
						$.simpleAlert(urljson.msg, "warning", 2000);
						tds.eq(2).html("<font color='red' style='cursor:help;' onclick='$.simpleAlert(\"" + urljson.msg + "\",\"error\")'>" + 导出失败 + "</font>");
						tds.eq(3).html("<a title=\"" + 删除 + "\" onclick=\"removeExport('" + cacheId + "')\"><img src=\"../commons/img/instance/task/delete16.png\"/></a>");
					} else {
						// tds.eq(0).html(r.data.fileName);
						tds.eq(2).html(完成);
						var buttons = "<a title=\"" + 下载 + "\" onclick=\"downLoadExport('" + cacheId + "','" + urljson.msg + "')\"><img src=\"../commons/js/jquery/themes/default/ui/images/download.png\"/></a>" + "&nbsp;&nbsp;<a title=\"" + 删除 + "\" onclick=\"removeExport('" + cacheId + "')\"><img src=\"../commons/img/instance/task/delete16.png\"/></a>"
						tds.eq(3).html(buttons);
					}
				} else {
					if (r.data.state == "loading") {
						tds.eq(2).html(正在准备数据);
						tds.eq(3).html("<a title=\"" + 删除任务 + "\" onclick=\"removeExport('" + cacheId + "')\"><img src='../commons/img/instance/process/terminate16.png'/></a>");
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
			$.simpleAlert(数据加载失败 + data, "error", 2000, {
				model: true
			});
		}
	}
	awsui.ajax.request(p);
}

function getProBarHtml(td, nownum, total) {
	var showValue = nownum != null ? parseInt(nownum, 10) : 0;
	var max = parseInt(total, 10);
	var per = parseFloat(showValue / max * 100, 2).toFixed(2);
	var borderRadius = per != 100 ? "3px 0px 0px 3px" : "3px;";
	// 如果存在进度条
	var divObj = td.find("div.iae-progressBar");
	if (divObj.length > 0) {
		var spanObj = divObj.eq(0).find("span");
		spanObj.title = per + "%";
		spanObj.text(nownum + "/" + total);
		var childrenDiv = divObj.eq(0).find("div");
		childrenDiv.animate({
			width: per + "%"
		}, 300);
		return;
	}
	var html = "<div class=\"iae-progressBar\" >";
	html += "<div style=\"width: " + per + "%;border-radius:" + borderRadius + "\">";
	html += "<span  title=\"" + per + "%\">" + nownum + "/" + total + "</span></div></div>";
	return html;
}

function showExportDataHistory() {
	var params = {
		cmd: "CLIENT_DW_DATA_EXPORT_HISTORY",
		appId: $("#appId").val(),
		dwViewId: dwViewId,
		processGroupId: processGroupId,
		BPMHostName: BPMHostName
	}
	doExportAjax(params);
}

// 下载导出任务
function downLoadExport(id, urljsonstr) {
	if (urljsonstr.indexOf("./df") == 0) {
		$("#DWdownFileFrame").attr("src", urljsonstr + "&isInline=false");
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

// 终止（删除）导出任务
function removeExport(id) {
	$.confirm({
		title: 提示,
		content: 确定要删除此下载记录吗,
		model: true,
		onConfirm: function () {
			window.clearInterval(intId);
			var params = {
				cmd: "CLIENT_DW_DATA_EXPORT_CHECK",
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
					$.simpleAlert(数据加载失败 + data, "error", 2000, {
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
}

// 左侧树
function getTreeValue(item) {
	var advanceCondition = {};
	var sqltype = item.sqltype;
	if (sqltype == 'scope') {// 范围值
		advanceCondition.qk = item.value;
	} else if (sqltype == "treesql") {// 树形sql
		var conditioncolumn = item.conditioncolumn;
		// 影响字段
		var datafiledata = item.value;
		var file = "";
		// 影响字段
		var filedata = "";
		var array = [];
		if (String(conditioncolumn).indexOf("|") > -1) {
			file = String(conditioncolumn).split("|");
			filedata = String(datafiledata).split("|");
			for (var i = 0; i < file.length; i++) {
				var f = file[i];
				var d = filedata[i];
				if (i == 0) {
					array.push({
						'Relationship': '',
						'Field': f,
						'Type': '文本',
						'Compare': '=',
						'ConditionValue': d,
						'orderIndex': i
					});
				} else {
					array.push({
						'Relationship': '',
						'Field': f,
						'Type': '文本',
						'Compare': '=',
						'ConditionValue': d,
						'orderIndex': i
					});
				}
			}
		} else {
			file = String(conditioncolumn);
			filedata = String(datafiledata);
			array.push({
				'Relationship': '',
				'Field': file,
				'Type': '文本',
				'Compare': '=',
				'ConditionValue': filedata,
				'orderIndex': 1
			});
		}
		advanceCondition.qk = array;
	} else {
		advanceCondition.qk = [{
			Relationship: "",
			Field: item.filename,
			Type: item.Type,
			Compare: item.Compare,
			ConditionValue: item.value
		}];
		if (item.value == "DW_TREE_NULLORNONE") {
			//如果为空，则查询 null or “”
			advanceCondition.qk[0].ConditionValue = "";
			advanceCondition.qk.push({
				Relationship: "OR",
				Field: item.filename,
				Type: item.Type,
				Compare: item.Compare
			});
		}
	}
	doSearch(advanceCondition, null, true);
}

// 固定值查询
function getFixedValue(id, isSBT) {
	sType = 1;
	doSearch(getFixedValAll(isSBT));
}

function getFixedValAll(isSBT) {
	// 是否显示过滤器按钮
	if (!isSBT) {
		isAbleRest();
	}
	var ja = [];
	$("select[name=qkcond]").each(function () {
		var jsa = getFixedVal($(this));
		if (jsa != null) {
			if (jsa.length == 1) {
				ja.push(jsa[0]);
			} else {
				ja.push({
					"scope": jsa
				});
			}
		}
	});
	return {
		qk: ja,
		xCond: $.trim($("input[name=xcond]").val())
	};
}

function isAbleRest() {
	var isFilter = false;
	$(".dwQseacherSel select").each(function (i) {
		if ($(this).val() != "0|0") {
			isFilter = true;
			return false;
		}
	});
	if ($("input[name=xcond]").length > 0) {
		if ($("input[name=xcond]").val() != "") {
			isFilter = true;
		}
	}
	if (isFilter) {
		$("#DW_srBtn").removeAttr("disabled");
		$("#DW_srBtn").removeClass("disable");
	} else {
		$("#DW_srBtn").attr("disabled", "true");
		$("#DW_srBtn").addClass("disable");
	}
}

function getFixedVal(dobj) {
	var val = dobj.val();
	var l = val.indexOf("|");
	if (l == -1 || val == "0|0") {
		return;
	}
	var s0 = val.substring(0, l);
	var s1 = unescape(val.substring(l + 1, val.length));
	var a = '';
	if (s0 == 'sql') {
		var jo = JSON.parse(dobj.find("option:selected").parent().children().eq(0).attr("info"));
		jo.ConditionValue = s1;
		return [jo];
	} else {
		a = s1;
	}
	return JSON.parse(a);
}

function formatColumnValue(rowData, dataIndxStr, value) {
	var returnVal = value == null ? "" : value;
	var val = getGridFieldValue(rowData, dataIndxStr.replace(/^_/, "") + "_SHOW_RULE_SUFFIX");
	returnVal = val == null ? returnVal : val;
	return returnVal;
}

function getDefaultRow(id) {
	for (var i = 0, size_i = gridobj.defaultData.length; i < size_i; i++) {
		var defaultDatum = gridobj.defaultData[i];
		if (getGridFieldValue(defaultDatum, identifier) == id) {
			return defaultDatum;
		}
	}
}

function updateRuleSave(inValue, fieldName, rowPageIndx, rowData) {
	if (identifier == null || identifier == "") {
		$.simpleAlert(数据缺少唯一标识字段请检查配置, "error", 2000, {
			model: true
		});
		return false;
	}
	var beforeUpdateDatas = [], updateDatas = [];
	var params = {
		isCount: false,
		countName: ""
	};
	// 数据
	var griddata = $grid.awsGrid("option").dataModel.data;
	var identifierValue = getGridFieldValue(rowData, identifier);
	var updateData = {}; //先组建初始数据
	updateData["IDName"] = identifier;
	updateData["IDValue"] = identifierValue;
	updateData["fieldName"] = fieldName;
	updateData["fieldValue"] = inValue + "";
	updateData["rowIndx"] = rowPageIndx;
	updateDatas[0] = updateData;
	beforeUpdateDatas[0] = getDefaultRow(identifierValue);
	var extendParam = {};
	// 修改规则事件
	var result = $grid.triggerHandler("DWEditRule", updateData);
	if (result == false) {
		return false;
	}
	var changeFd = {}; //把需要统计的字段加入计算容器中
	var editRowData = $.extend({}, griddata);//复制一份值方便提前的计算，并且不影响整体数据
	if (result != null) {
		//如果有格式化编辑事件就进行数据循环处理
		if (result.length != null && result.length > 0) {
			updateDatas = result;
		} else {
			updateDatas[0] = result;
		}
		// 获得修改前值
		for (var i = 0; i < updateDatas.length; i++) {
			var updateData = updateDatas[i];
			updateData["IDName"] = identifier;
			// 是否需要统计数据
			var fieldNames = updateData["fieldName"].split(",");
			var fieldValues = updateData["fieldValue"].split(",");
			extendParam['countName'] = "";
			for (var i in fieldNames) {
				if (typeof fieldNames[i] == "function") {
					continue;
				}
				var cellnumber = DWGrid.countColumn[fieldNames[i]];
				if (cellnumber != null && cellnumber != "") {
					extendParam['isCount'] = true;
					extendParam['countName'] += fieldNames[i] + ",";
					extendParam["condition"] = condition;
					changeFd[fieldNames[i]] = true;
					editRowData[updateData["rowIndx"]][fieldNames[i]] = fieldValues[i];
				}
			}
			beforeUpdateDatas[i] = getDefaultRow(updateData["IDValue"]);
		}
	} else if (DWGrid.countColumn[fieldName] != null) {
		// 需要统计数据
		extendParam['isCount'] = true;
		extendParam['countName'] = fieldName;
		extendParam["condition"] = condition;
		editRowData[updateData["rowIndx"]][fieldName] = inValue;
		changeFd[fieldName] = true;
	}
	extendParam['countName'] = extendParam['countName'] ? extendParam['countName'].replace(/,$/, "") : null;
	//计算sum传到后端进行格式化（货币）
	var isCount = extendParam['isCount'];
	var sums = {};
	for (var s in changeFd) {
		if (typeof changeFd[s] == "function") {
			continue;
		}
		var cellnumber = DWGrid.countColumn[s];
		if (cellnumber != null && cellnumber != "") {
			var sumadd = 0;
			for (var k in editRowData) {
				if (typeof editRowData[k] == "function") {
					continue;
				}
				sumadd += parseFloat(editRowData[k][s], 10);
			}
			sums[s] = sumadd;
			//sdatas[0][fieldName]  = sumadd;
		}
	}
	extendParam['sum'] = sums;
	extendParam['limit'] = gridobj.pageModel.rPP;
	extendParam['page'] = gridobj.dataModel.curPage;
	params.extendParam = JSON.stringify(extendParam);
	params['cmd'] = 'CLIENT_DW_DESIGN_DATAGRID_DATA_SAVE';
	params['dwViewId'] = dwViewId;
	params['appId'] = $("#appId").val();
	params['processGroupId'] = processGroupId;
	params['processGroupName'] = processGroupName;
	params['updateDatas'] = JSON.stringify(updateDatas);
	params['beforeUpdateDatas'] = JSON.stringify(beforeUpdateDatas);
	// 需要判断原来的是否等同于修改后的
	doEditDataAjax(params, function (r) {
		var rdata = r.data;
		var sdatas = DWGrid.summary.datas;
		var changeData = [];
		for (var i = 0; i < updateDatas.length; i++) {
			var updateData = updateDatas[i];
			var fieldNames = updateData["fieldName"].split(",");
			var fieldValues;
			if (fieldNames.length == 1) {
				fieldValues = [updateData["fieldValue"]];
			} else {
				fieldValues = updateData["fieldValue"].split(","); // A,B,C  ，fieldNames.length == 2 时 无法判断了
			}
			var rowIndx = updateData["rowPageIndx"] != null ? updateData["rowPageIndx"] : updateData["rowIndx"];
			var rowData = griddata[rowIndx];
			for (var j = 0; j < fieldNames.length; j++) {
				var fieldName = fieldNames[j];
				var fieldValue = fieldValues[j]
				var rdfs = rdata[fieldName + "showValue"];
				// 数据回显
				rowData[fieldName] = fieldValue;
				if (rowData[fieldName + "_SHOW_CONFIG"] != null) {
					if (typeof rdfs == "object") {
						rowData[fieldName + "_SHOW_CONFIG"] = rdfs;
					} else {
						rowData[fieldName + "_SHOW_CONFIG"].value = rdfs;
					}
				} else {
					if (typeof rdfs == "object") {
						if (rdfs.value != null) {
							var pre = rdfs.currencySymbol != null ? rdfs.currencySymbol : "";
							rowData[fieldName + "_SHOW_RULE_SUFFIX"] = pre + rdfs.value;
						}
					} else {
						rowData[fieldName + "_SHOW_RULE_SUFFIX"].value = rdfs;
					}
				}
				changeData.push(rowData);
				var defaultRowData = getDefaultRow(updateData.IDValue)
				if (defaultRowData) {
					defaultRowData[fieldName] = fieldValue;
				}
				// 如果此列有统计则刷新统计部分
				var cellnumber = DWGrid.countColumn[fieldName];
				if (cellnumber != null && cellnumber != "") {
					changeFd[fieldName] = true;
					sdatas[0][fieldName] = rdata.totalnum[fieldName]["sum"];
					sdatas[1][fieldName] = rdata.totalnum[fieldName]["total"];
				}
			}
			// 待原数据准备好
			for (var j = 0; j < fieldNames.length; j++) {
				var fieldName = fieldNames[j];
				// 显示规则事件
				$grid.trigger("editAfterShowRule", {
					dataIndx: fieldName,
					rowIndx: rowIndx
				});
			}
		}
		if (isCount) {
			DWGrid.summary.doSumShow();
		}
		//清除update
		$grid.awsGrid("commit", {type: 'update', rows: changeData});
	}, "text");
}

// 特殊字段修改
function updateRuleSpecialSave(inValue, beforeValue, fieldName, rowIndx, isShowOkMsg) {
	var rowData = $grid.awsGrid("getRowData", rowIndx);
	// 校验判断
	if (checkSpecialData(inValue, fieldName, rowData["COLUMNTYPE_" + fieldName] == "file")) {
		return false;
	}
	if (identifier == null || identifier == "") {
		$.simpleAlert(保存失败 + ":" + 缺少唯一标识字段, "error", 2000, {
			model: true
		});
		return false;
	}
	var griddata = $grid.awsGrid("option").dataModel.data;
	var updateDatas = [];
	var beforeUpdateDatas = [];
	var params = {
		isCount: false,
		countName: ""
	};
	// 数据
	var identifierValue = getGridFieldValue(rowData, identifier);
	var updateData = {};
	updateData["IDName"] = identifier;
	updateData["IDValue"] = identifierValue;
	updateData["fieldName"] = fieldName;
	updateData["fieldValue"] = inValue;
	updateData["rowIndx"] = rowIndx;
	updateDatas[0] = updateData;
	beforeUpdateDatas[0] = getDefaultRow(identifierValue);
	var params = {};
	params['cmd'] = 'CLIENT_DW_DESIGN_DATAGRID_DATA_SAVE';
	params['dwViewId'] = dwViewId;
	params['appId'] = $("#appId").val();
	params['processGroupId'] = processGroupId;
	params['processGroupName'] = processGroupName;
	params['updateDatas'] = JSON.stringify(updateDatas);
	params['beforeUpdateDatas'] = JSON.stringify(beforeUpdateDatas);
	params['isCount'] = false;
	doEditDataAjax(params, function (r) {
		var rdata = r.data;
		var changeData = [];
		for (var i = 0; i < updateDatas.length; i++) {
			var updateData = updateDatas[i];
			var fieldNames = updateData["fieldName"].split(",");
			var fieldValues = updateData["fieldValue"].split(",");
			var rowIndx = updateData["rowIndx"];
			var rowData = griddata[rowIndx];
			for (var j = 0; j < fieldNames.length; j++) {
				var fieldName = fieldNames[j];
				var fieldValue = fieldValues[j]
				// 数据回显
				var rdfs = rdata[fieldName + "showValue"];
				if (rdfs != null) {
					if (typeof rdfs != "object") {
						if (rdfs.length > 200) {
							rdfs = rdfs.substring(0, 200) + "...";
						}
						rowData[fieldName] = rdfs;
					} else {
						rowData[fieldName] = rdfs;
					}
				} else {
					if (fieldValue.length > 200) {
						fieldValue = fieldValue.substring(0, 200) + "...";
					}
					rowData[fieldName] = fieldValue;
				}
				var defaultRowData = getDefaultRow(updateData.IDValue)
				if (defaultRowData) {
					defaultRowData[fieldName] = fieldValue;
				}
				changeData.push(rowData);
				// 显示规则事件
				$grid.trigger("editAfterShowRule", {
					dataIndx: fieldName,
					rowIndx: rowIndx
				});
				if (isShowOkMsg && r.result == "ok") {
					$.simpleAlert(保存成功, "ok", 2000);
					FrmDialog.close();
				}
				$grid.awsGrid('refreshCell', {rowIndxPage: rowIndx, dataIndx: fieldName});
			}
		}
		//清除update
		$grid.awsGrid("commit", {type: 'update', rows: changeData});
	}, "text");
}

// ajax调用类
function doEditDataAjax(params, callback) {
	params = params ? params : {};
	params['sid'] = sessionId;
	var p = {
		type: "POST",
		url: "./jd",
		data: params,
		async: false,
		alert: false,
		dataType: "JSON",
		success: function (r) {
			if (r.result == "ok") {
				callback(r);
			} else if (r.result == "warning") {
				$.simpleAlert(r.msg, "info", 2000, {
					model: true
				});
			} else {
				var msg = r.msg;
				if (r.data && r.data.desc) {
					msg += "\n" + r.data.desc;
				}
				$.simpleAlert(msg, "error", 2000);
			}
		},
		error: function (data, ioArgs) {
			$.simpleAlert(数据加载失败, "error", 2000, {
				model: true
			});
		}
	}
	awsui.ajax.request(p);
}

function onStyleRow(inRow) {
	hj(inRow);
}

// 初始化select
function initSelect(ui, arrValue, arrText, fieldname, req, length, dataType) {
	var $cell = ui.$cell, dataCell = ui.cellData != null ? ui.cellData : "", rowIndxPage = ui.rowIndxPage, dataIndx = ui.dataIndx;
	var str = "";
	for (var i = 0; i < arrValue.length; i++) {
		if (dataCell == arrValue[i])
			str += "<option selected value='" + arrValue[i] + "'>" + arrText[i] + "</option>";
		else
			str += "<option value='" + arrValue[i] + "'>" + arrText[i] + "</option>";
	}
	var $sel = $("<select   class='pq-editor-focus' style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px'>" + str + "</select>").appendTo($cell);
}

// 初始化文本
function initText(ui, fieldname, req, length, dataType, fmtnum, ty) {
	var $cell = ui.$cell, dataCell = ui.cellData != null ? ui.cellData : "", rowIndxPage = ui.rowIndxPage, dataIndx = ui.dataIndx;
	if (typeof dataCell == "object") {
		dataCell = dataCell.value.replace(/,/g, "");
	}
	$cell.append("<input type='text' class='pq-editor-focus' value='" + dataCell + "' style='border:0;width: 96%;height: " + $cell.parent().outerHeight() + "px;padding: 0px 3px 0px 3px;outline:none;'/>");
	//$td.tooltip("close");
}

// 初始化Date
var initDateEditor = function (ui, formatP, fieldname, req, length, dataType) {
	if (null == formatP || "" == formatP) {
		formatP = 'yyyy-MM-dd';
	}
	var $cell = ui.$cell, dataCell = ui.cellData != null ? ui.cellData : "", rowIndxPage = ui.rowIndxPage, dataIndx = ui.dataIndx;
	$cell.css('padding', '0');
	var $inp = $("<input type='text' class='pq-editor-focus' needsave = 'true'   style='width:100%;padding:2px;border:0;height: " + $cell.parent().outerHeight() + "px;padding: 0px 3px 0px 3px;outline:none;'/>").appendTo($cell);
	$inp.val(dataCell).datepicker({
		changeMonth: true,
		changeYear: true,
		dateFmt: formatP,
		onClose: function () {
			$inp.focus();
		}
	});
}

// 初始化文本域
function initTextarea(ui, fieldname, req, length, dataType) {
	var $cell = ui.$cell, dataCell = ui.cellData != null ? ui.cellData : "", rowIndxPage = ui.rowIndxPage, dataIndx = ui.dataIndx;
	$cell.append("<textarea  class='pq-editor-focus'    style='width:100%;margin-top:-1px;margin-left:-1px;outline:none;height:50px;border:1px solid #63abf7;'>" + dataCell + "</textarea>");
}

var checkSpecialData = function (val, fieldname, isFile) {
	if (isFile) {
		return;
	}
	var req, length, dataType, fmtnum, ty, showname, cols = $grid.awsGrid("option").colModel;
	for (var i in cols) {
		if (typeof cols[i] == "function") {
			continue;
		}
		var col = cols[i];
		if (col.dataIndx == fieldname) {
			if (col.checkData) {
				req = col.checkData.required;
				length = col.checkData.length;
				dataType = col.dataType;
				showname = col.title;
				fmtnum = col.checkData.fmtnum;
			} else {
				return true;
			}
		}
	}
	var error = false;
	var title = "[" + showname + "]";
	if (!req && val == "") {
		var title = title + " " + 不允许为空;
		error = true;
	}
	if (length != "0" && length != "" && !error) {
		if (val != null && val.length > parseInt(length, 10)) {
			var title = title + " " + 长度不能大于 + " " + length + " " + 个字符;
			error = true;
		}
	}
	if ((ty == "num" || dataType == "NUMBER") && !error) {
		if (val == "") {
			var title = title + " " + 为数值类型不允许为空;
			error = true;
		} else if (val != null && isNaN(val)) {
			var title = title + " " + 必须为数字;
			error = true;
		} else {
			if (null != fmtnum) {
				var temp = val.split(".");
				if (temp[1] == null || temp[1].length != parseInt(fmtnum, 10)) {
					var title = title + 必须保留 + " " + fmtnum + " " + 位小数;
					error = true;
				}
			}
		}
	}
	if (error) {
		$.simpleAlert(title, "info", 2000);
		return true;
	} else {
		return false;
	}
}

// 初始化Checkbox todo
function initCheck(ui) {
	var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
	var dataCell = $.trim(data[rowIndx][colIndx]);
	var html = $("<div style='padding:0px 5px;'>" + "<input style='vertical-align:middle;' type='checkbox' " + " id='ck_true_" + ui.colIndx + "' value='true'/> <label for='ck_true_" + ui.colIndx + "' style='vertical-align:middle;margin-right:8px;margin-left:3px;'>true</label>" + "<input style='vertical-align:middle;' id='ck_false_" + ui.colIndx + "' type='checkbox' value='false'  />" + "<label for='ck_false_" + ui.colIndx + "' style='margin-left:3px;vertical-align:middle;'>false</label>" + "</div>");
	$cell.append(html);
	var values = [dataCell];
	if (dataCell.indexOf(',') >= 0) {
		values = dataCell.split(",");
	}
	$.each(values, function (i, v) {
		console.log(v);
		html.find("input[type=checkbox][value=" + v + "]").prop("checked", "checked");
	});
}

// 初始化自定义弹出窗体 todo
function initPopMenu(ui) {
	var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
	var dataCell = $.trim(data[rowIndx][colIndx]);
	$cell.append("<input style='width:85%;height:20px;border:0px;outline:none;' type='text' id='grid-tags'>");
	$("#grid-tags").val(dataCell);
	$("#grid-tags").combobox({
		width: 320,
		select: function () {
			$("#grid-tags").focus();
		}
	});
}

// 保存自定义窗体中的内容
var saveMenuCell = function (ui) {
	var $cell = ui.$cell;
	return $cell.children().find("input[type=text]").val();
}
// 保存
var saveCell = function (ui) {
	var $cell = ui.$cell;
	if ($cell == null)
		return "";
	return $cell.children().val();
}
// 保存数值，支持货币
var saveCellNum = function (ui) {
	var $cell = ui.$cell;
	if ($cell == null)
		return "";
	return $cell.children().val().replace(/,/g, "");
};
// 保存checkbox
var saveCheckCell = function (ui) {
	var $cell = ui.$cell;
	var children = $cell.children();
	children = children.find("input[type=checkbox]:checked");
	var val = "";
	children.each(function () {
		if (val != "") {
			val += ", "
		}
		val += $(this).val();
	})
	return val;
}

// 取值并转换为数字（统计）
function getSumVal(row, fieldname) {
	var num = getGridFieldValue(row, fieldname);
	if (typeof num == "string") {
		var valstr = num.replace(/,/g, "");
		if (valstr != "" && valstr != null && /^[0-9]*\.{0,1}[0-9]*$/.test(valstr)) {
			return parseFloat(valstr);
		} else {
			return "no";
		}
	} else if (typeof num == "number") {
		return num;
	} else {
		return "no";
	}
}

// 返回当前页的数据索引
function getThisPageIndex(ui) {
	var rpp = ui.dataModel.rPP;
	var rowIndx = ui.rowIndx;
	return rowIndx % rpp;
}

function doIsShowButton(isUnSelect) {
	if (window.DWdataList) {
	}
}

function mergeSeparator(divt) {
	var dfs = divt.find(".separator");
	
	function findPreVisible(obj) {
		var op = obj.prev(":visible");
		if (op.length > 0) {
			return op;
		} else {
			return findPreVisible(obj.prev());
		}
	}
	
	if (dfs.length > 1) {
		dfs.each(function (i) {
			if (findPreVisible($(this)).is(".separator") && !$(this).prev().is(".separator")) {
				$(this).hide();
			} else {
				$(this).show();
			}
		});
	}
}

//TODO 寻找新方案
function selectBackgroudAll() {
	var selects = $grid.awsGrid("getSelectRowIndx");
	for (var i = 0; i < selects.length; i++) {
		var selectindex = selects[i];
		var $tr = $grid.awsGrid("getRow", {
			rowIndxPage: selectindex
		});
		selectBackgroud(false, $tr);
	}
}

function selectBackgroud(isRemove, $tr) {
	$tr = $($tr);
	if (isRemove) {
		var classname = $tr.attr("class");
		if (classname == null)
			return;
		if (classname.indexOf("ui-state-highlight") == -1 && classname.indexOf("ui-state-hover") == -1) {
			$tr.find("td").each(function () {
				var styleh = $(this).attr("style");
				if (styleh != null && $(this).attr("tempcolor") != null) {
					var bcolor = $(this).attr("tempcolor");
					this.style.backgroundColor = bcolor;
					$(this).removeAttr("tempcolor")
				}
			});
		}
	} else {
		$tr.find("td").each(function () {
			var styleh = $(this).attr("style");
			if (styleh != null && (styleh.indexOf("background-color") > -1 || styleh.indexOf("BACKGROUND-COLOR") > -1)) {
				var bcolor = $(this).css("background-color");
				$(this).attr("tempcolor", bcolor);
				this.style.backgroundColor = ""
			}
		});
	}
}

function changeColor(obj, isback) {
	if (isback) {
		$(obj).stop(true, false).animate({
			backgroundColor: "#fff"
		}, 300);
	} else {
		$(obj).stop(true, false).animate({
			backgroundColor: "rgba(149, 237, 149, 0.87)"
		}, 300);
	}
}

var viewMenuHeight;

function initSelectView() {
	var viewMenuDivObj = $("#viewMenuDiv");
	var isXpages = $("#simple-head").hasClass("xpages");
	try {
		if (viewMenuDivObj.length < 1 || (parent != this && parent.viewType && parent.dwViewId && parent.viewType.indexOf("LayoutE") > -1)) {
			return;
		}
	} catch (e) {
	}
	//报表手机端临时支持
	if ($(window).width() < 500) {
		$("#DWTitleIcon").parent().width(170);
	}
	// 细节修复
	viewMenuDivObj.css({
		"max-width": $("#simple-head").width() - $("#DWTitleIcon").parent().width() - 8,
		height: 39 + ($.browser.isChrome ? 8 : 17)
	});
	var viewmenuObj = $("#viewmenu");
	var viewMenuDivWidth = viewMenuDivObj.width();
	var clientWidth = document.documentElement.clientWidth;
	if (viewmenuObj.length < 1) {
		viewMenuDivObj.css({
			"height": isXpages ? "35px" : "39px",
			"background-color": "#fff",
			display: ""
		});
		if ($("#showHighSecurityDiv").length == 0 || !$("#showHighSecurityDiv").is(":visible")) {
			viewMenuDivObj.css("right", "5px");
		}
		return;
	} else {
		viewMenuDivObj.css({
			left: clientWidth - viewMenuDivWidth - 2 - (viewmenuObj.length < 1 ? 0 : 3),
			height: 36,
			display: ""
		});
	}
	var viewMenuDivHeight = viewMenuDivObj.height();
	var offsettl = viewMenuDivObj.offset();
	var top = offsettl.top;
	var left = offsettl.left;
	var viewMenuWidth = viewmenuObj.width();
	viewMenuHeight = viewMenuHeight == null ? viewmenuObj.height() : viewMenuHeight;
	var maxHeight = $(window).height() - 40;
	viewmenuObj.css({
		top: top + viewMenuDivHeight - 1,
		left: left,
		height: 0,
		overflow: "hidden",
		width: viewMenuDivWidth - 2
	});
	if (viewMenuHeight > maxHeight) {
		viewmenuObj.css("overflow", "auto");
	}
	$("#viewMenuDiv,#viewmenu").off("mouseover").mouseover(function () {
		viewmenuObj.show();
		viewmenuObj.stop(true, false).animate({
			height: viewMenuHeight > maxHeight ? maxHeight : viewMenuHeight
		}, 100);
	});
	$("#viewMenuDiv,#viewmenu").off("mouseout").mouseout(function () {
		viewmenuObj.stop(true, false).animate({
			height: 0
		}, 100, function () {
			viewmenuObj.hide();
		});
	});
}

function getAllcolumnModel() {
	if (window.gridobj == null || window.gridobj.colModel == null) {
		return;
	}
	
	function findColumn(column) {
		for (var i = 0, size = column.length; i < size; i++) {
			var c = column[i];
			if (c.colModel) {
				findColumn(c.colModel)
			} else {
				gridobj.columnModel.push(c);
			}
		}
	}
	
	findColumn(gridobj.colModel);
}

//处理非grid模式
var DWPC = {
	init: function () {
		this.dataModel = $.extend(true, DWdataList.dataModel, this.dataModel);
		this.dataModel.parentObj = this;
		$("#dw_centerGrid").css({
			"overflow-x": "hidden",
			"overflow-y": "auto",
			"margin-top": 9
		});
		if (this.dataModel.type == "card") {
			$("#searchertoolbar").css({
				"border": "1px solid white",
				"border-bottom": "1px solid #e6e6e6",
				"background-color": "#fff",
				"border-radius": 0
			});
		}
		if ($(".dwcalendar").length > 0) {
			//日历模式 表格优化
			$("#independent_toolbar .ui-grid-toolbar").css({
				"box-shadow": "0px 0px 0px #DDD",
				"border-color": "#ececec",
				"padding-right": 0,
				"border-top": 0,
				"border-left": 0,
				"border-right": 0
			})
			$("#independent_toolbar").css({
				"padding-right": 12,
				"padding-left": 12
			})
			$("#DW_Mode_Data_Div").css({
				display: "inline-block"
			});
			if (this.dataModel.type == "card") {
				$("#independent_toolbar").css({
					"padding-right": 0,
					"margin-top": 0
				});
				//	$(".ui-grid-toolbar").css({
				//"padding": "11px 8px 0px !important"
				//	})
				// $("#DW_Mode_Data_Div").css({
				// 	"background-color": "#f9faf9"
				// })
				// $("#dw_centerGrid").css({
				// 	"background-color": "#fff"
				// });
				//$("#firstmainid").css("background-color", "rgb(249, 250, 249)");
			}
		}
		this.initToolbar();
		this.dataModel.init({that: this});
		if (dsearch == 0) {//无默认条件
			doSearch();
		}
	},
	resize: function (option) {
		if (option == null) {
			resizeDwGrid();
			return;
		}
		var centerGrid = $("#dw_centerGrid");
		centerGrid.height(option.height - 9); //9是margintop
		if (this.type == "card") {
			centerGrid.find(".dataDiv").css({
				width: centerGrid.width() - 12
			});
		}
		//$("#dw_centerGrid .awsui-grid-list").css("min-height", option.height + "px");
		$("#refershDiv").css({
			top: centerGrid.offset().top + option.height / 2 - 60,
			left: centerGrid.width() / 2 - 40
		});
		this.dataModel.superResize(); //调用DataList的resize
		$(".noRowShow").css({
			"margin-top": centerGrid.height() / 4 - 40
		});
	},
	isShowSelectButton: function () {
		var gridObj = $("#independent_toolbar"), rows = this.dataModel.selects;
		(window.isShowButtonBySelectedCustom ? isShowButtonBySelectedCustom("", gridObj, "", {rows: rows}) : rows.length > 0) ? gridObj.find("button[selectShow = 'true']").attr("style", "display:inline-block !important") : gridObj.find("button[selectShow = 'true']").hide();
	},
	initToolbar: function () {
		var element = $("#independent_toolbar .t_content");
		var options = this.toolbars;
		if (this.toolbars != null && this.toolbars.items.length > 0) {
			var items = options.items;
			for (var i = 0, len = items.length; i < len; i++) {
				var item = items[i];
				if (item == null) continue;
				var type = item.type,
					icon = item.icon,
					options = item.options,
					text = item.label,
					listener = item.listener,
					listeners = listener ? [listener] : (item.listeners ? item.listeners : [{click: item.render}]),
					itemcls = item.cls,
					cls = (type == "button" ? "button " : "") + (itemcls ? itemcls : ""),
					itemstyle = item.style,
					style = itemstyle ? 'style="' + itemstyle + '"' : "",
					itemattr = item.attr,
					attr = itemattr ? itemattr : "",
					$ctrl;
				if (typeof attr == "object") {
					var attrstr = "";
					for (var s in attr) {
						if (typeof attr[s] == "function") {
							continue;
						}
						attrstr += " " + s + "=\"" + attr[s] + "\"";
					}
					attr = attrstr;
				}
				if (type == "textbox") {
					$ctrl = $("<input type='text' class='" + cls + "' " + attr + " " + style + ">").appendTo(element)
				} else {
					if (type == "checkbox") {
						$ctrl = $("<input type='checkbox' class='" + cls + "' " + attr + " " + style + ">").appendTo(element)
					} else {
						if (type == "separator") {
							$("<span class='pq-separator " + cls + "' " + attr + " " + style + "></span>").appendTo(element)
						} else {
							if (type == "button") {
								var options = item.options ? item.options : {};
								$.extend(options, {
									text: text ? true : false,
									icons: {
										primary: icon
									}
								});
								var eleObj = element;
								if (item.group != null) {
									eleObj = element.find("span[group=" + item.group + "]");
									if (eleObj.length == 0) {
										eleObj = $("<span group='" + item.group + "' class='button-group'></span>").appendTo(element);
									}
								}
								$ctrl = $("<button type='button' class='" + cls + "' " + attr + " " + style + ">" + text + "</button>").appendTo(eleObj);
							} else {
								if (type == "select") {
									var options = item.options ? item.options : [];
									if (typeof options === "function") {
										options = options.call(that.element[0], {
											colModel: CM
										})
									}
									inp = $.paramquery.select({
										options: options,
										attr: " class='" + cls + "' " + attr + " " + style,
										prepend: item.prepend,
										groupIndx: item.groupIndx,
										valueIndx: item.valueIndx,
										labelIndx: item.labelIndx
									});
									$ctrl = $(inp).appendTo(element)
								} else {
									if (typeof type == "string") {
										$ctrl = $(type).appendTo(element)
									} else {
										if (typeof type == "function") {
											var inp = type.call(that.element[0], {
												colModel: CM,
												cls: cls
											});
											$ctrl = $(inp).appendTo(element)
										}
									}
								}
							}
						}
					}
				}
				if (listeners) {
					for (var j = 0; j < listeners.length; j++) {
						var listener = listeners[j];
						for (var event in listener) {
							$ctrl.bind(event, listener[event])
						}
					}
				}
			}
		} else {
			element.hide();
		}
	},
	dataModel: {
		showLoading: function () {
			// this.delayLoad = setTimeout(function(){
			// 	$(".awsui-grid-list").html("");
			// 	$("#refershDiv").css("z-index",3);
			// },200);//200ms内的加载不显示loading
			// $("#refershDiv").show();
			this.loadingcount++;
		},
		hideLoading: function () {
			// clearTimeout(this.delayLoad);
			// $("#refershDiv").hide();
			// $("#refershDiv").css("z-index",-1);
			this.loadingcount--;
		},
		initList: function (that) {
			//初始化容器
			$("#dw_centerGrid").html("<div class='dataDiv " + (that.dataModel.type == "timer" ? "timerDiv" : "") + "'><div class=\"awsui-grid-list " + (that.dataModel.type == "timer" ? "timer" : "list") + "\"></div></div></div>");
			DWdataList.tool.scrollPlug.init(that);
		},
		findRowDataInfo: function (obj) {
			var rowIndx = -1;
			try {
				rowIndx = parseInt(obj.find("[rowindx]").attr("rowindx"), 10);
			} catch (e) {
				try {
					console.log("不能找到rowIndx，请联系管理员检查模板信息");
				} catch (e) {
					$.simpleAlert(不能找到rowIndx请联系管理员检查模板信息, "info", 2000)
				}
			}
			return {rowIndx: rowIndx, rowData: this.datas[rowIndx]};
		},
		setSubHtml: function () {
			this.resetTimer();
		},
		resetTimer: function () {
			if (this.type == "timer") {
				var timeIndx = this.timeIndx, datas = this.datas, timeSelects = [], scache;
				for (var i = 0, size_i = datas.length; i < size_i; i++) {
					var datum = datas[i];
					var val = formatColumnValue(datum, timeIndx, getGridFieldValue(datum, timeIndx));
					if (val != scache) {
						scache = val;
						timeSelects.push(i);
					}
				}
				$(".awsui-grid-data[rowindx]").removeClass("select");
				for (var i = 0, size_i = timeSelects.length; i < size_i; i++) {
					$(".awsui-grid-data[rowindx=" + timeSelects[i] + "] .awsui-grid-timeNode").addClass("select");
				}
			}
		},
		clearSelects: function () {
			this.selects = [];
			DWPC.isShowSelectButton();
		},
		bindRowEvent: function () {
			var that = this;
			var columns = that.columns;
			for (var dataIndx in columns) {
				if (typeof columns[dataIndx] == "function") {
					continue;
				}
				var nodecs;
				if (this.columnEvent[dataIndx + "ScriptFunction"]) {
					var nodecs = $("[dataindx=" + $.escapeSelector(dataIndx) + "]");
					nodecs.off("click.dwevent").on("click.dwevent", function (e) {
						var d = $(this).attr("dataindx");
						that.columnEvent[d + "ScriptFunction"](DWdataList.tool.findRowContent($(this)).attr("rowIndx"), d, -1, e);
					});
				} else if (that.rowEvent) {
					var nodecs = $("[dataindx=" + $.escapeSelector(dataIndx) + "]");
					var fn = function (rowIndx, rowData, e) {
						eval(that.rowEvent);
					}
					nodecs.off("click.dwevent").on("click.dwevent", function (e) {
						var rowIndx = DWdataList.tool.findRowContent($(this)).attr("rowIndx");
						var rowData = that.datas[rowIndx];
						fn(rowIndx, rowData, e);
					});
				}
				if (nodecs) {
					nodecs.addClass("efocus");
				}
			}
			if (typeof DWDesigner == "undefined") {
				$(".awsui-grid-list.cards .card").off("click.select").on("click.select", function () {
					var obj = that.findRowDataInfo($(this));
					var styleInfo = getGridFieldValue(obj.rowData, 'AWS_DW_FIXED_COLUMN_STYLE');
					if (styleInfo != null && styleInfo.noCheck) {
						return;
					}
					if (that.hideCheck) {
						if (styleInfo != null && styleInfo.isCanDelete == 0) {
							return;
						}
					}
					if ($(this).hasClass("select")) {
						for (var i = 0, size_i = that.selects.length; i < size_i; i++) {
							var select = that.selects[i];
							if (select.rowIndx == obj.rowIndx) {
								that.selects.splice(i, 1);
								break;
							}
						}
						$(this).removeClass("select");
					} else {
						if (!that.multiple) {
							$(".awsui-grid-list.cards .card").removeClass("select");
						}
						$(this).addClass("select");
						that.selects.push(obj);
					}
					DWPC.isShowSelectButton();
				});
			}
		}
	}
}
