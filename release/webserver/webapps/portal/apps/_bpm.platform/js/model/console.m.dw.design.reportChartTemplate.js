$.extend(true, dataManager, {
	buildTemplate: function (type, data) {
		var syObj = eval("this." + type);
		var tempObj = syObj.init();
		syObj = tempObj ? tempObj : syObj;
		if (syObj.defaultTool == null) {
			syObj.defaultTool = new dataManager.getDefaultParams(syObj.defaultVal);
		} else {
			syObj.defaultTool.params = syObj.defaultVal;
		}
		var node = $(syObj.template(data));
		$("#dataArea").append(node);
		syObj.refresh();
		syObj.bindEvent(data);
		return node;
	},
	getIconButton: function (type) {
		var html = "";
		var params = type.menu;
		if (type.menu) {
			html += "<svg class=\"icon\" style=\"" + params.style + "\"  for=\"" + params.fo + "\" title=\"显示规则\"  onclick=\"dataManager.pie.otherSetting(this)\"><use xlink:href=\"#icon-menu\"/></svg>";
		}
		params = type.math;
		if (type.menu) {
			html += "<svg class=\"icon\" style=\"" + params.style + "\"  for=\"" + params.fo + "\"  title=\"SQL表达式\"  onclick=\"dataManager.pie.expressionSetting(this)\"><use xlink:href=\"#icon-math\"/></svg>";
		}
		return html;
	},
	getJsonByNode: function (node) {
		return this[node.attr("type")].getJson(node);
	},
	// -------饼图开始--------
	pie: {
		type: "pie",
		nodeParam: "pieParam",
		removeBtn: "		<svg  name=\"removeNode\" style=\"cursor:pointer;float:right;margin-right:4px;margin-top: 1px;\"  class=\"icon icon-detele\"  onclick=\"dataManager.pie.removeNode(this)\" ><use xlink:href=\"#icon-bin\"/></svg>",
		init: function () {
			return this;
		},
		buildButton: function (index) {
			var html = "		<svg class=\"icon icon-cog\"   onclick=\"dataManager." + this.type + ".openNodeSetting(this)\"><use xlink:href=\"#icon-cog\"/></svg>";
			if (this.type != "funnel" && this.type != "gauge" && this.type != "map" && this.type != "scatter") { // 漏斗图和仪表盘和散点图和地图暂时不加排序
				html += "		<svg class=\"icon icon-sortv\"title=\"排序设置\" style=\"margin-right:6px;\"  onclick=\"orderRule.openRule(this);\"><use xlink:href=\"#icon-sortv\"/></svg>";
			}
			// 过滤选项
			// html += " <svg class=\"icon icon-funnel\" style=\"margin-right:3px;\" onclick=\"dataManager." + this.type
			// + ".openNodeSetting(this)\"><use xlink:href=\"#icon-funnel\"/></svg>";
			if (index == 1) {
				html += this.removeBtn;
			}
			return html;
		},
		template: function (data) {
			var seriesName, showColumn, valueColumn;
			if (data != null) {
				seriesName = data.seriesName, showColumn = data.showColumn, valueColumn = data.valueColumn;
			}
			var index = $("div[name=nodes]").length + 1;
			var first = "";
			if (index == 1) {
				first = "first";
			}
			if (seriesName == "" || seriesName == null) {
				seriesName = "数据" + index;
			}
			var html = "<div name = \"nodes\" class=\"series " + first + "\" type=\"" + this.type + "\" index=\"" + index + "\">";
			html += "	<div class=\"stitle\">";
			html += "		<div class='titleText' onclick=\"dataManager.pie.clickName(this)\" >" + seriesName + "</div>";
			html += "		<input   class=\"awsui-input\" maxlength=\"10\" onblur=\"dataManager.pie.blurName(this)\"  type=\"text\" style=\"\"  name=\"seriesName\"  value=\"" + seriesName + "\" />";
			html += this.buildButton(index);
			html += "	</div>";
			html += "	<div class=\"node\">";
			html += "		<table  width=\"100%\" cellspacing=0 cellpadding=0>";
			html += "			<tr>";
			html += "				<td>";
			html += "					<div class=\"param first\">";
			html += "						<div class=\"pLable\">值</div>";
			html += "						<div class=\"pValue\">";
			html += "							 <select   class=\"awsui-select\" awsui-select-nofit  style=\"width:180px;\"  name=\"value\">";
			html += dataManager.buildOptionHtml(getValues, 2, valueColumn);
			html += "							 </select> ";
			// if( this.type == "gauge"){
			// html += " <img style=\"cursor:pointer;float:right;margin-top: 5px;\" for=\"valueColumn\"
			// dataType=\"value\"
			// onclick=\"dataManager.pie.otherSetting(this)\"
			// src=\"../commons/js/jquery/themes/default/ui/images/menu_report.png\">";
			// }
			html += "						</div>";
			html += "					</div>";
			html += "				</td>";
			html += "			</tr>";
			html += "			<tr>";
			html += "				<td>";
			html += "					<div class=\"param\">";
			html += "						<div class=\"pLable\">系列</div>";
			html += "						<div class=\"pValue\">";
			html += "						     <select   class=\"awsui-select awsui-select-nofit\"  style=\"width:180px;\"  name=\"name\">";
			if (this.type == "gauge") {
				html += "						<option value=\"\">不分类</option>";
			}
			html += dataManager.buildOptionHtml(showValues, 1, showColumn);
			html += "							</select>";
			html += dataManager.getIconButton({
				menu: {
					fo: "showColumn",
					style: 'margin-top: 5px;'
				},
				math: {
					fo: "showColumn",
					style: 'margin-top: 5px;margin-right:4px;'
				}
			});
			html += "						</div>";
			html += "					</div>";
			html += "				</td>";
			html += "			</tr>";
			html += "		</table>";
			html += "	</div>";
			html += "</div>";
			return html;
		},
		refresh: function () {
			var nodes = $("div[name=nodes]");
			var that = this;
			nodes.each(function (k) {
				$(this).attr("index", k + 1);
				if (k == 0) {
					$(this).addClass("first");
				}
				var removeBtn = $(this).find("svg[name=removeNode]");
				if (nodes.length == 1) {
					removeBtn.remove();
				}
				if (nodes.length > 1 && removeBtn.length == 0) {
					$(this).find(".stitle").append(that.removeBtn);
				}
			});
		},
		defaultVal: {
			radius: "55%",
			center: ["50%", "50%"],
			roseType: "radius"
		},
		bindEvent: function (data) {
			var node = $("div[name=nodes]:last");
			node.find(".awsui-select").customSelect();
		},
		otherSetting: function (obj) {
			// 显示规则
			var fo = $(obj).attr("for");
			var column = dataManager.findColumnByBtn($(obj)); // 找到column用来记长度及类型
			var length, dataType, valueType = $(obj).attr("dataType");
			if (column != null) {
				dataType = column["COLUMN_DATATYPE"];
				length = column["COLUMN_LENGTH"];
			}
			var node = dataManager.findParentObj(obj);
			var showRule = node.data("showRule");
			showRulePlug.openSet({
				showRule: showRule ? showRule[fo] : showRule,
				dataType: dataType,
				length: length,
				valueType: valueType,
				getValue: function (val) {
					if (showRule == null) {
						showRule = {};
					}
					if (val == null) {
						delete showRule[fo];
					} else {
						showRule[fo] = val;
					}
					node.data("showRule", showRule);
				}
			});
		},
		expressionSetting: function (obj) {
			// 表达式
			var fo = $(obj).attr("for");
			var column = dataManager.findColumnByBtn($(obj)); // 找到column用来记长度及类型
			var length, dataType, valueType = $(obj).attr("dataType");
			if (column != null) {
				dataType = column["COLUMN_DATATYPE"];
				length = column["COLUMN_LENGTH"];
			}
			var node = dataManager.findParentObj(obj);
			var expRule = node.data("expRule");
			expressionPlug.openSet({
				expRule: expRule ? expRule[fo] : expRule,
				dataType: dataType,
				length: length,
				valueType: valueType,
				getValue: function (val) {
					if (expRule == null) {
						expRule = {};
					}
					if (val == null) {
						delete expRule[fo];
					} else {
						expRule[fo] = val;
					}
					node.data("expRule", expRule);
				}
			});
		},
		openNodeSetting: function (obj) {
			var node = dataManager.findParentObj(obj);
			var title = node.find(".stitle .titleText").text();
			var nodeSetting = node.data("nodeSetting");
			if (nodeSetting == null) {
				nodeSetting = {};
			}
			// 暂时图形只支持pie 和 funnel
			if (this.type == "pie" || this.type == "funnel") {
				$("#paramsDialog div[index=item]").show();
			} else {
				$("#paramsDialog div[index=item]").hide();
			}
			$("#paramsDialog div[id$=Param]").hide();
			var nodeParam = $("#" + this.nodeParam).show();
			columnDrill.chartReport.init(getVarByPath(nodeSetting, "seriesEvents,drill"), $("#actionDialog"));
			var eventValue = getVarByPath(nodeSetting, "seriesEvents,click");
			eventValue = eventValue == "" ? eventValue : eventValue.val;
			if (dataManager.javascriptEditor == null) {
				$("#publicEvent").val(eventValue);
			} else {
				dataManager.javascriptEditor.setValue(eventValue);
			}
			var that = this;
			var buttons = [];
			if (!(typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth)) {
				buttons.push({
					text: '确定',
					cls: "blue",
					handler: function () {
						var values = buttons[0].getValue(nodeParam, that);
						// 事件开始
						var eventVal = null;
						if (dataManager.javascriptEditor == null) {
							eventVal = $.trim($("#publicEvent").val());
						} else {
							eventVal = $.trim(dataManager.javascriptEditor.getValue());
						}
						if (eventVal != null && eventVal != "") {
							values.seriesEvents = {
								click: {
									isFunc: true,
									val: eventVal
								}
							}
						}
						// 事件结束
						// 钻取开始
						if (values.seriesEvents) {
							values.seriesEvents.drill = columnDrill.getActionValue();
						} else {
							values.seriesEvents = {
								drill: columnDrill.getActionValue()
							}
						}
						// 钻取结束
						// 保留其他属性
						if (node.data("nodeSetting") && node.data("nodeSetting")["orderRule"]) {
							values.orderRule = node.data("nodeSetting")["orderRule"];
						}
						// 保留其他属性结束
						node.data("nodeSetting", values);
						$("#paramsDialog").dialog("close");
						var mapType = getVarByPath(values, "coordinateData,mapType");
						if (mapType == null || mapType == '' || mapType == 'china') {
							quickpreviewDatas();
						} else {
							$.getScript(values.coordinateData.mapJSPath, function () {
								quickpreviewDatas();
							});
						}
					},
				});
			}
			this.buildNodeParam(nodeSetting, buttons, nodeParam, node);
			buttons[buttons.length] = {
				text: '取消',
				handler: function () {
					$("#paramsDialog").dialog("close");
				}
			};
			// if (isShowClearBtn) {
			// buttons[1] = {
			// text: '清除',
			// cls: "green",
			// handler: function() {
			// $.confirm({
			// title: "提示",
			// content: "确定要清除该配置吗？",
			// onConfirm: function() {
			//			                    	
			// FrmDialog.close();
			// }
			// });
			// }
			// };
			// }
			$("#paramsDialog").dialog({
				buttons: buttons,
				title: title + "配置"
			});
			// $(".pArea.monopoly .pl").width($(".pArea.monopoly").parent().find(".pl").width());
		},
		buildNodeParam: function (nodeSetting, button, nodeParam) {
			itemStyleManager.init({
				obj: nodeParam,
				type: this.type,
				elements: [{
					name: "item_itemStyleNE",
					label: "图形",
					key: "itemStyle"
				}, {
					name: "item_textStyle",
					label: "标签文字",
					key: "label"
				}, {
					name: "item_lineStyleNE",
					label: "标签引导线",
					key: "labelLine"
				}],
				nodeSetting: nodeSetting
			});
			var that = this;
			var baseParam = nodeParam.find("div[name=base]");
			baseParam.find("#radius").val(this.defaultTool.getValue(nodeSetting, "radius"));
			var center = this.defaultTool.getValue(nodeSetting, "center");
			baseParam.find("#centerh").val(center[0]);
			baseParam.find("#centerv").val(center[1]);
			baseParam.find("#roseType").customSelect(this.defaultTool.getValue(nodeSetting, "roseType"));
			baseParam.find("textarea[name=extendJSON]").val(unescape(this.defaultTool.getValue(nodeSetting, "extendJSON")));
			if (!(typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth)) {
				button[0].getValue = function (baseParam, that) {
					var centerh = baseParam.find("#centerh").val();
					var centerv = baseParam.find("#centerv").val();
					var center = that.defaultTool.getStrValue(null, "center");
					center = [centerh != "" ? centerh : center[0], centerv != "" ? centerv : center[1]];
					var values = {
						roseType: that.defaultTool.getStrValue(baseParam.find("#roseType").val(), "roseType"),
						radius: that.defaultTool.getStrValue(baseParam.find("#radius").val(), "radius"),
						center: center,
						extendJSON: that.defaultTool.getStrValue(escape(baseParam.find("textarea[name=extendJSON]").val()), "extendJSON")
					}
					values.style = itemStyleManager.getValue();
					return values;
				};
			}
		},
		clickName: function (obj) {
			$(obj).hide();
			$(obj).next().show().focus();
		},
		blurName: function (obj) {
			$(obj).hide();
			$(obj).prev().show();
			var sn = $.trim($(obj).val());
			$(obj).prev().html(sn == "" ? "未命名" : sn);
		},
		removeNode: function (obj) {
			var that = this;
			$.confirm({
				title: "提示",
				content: "确定要删除该配置吗？",
				onConfirm: function () {
					dataManager.findParentObj(obj).remove();
					that.refresh();
				}
			});
		},
		getJson: function (node) {
			return {
				showColumn: node.find("select[name=name]").val(),
				valueColumn: node.find("select[name=value]").val()
			}
		}
	},
	// -------饼图结束--------
	// -------漏斗图开始--------
	funnel: {
		type: "funnel",
		nodeParam: "funnelParam",
		init: function () {
			if (!this.once) {
				var extendPie = {};
				$.extend(true, extendPie, dataManager.pie);
				this.once = true;
				$.extend(true, extendPie, dataManager.funnel);
				var newObj = dataManager.funnel = extendPie;
				return newObj;
			}
		},
		defaultVal: {
			width: "60%",
			gap: 0,
			sort: "descending",
			funnelAlign: "center",
			height: "70%",
			left: "20%",
			top: "13%",
			bottom: "10%"
		},
		buildNodeParam: function (nodeSetting, button, nodeParam) {
			itemStyleManager.init({
				obj: nodeParam,
				type: this.type,
				elements: [{
					name: "item_itemStyleNE",
					label: "图形",
					key: "itemStyle"
				}, {
					name: "item_textStyle",
					label: "标签文字",
					key: "label"
				}, {
					name: "item_lineStyleNE",
					label: "标签引导线",
					key: "labelLine"
				}],
				nodeSetting: nodeSetting
			});
			var that = this;
			var baseParam = nodeParam.find("div[name=base]");
			baseParam.find("#width").val(this.defaultTool.getValue(nodeSetting, "width"));
			baseParam.find("#height").val(this.defaultTool.getValue(nodeSetting, "height"));
			baseParam.find("#top").val(this.defaultTool.getValue(nodeSetting, "top"));
			baseParam.find("#left").val(this.defaultTool.getValue(nodeSetting, "left"));
			baseParam.find("#bottom").val(this.defaultTool.getValue(nodeSetting, "bottom"));
			baseParam.find("#sort").customSelect(this.defaultTool.getValue(nodeSetting, "sort"));
			baseParam.find("#funnelAlign").customSelect(this.defaultTool.getValue(nodeSetting, "funnelAlign"));
			baseParam.find("#gap").val(this.defaultTool.getValue(nodeSetting, "gap"));
			baseParam.find("textarea[name=extendJSON]").val(unescape(this.defaultTool.getValue(nodeSetting, "extendJSON")));
			if (!(typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth)) {
				button[0].getValue = function (baseParam, that) {
					var values = {
						width: that.defaultTool.getStrValue(baseParam.find("#width").val(), "width"),
						height: that.defaultTool.getStrValue(baseParam.find("#height").val(), "height"),
						top: that.defaultTool.getStrValue(baseParam.find("#top").val(), "top"),
						left: that.defaultTool.getStrValue(baseParam.find("#left").val(), "left"),
						bottom: that.defaultTool.getStrValue(baseParam.find("#bottom").val(), "bottom"),
						funnelAlign: that.defaultTool.getStrValue(baseParam.find("#funnelAlign").val(), "funnelAlign"),
						sort: that.defaultTool.getStrValue(baseParam.find("#sort").val(), "sort"),
						gap: that.defaultTool.getStrValue(baseParam.find("#gap").val(), "gap"),
						extendJSON: that.defaultTool.getStrValue(escape(baseParam.find("textarea[name=extendJSON]").val()), "extendJSON")
					}
					values.style = itemStyleManager.getValue();
					return values;
				}
			}
		}
	},
	// -------漏斗图结束--------
	// -------柱图开始--------
	bar: {
		type: "bar",
		nodeParam: "barParam",
		init: function () {
			if (!this.once) {
				var extendPie = {};
				$.extend(true, extendPie, dataManager.pie);
				this.once = true;
				$.extend(true, extendPie, dataManager.bar);
				var newObj = dataManager.bar = extendPie;
				return newObj;
			}
		},
		bindEvent: function (data) {
			var node = $("div[name=nodes]:last");
			node.find(".awsui-select").customSelect();
			var defaultVal;
			if (data != null) {
				defaultVal = data.yAxisColumn;
			}
			var select2o = node.find("select[name=y]");
			// dataManager.renderCombox(node.find("input[name=y]"));
			select2o.select2();
			setSelect2Val(select2o, defaultVal);
			select2o.on('select2:unselecting', function (evt) {
				if (select2o.select2('data').length < 2) {
					$.simpleAlert("至少选中一个值不能删除", "info", 1000)
					return false;
				}
				return true;
			});
		},
		defaultVal: {
			stack: ""
		},
		buildNodeParam: function (nodeSetting, button, nodeParam) {
			var that = this;
			itemStyleManager.init({
				obj: nodeParam,
				type: this.type,
				elements: [],
				nodeSetting: nodeSetting
			});
			var baseParam = nodeParam.find("div[name=base]");
			dataManager.coordinateSystem.appendTemplate(baseParam, "2d", nodeSetting);
			baseParam.find("#stack").html("<option value=\"\">不堆叠</option><option value=\"all_Stack\">全部堆叠</option>" + dataManager.buildOptionHtml(showValues, 1));
			baseParam.find("#stack").customSelect(this.defaultTool.getValue(nodeSetting, "stack"));
			baseParam.find("#lineColor").val(this.defaultTool.getValue(nodeSetting, "lineColor"));
			baseParam.find("textarea[name=extendJSON]").val(unescape(this.defaultTool.getValue(nodeSetting, "extendJSON")));
			if (!(typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth)) {
				button[0].getValue = function (baseParam, that) {
					var values = dataManager.coordinateSystem.getCoordJson();
					$.extend(true, values, {
						stack: that.defaultTool.getStrValue(baseParam.find("#stack").val(), "stack"),
						lineColor: baseParam.find("#lineColor").val(),
						extendJSON: that.defaultTool.getStrValue(escape(baseParam.find("textarea[name=extendJSON]").val()), "extendJSON")
					});
					return values;
				}
			}
		},
		template: function (data) {
			var seriesName, xAxisColumn, yAxisColumn, zAxisColumn;
			if (data != null) {
				seriesName = data.seriesName, yAxisColumn = data.yAxisColumn, xAxisColumn = data.xAxisColumn, zAxisColumn = data.zAxisColumn;
			}
			var index = $("div[name=nodes]").length + 1;
			var first = "";
			if (index == 1) {
				first = "first";
			}
			if (seriesName == "" || seriesName == null) {
				seriesName = "数据" + index;
			}
			var html = "<div name = \"nodes\" class=\"series " + first + "\" type=\"" + this.type + "\" index=\"" + index + "\">";
			html += "	<div class=\"stitle\">";
			html += "		<div class='titleText' onclick=\"dataManager.pie.clickName(this)\" >" + seriesName + "</div>";
			html += "		<input   class=\"awsui-input\" maxlength=\"10\" onblur=\"dataManager.pie.blurName(this)\"  type=\"text\" style=\"\"  name=\"seriesName\"  value=\"" + seriesName + "\" />";
			html += this.buildButton(index);
			html += "	</div>";
			html += "	<div class=\"node\">";
			html += "		<table  width=\"100%\" cellspacing=0 cellpadding=0>";
			html += "			<tr>";
			html += "				<td>";
			html += "					<div class=\"param first\">";
			html += "						<div class=\"pLable\" title='配置横轴显示分类'>X横轴</div>";
			html += "						<div class=\"pValue\">";
			html += "							 <select   class=\"awsui-select\" awsui-select-nofit  style=\"width:180px;\"  name=\"x\">";
			html += dataManager.buildColumnsOptionHtml(xAxisColumn);
			html += "							 </select> ";
			html += dataManager.getIconButton({
				menu: {
					fo: "xAxisColumn",
					style: 'margin-top: 5px;'
				},
				math: {
					fo: "xAxisColumn",
					style: 'margin-top: 5px;margin-right:4px;'
				}
			});
			html += "						</div>";
			html += "					</div>";
			html += "				</td>";
			html += "			</tr>";
			html += "			<tr>";
			html += "				<td>";
			html += "					<div class=\"param\">";
			html += "						<div class=\"pLable\" title='配置值字段'>Y纵轴</div>";
			html += "						<div class=\"pValue\">";
			html += "						     <select   class=\"js-example-basic-multiple\"  multiple=\"multiple\"  style=\"width:180px;\"  name=\"y\">";
			html += dataManager.buildOptionHtml(getValues, 2, yAxisColumn, true);
			html += "							</select>";
			// html += "<input type=\"text\" class=\"awsui-combobox\" style=\"width:180px;\" name=\"y\"/>";
			// TODO需要其他方式实现 html += " <img style=\"cursor:pointer;float:right;margin-top: 5px;\"
			// onclick=\"dataManager.pie.otherSetting(this,1)\"
			// src=\"../commons/js/jquery/themes/default/ui/images/menu_report.png\">";
			html += "						</div>";
			html += "					</div>";
			html += "				</td>";
			html += "			</tr>";
			html += "			<tr>";
			html += "				<td>";
			html += "					<div class=\"param\">";
			html += "						<div class=\"pLable\" title='配置此项可生成多个柱结构'>Z辅轴（系列）</div>";
			html += "						<div class=\"pValue\">";
			html += "						     <select   class=\"awsui-select awsui-select-nofit\"  style=\"width:180px;\"  name=\"z\">";
			html += "						     <option value=\"\">不分类</option>";
			html += dataManager.buildOptionHtml(showValues, 1, zAxisColumn);
			html += "							</select>";
			html += "						     <svg class=\"icon\" style=\"margin-top: 5px;\"  for=\"zAxisColumn\"  onclick=\"dataManager.pie.otherSetting(this)\"><use xlink:href=\"#icon-menu\"/></svg>";
			html += "						</div>";
			html += "					</div>";
			html += "				</td>";
			html += "			</tr>";
			html += "		</table>";
			html += "	</div>";
			html += "</div>";
			return html;
		},
		getJson: function (node) {
			var y = [];
			var ydatas = node.find("select[name=y]").select2('data')
			for (var i = 0, size = ydatas.length; i < size; i++) {
				y.push(ydatas[i].id);
			}
			return {
				xAxisColumn: node.find("select[name=x]").val(),
				yAxisColumn: y.join(","),
				zAxisColumn: node.find("select[name=z]").val()
			}
		}
	},
	// -------柱图结束--------
	// -------折线开始--------
	line: {
		type: "line",
		nodeParam: "lineParam",
		init: function () {
			if (!this.once) {
				var extendPie = {};
				$.extend(true, extendPie, dataManager.pie);
				this.once = true;
				$.extend(true, extendPie, dataManager.line);
				newObj = dataManager.line = extendPie;
				return newObj;
			}
		},
		bindEvent: function (data) {
			var node = $("div[name=nodes]:last");
			node.find(".awsui-select").customSelect();
			var defaultVal;
			if (data != null) {
				defaultVal = data.yAxisColumn;
			}
			var select2o = node.find("select[name=y]");
			select2o.select2();
			setSelect2Val(select2o, defaultVal);
			select2o.on('select2:unselecting', function (evt) {
				if (select2o.select2('data').length < 2) {
					$.simpleAlert("至少选中一个值不能删除", "info", 1000)
					return false;
				}
				return true;
			});
		},
		defaultVal: {
			width: "95%",
			height: "75%",
			right: "4%",
			left: "3%",
			top: "13%",
			bottom: "13%",
			inverse: false,
			xposition: "bottom",
			yposition: "left",
			stack: "",
			smooth: false,
			isAreaStyle: false
		},
		buildNodeParam: function (nodeSetting, button, nodeParam) {
			var that = this;
			itemStyleManager.init({
				obj: nodeParam,
				type: this.type,
				elements: [],
				nodeSetting: nodeSetting
			});
			var baseParam = nodeParam.find("div[name=base]");
			dataManager.coordinateSystem.appendTemplate(baseParam, "2d", nodeSetting);
			baseParam.find("#stack").html("<option value=\"\">不堆叠</option><option value=\"all_Stack\">全部堆叠</option>" + dataManager.buildOptionHtml(showValues, 1));
			baseParam.find("#stack").customSelect(this.defaultTool.getValue(nodeSetting, "stack"));
			baseParam.find("#isAreaStyle").check("option", "checked", this.defaultTool.getValue(nodeSetting, "isAreaStyle"));
			baseParam.find("#lineColor").val(this.defaultTool.getValue(nodeSetting, "lineColor"));
			baseParam.find("#smooth").check("option", "checked", this.defaultTool.getValue(nodeSetting, "smooth"));
			baseParam.find("textarea[name=extendJSON]").val(unescape(this.defaultTool.getValue(nodeSetting, "extendJSON")));
			if (!(typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth)) {
				button[0].getValue = function (baseParam, that) {
					var values = dataManager.coordinateSystem.getCoordJson();
					$.extend(true, values, {
						stack: that.defaultTool.getStrValue(baseParam.find("#stack").val(), "stack"),
						isAreaStyle: baseParam.find("#isAreaStyle").prop("checked"),
						smooth: baseParam.find("#smooth").prop("checked"),
						lineColor: baseParam.find("#lineColor").val(),
						extendJSON: that.defaultTool.getStrValue(escape(baseParam.find("textarea[name=extendJSON]").val()), "extendJSON")
					});
					return values;
				}
			}
		},
		template: function (data) {
			var seriesName, xAxisColumn, yAxisColumn, zAxisColumn;
			if (data != null) {
				seriesName = data.seriesName, yAxisColumn = data.yAxisColumn, xAxisColumn = data.xAxisColumn, zAxisColumn = data.zAxisColumn;
			}
			var index = $("div[name=nodes]").length + 1;
			var first = "";
			if (index == 1) {
				first = "first";
			}
			if (seriesName == "" || seriesName == null) {
				seriesName = "数据" + index;
			}
			var html = "<div name = \"nodes\" class=\"series " + first + "\" type=\"" + this.type + "\" index=\"" + index + "\">";
			html += "	<div class=\"stitle\">";
			html += "		<div class='titleText' onclick=\"dataManager.pie.clickName(this)\" >" + seriesName + "</div>";
			html += "		<input   class=\"awsui-input\" maxlength=\"10\" onblur=\"dataManager.pie.blurName(this)\"  type=\"text\" style=\"\"  name=\"seriesName\"  value=\"" + seriesName + "\" />";
			html += this.buildButton(index);
			html += "	</div>";
			html += "	<div class=\"node\">";
			html += "		<table  width=\"100%\" cellspacing=0 cellpadding=0>";
			html += "			<tr>";
			html += "				<td>";
			html += "					<div class=\"param first\">";
			html += "						<div class=\"pLable\" title='配置横轴显示分类'>X横轴</div>";
			html += "						<div class=\"pValue\">";
			html += "							 <select   class=\"awsui-select\" awsui-select-nofit  style=\"width:180px;\"  name=\"x\">";
			html += dataManager.buildColumnsOptionHtml(xAxisColumn);
			html += "							 </select> ";
			html += dataManager.getIconButton({
				menu: {
					fo: "xAxisColumn",
					style: 'margin-top: 5px;'
				},
				math: {
					fo: "xAxisColumn",
					style: 'margin-top: 5px;margin-right:4px;'
				}
			});
			html += "						</div>";
			html += "					</div>";
			html += "				</td>";
			html += "			</tr>";
			html += "			<tr>";
			html += "				<td>";
			html += "					<div class=\"param\">";
			html += "						<div class=\"pLable\" title='配置值字段'>Y纵轴</div>";
			html += "						<div class=\"pValue\">";
			html += "						     <select   class=\"js-example-basic-multiple\"  multiple=\"multiple\"  style=\"width:180px;\"  name=\"y\">";
			html += dataManager.buildOptionHtml(getValues, 2, yAxisColumn, true);
			html += "							</select>";
			// html += "<input type=\"text\" class=\"awsui-combobox\" style=\"width:180px;\" name=\"y\"/>";
			// TODO需要其他方式实现 html += " <img style=\"cursor:pointer;float:right;margin-top: 5px;\" dataType=\"value\"
			// for=\"yAxisColumn\" onclick=\"dataManager.pie.otherSetting(this)\"
			// src=\"../commons/js/jquery/themes/default/ui/images/menu_report.png\">";
			html += "						</div>";
			html += "					</div>";
			html += "				</td>";
			html += "			</tr>";
			html += "			<tr>";
			html += "				<td>";
			html += "					<div class=\"param\">";
			html += "						<div class=\"pLable\" title='配置此项可生成多条线'>Z辅轴（系列）</div>";
			html += "						<div class=\"pValue\">";
			html += "						     <select   class=\"awsui-select awsui-select-nofit\"  style=\"width:180px;\"  name=\"z\">";
			html += "						     <option value=\"\">不分类</option>";
			html += dataManager.buildOptionHtml(showValues, 1, zAxisColumn);
			html += "							</select>";
			html += "						     <svg class=\"icon\" style=\"margin-top: 5px;\"  for=\"zAxisColumn\"  onclick=\"dataManager.pie.otherSetting(this)\"><use xlink:href=\"#icon-menu\"/></svg>";
			html += "						</div>";
			html += "					</div>";
			html += "				</td>";
			html += "			</tr>";
			html += "		</table>";
			html += "	</div>";
			html += "</div>";
			return html;
		},
		getJson: function (node) {
			var y = [];
			var ydatas = node.find("select[name=y]").select2('data')
			for (var i = 0, size = ydatas.length; i < size; i++) {
				y.push(ydatas[i].id);
			}
			return {
				xAxisColumn: node.find("select[name=x]").val(),
				yAxisColumn: y.join(","),
				zAxisColumn: node.find("select[name=z]").val()
			}
		}
	},
	// -------折线结束--------
	// -------地图开始--------
	map: {
		type: "map",
		nodeParam: "mapParam",
		init: function () {
			if (!this.once) {
				var extendPie = {};
				$.extend(true, extendPie, dataManager.pie);
				this.once = true;
				$.extend(true, extendPie, this);
				var newObj = dataManager.map = extendPie;
				return newObj;
			}
		},
		bindEvent: function (data) {
			var node = $("div[name=nodes]:last");
			node.find(".awsui-select").customSelect();
			var defaultVal;
			if (data != null) {
				defaultVal = data.yAxisColumn;
			}
			var select2o = node.find("select[name=y]");
			select2o.select2();
			setSelect2Val(select2o, defaultVal);
			select2o.on('select2:unselecting', function (evt) {
				if (select2o.select2('data').length < 2) {
					$.simpleAlert("至少选中一个值不能删除", "info", 1000)
					return false;
				}
				return true;
			});
		},
		defaultVal: {
			width: "",
			height: "",
			left: "",
			top: "",
			color: "#97d9ff",
			mapJSPath: "../commons/js/jquery/scripts/ui/echarts/mapJsonJs/china.js",
			roam: false
		},
		buildNodeParam: function (nodeSetting, button, nodeParam) {
			var that = this;
			itemStyleManager.init({
				obj: nodeParam,
				type: this.type,
				elements: [],
				nodeSetting: nodeSetting
			});
			var baseParam = nodeParam.find("div[name=base]");
			dataManager.coordinateSystem.appendTemplate(baseParam, "map", nodeSetting);
			baseParam.find("textarea[name=extendJSON]").val(unescape(this.defaultTool.getValue(nodeSetting, "extendJSON")));
			if (!(typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth)) {
				button[0].getValue = function (baseParam, that) {
					var values = dataManager.coordinateSystem.getCoordJson();
					$.extend(true, values, {
						extendJSON: that.defaultTool.getStrValue(escape(baseParam.find("textarea[name=extendJSON]").val()), "extendJSON")
					});
					return values;
				}
			}
		},
		template: function (data) {
			var seriesName, xAxisColumn, yAxisColumn, zAxisColumn;
			if (data != null) {
				seriesName = data.seriesName, yAxisColumn = data.yAxisColumn, xAxisColumn = data.xAxisColumn, zAxisColumn = data.zAxisColumn;
			}
			var index = $("div[name=nodes]").length + 1;
			var first = "";
			if (index == 1) {
				first = "first";
			}
			if (seriesName == "" || seriesName == null) {
				seriesName = "数据" + index;
			}
			var html = "<div name = \"nodes\" class=\"series " + first + "\" type=\"" + this.type + "\" index=\"" + index + "\">";
			html += "	<div class=\"stitle\">";
			html += "		<div class='titleText' onclick=\"dataManager.pie.clickName(this)\" >" + seriesName + "</div>";
			html += "		<input   class=\"awsui-input\" maxlength=\"10\" onblur=\"dataManager.pie.blurName(this)\"  type=\"text\" style=\"\"  name=\"seriesName\"  value=\"" + seriesName + "\" />";
			html += this.buildButton(index);
			html += "	</div>";
			html += "	<div class=\"node\">";
			html += "		<table  width=\"100%\" cellspacing=0 cellpadding=0>";
			html += "			<tr>";
			html += "				<td>";
			html += "					<div class=\"param first\">";
			html += "						<div class=\"pLable\" title=\"分组字段\">地点</div>";
			html += "						<div class=\"pValue\">";
			html += "						     <select   class=\"awsui-select awsui-select-nofit\"  style=\"width:180px;\"  name=\"x\">";
			html += dataManager.buildOptionHtml(showValues, 1, xAxisColumn);
			html += "							</select>";
			html += "						     <svg class=\"icon\" style=\"margin-top: 5px;\"  for=\"xAxisColumn\"  onclick=\"dataManager.pie.otherSetting(this)\"><use xlink:href=\"#icon-menu\"/></svg>";
			html += "						</div>";
			html += "					</div>";
			html += "				</td>";
			html += "			</tr>";
			html += "			<tr>";
			html += "				<td>";
			html += "					<div class=\"param\">";
			html += "						<div class=\"pLable\">值</div>";
			html += "						<div class=\"pValue\">";
			html += "						     <select   class=\"js-example-basic-multiple\"  multiple=\"multiple\"  style=\"width:180px;\"  name=\"y\">";
			html += dataManager.buildOptionHtml(getValues, 2, yAxisColumn, true);
			html += "							</select>";
			// html += "<input type=\"text\" class=\"awsui-combobox\" style=\"width:180px;\" name=\"y\"/>";
			// html += " <img style=\"cursor:pointer;float:right;margin-top: 5px;\"
			// onclick=\"dataManager.pie.otherSetting(this,1)\"
			// src=\"../commons/js/jquery/themes/default/ui/images/menu_report.png\">";
			html += "						</div>";
			html += "					</div>";
			html += "				</td>";
			html += "			</tr>";
			html += "			<tr style='display:none;'>";// 暂时屏蔽，需要用到另一种散点图来实现此功能
			html += "				<td>";
			html += "					<div class=\"param\">";
			html += "						<div class=\"pLable\" title='配置此项可生成多个分类'>Z辅轴（系列）</div>";
			html += "						<div class=\"pValue\">";
			html += "							 <select   class=\"awsui-select\" awsui-select-nofit  style=\"width:180px;\"  name=\"z\">";
			html += "						     <option value=\"\">不分类</option>";
			html += dataManager.buildColumnsOptionHtml(zAxisColumn);
			html += "							 </select> ";
			html += "						     <svg class=\"icon\" style=\"margin-top: 5px;\"  for=\"zAxisColumn\"  onclick=\"dataManager.pie.otherSetting(this)\"><use xlink:href=\"#icon-menu\"/></svg>";
			html += "						</div>";
			html += "					</div>";
			html += "				</td>";
			html += "			</tr>";
			html += "		</table>";
			html += "	</div>";
			html += "</div>";
			return html;
		},
		getJson: function (node) {
			var y = [];
			var ydatas = node.find("select[name=y]").select2('data')
			for (var i = 0, size = ydatas.length; i < size; i++) {
				y.push(ydatas[i].id);
			}
			return {
				xAxisColumn: node.find("select[name=x]").val(),
				yAxisColumn: y.join(","),
				zAxisColumn: node.find("select[name=z]").val()
			}
		}
	},
	// -------地图结束--------
	// -------仪表盘开始--------
	gauge: {
		type: "gauge",
		nodeParam: "gaugeParam",
		init: function () {
			if (!this.once) {
				var extendPie = {};
				$.extend(true, extendPie, dataManager.pie);
				this.once = true;
				$.extend(true, extendPie, dataManager.gauge);
				var newObj = dataManager.gauge = extendPie;
				return newObj;
			}
		},
		defaultVal: {
			radius: "75%",
			center: ["50%", "50%"]
		},
		buildNodeParam: function (nodeSetting, button, nodeParam) {
			var that = this;
			itemStyleManager.init({
				obj: nodeParam,
				type: this.type,
				elements: [],
				nodeSetting: nodeSetting
			});
			var baseParam = nodeParam.find("div[name=base]");
			baseParam.find("#radius").val(this.defaultTool.getValue(nodeSetting, "radius"));
			var center = this.defaultTool.getValue(nodeSetting, "center");
			baseParam.find("#centerh").val(center[0]);
			baseParam.find("#centerv").val(center[1]);
			baseParam.find("#startAngle").val(this.defaultTool.getValue(nodeSetting, "startAngle"));
			baseParam.find("#endAngle").val(this.defaultTool.getValue(nodeSetting, "endAngle"));
			baseParam.find("#min").val(this.defaultTool.getValue(nodeSetting, "min"));
			baseParam.find("#max").val(this.defaultTool.getValue(nodeSetting, "max"));
			baseParam.find("#splitNumber").val(this.defaultTool.getValue(nodeSetting, "splitNumber"));
			baseParam.find("textarea[name=extendJSON]").val(unescape(this.defaultTool.getValue(nodeSetting, "extendJSON")));
			if (!(typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth)) {
				button[0].getValue = function (baseParam, that) {
					var centerh = baseParam.find("#centerh").val();
					var centerv = baseParam.find("#centerv").val();
					var center = that.defaultTool.getStrValue(null, "center");
					center = [centerh != "" ? centerh : center[0], centerv != "" ? centerv : center[1]];
					var values = {
						startAngle: that.defaultTool.getStrValue(baseParam.find("#startAngle").val(), "startAngle"),
						endAngle: that.defaultTool.getStrValue(baseParam.find("#endAngle").val(), "endAngle"),
						min: that.defaultTool.getStrValue(baseParam.find("#min").val(), "min"),
						max: that.defaultTool.getStrValue(baseParam.find("#max").val(), "max"),
						splitNumber: that.defaultTool.getStrValue(baseParam.find("#splitNumber").val(), "splitNumber"),
						radius: that.defaultTool.getStrValue(baseParam.find("#radius").val(), "radius"),
						center: center,
						extendJSON: that.defaultTool.getStrValue(escape(baseParam.find("textarea[name=extendJSON]").val()), "extendJSON")
					}
					return values;
				}
			}
		}
	}
// -------仪表盘结束--------
});