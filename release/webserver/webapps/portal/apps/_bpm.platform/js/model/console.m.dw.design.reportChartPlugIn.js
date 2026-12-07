var itemStyleManager = {
	opt : {},
	parseNum : function(val) {
		if (val != null && /^[0-9]+(\.[0-9]+){0,1}$/.test(val)) {
			if (val.indexOf(".") > -1) {
				return parseFloat(val);
			} else {
				return parseInt(val, 10);
			}
		}
		return null;
	},
	init : function(opt, val) {
		this.opt = opt;
		var pddr = $("#paramsDialog div.rtab");
		rtab.init(pddr, 0, function(objs, thisobj) {
			var index = thisobj.attr("index");
			$("#paramsDialog").find("div[level=1],div[level=public]").each(function() {
				var reg = new RegExp("^" + index);
				if (reg.test($(this).attr("name"))) {
					$(this).show();
					if ($(this).attr("name") == "event") {
						if (dataManager.javascriptEditor == null) {
							// 初始化code
							dataManager.javascriptEditor = CodeMirror.fromTextArea($("#publicEvent").get(0), {
								lineNumbers : true,
								matchBrackets : true,
								styleActiveLine : true,
								tabSize : 4,
								theme : 'night',
								mode : {
									name : "javascript",
									globalVars : true
								}
							});
						}
						dataManager.javascriptEditor.setSize(pddr.width(), 272);
						if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
							dataManager.javascriptEditor.setOption("readOnly", true);
						}
					}
				} else {
					$(this).hide();
				}
			});
		});
		if (opt.elements.length == 0) {
			return;
		}
		var htmlElement = $(this.buildHtml(opt)).appendTo(opt.obj);
		if ((htmlElement.length == 1 && htmlElement.is("div"))||htmlElement.length == 0) {
			htmlElement = opt.obj.find("div[name=item] tbody");
		}
		this.setValue(htmlElement);
		htmlElement.find(".awsui-checkbox,.awsui-radio").check();
		htmlElement.find(".awsui-select").customSelect();
	},

	// textStyle
	// lineStyleNE
	// itemStyleNE
	// itemBase

	// <tr>
	// <td colspan="4">
	// <fieldset>
	// <legend>文本标签-默认状态</legend>
	// </fieldset>
	// </td>
	// </tr>
	// label normal emphasis 文本标签 默认状态 高亮状态
	// labelLine normal emphasis 标签引导线
	// lineStyle normal emphasis
	// areaStyle normal emphasis
	// itemStyle normal emphasis 图形样式
	buildHtml : function() {
		var opt = this.opt;
		var type = opt.type;
		var html = "";
		if (opt.elements != null) {
			for (var i = 0, size = opt.elements.length; i < size; i++) {
				var ele = opt.elements[i];
				var name = ele.name;
				var label = ele.label;
				var state = ele.state;
				if (opt.obj.find("div[name=item]").length == 0) {
					var template = $("#itemStyleDialog").find("tbody[name=" + name + "]").html();
					if (name == "item_itemStyleNE" || name == "item_lineStyleNE") {
						template += $("#itemStyleDialog").find("tbody[name=item_itemBase]").html();
					}
					if (state == 1) {
						html += this.buildTbody(name + "_normal", label, template, ele);
					} else {
						// 生成2状态的设置
						html += this.buildTbody(name + "_normal", label + "-默认状态", template, ele);
						html += this.buildTbody(name + "_emphasis", label + "-高亮状态", template, ele);
					}
				}
			}
			if (html != "") {
				return "<div level=\"1\" name=\"item\" style=\"display:none;\"><table width=\"100%\"   cellspacing=3 cellpadding=0>" + dataManager.coordinateSystem.replaceSpecilStr(html) + "</table></div>";
			}
		}
		return html;
	},
	buildTbody : function(name, label, html, ele) {
		var h = "";
		if (ele.extend != null) {
			h = ele.extend.build(name);
		}
		return "<tbody name=\"" + name + "\"><tr><td colspan=\"4\"><fieldset><legend>" + label + "</legend></fieldset></td></tr>" + h + this.replaceHide(html, name) + "</tbody>";
	},
	replaceHide : function(html, name) {
		// 特殊的属性处理
		if (/_emphasis$/.test(name)) {
			return html.replace(/<#ehide>/g, "display:none;");
		} else {
			return html.replace(/<#ehide>/g, "");
		}
	},
	setValue : function(obj) {
		var opt = this.opt;
		var type = opt.type;
		var nodeSetting = opt.nodeSetting;
		var values = nodeSetting.style ? nodeSetting.style : {};
		for (var i = 0, size = opt.elements.length; i < size; i++) {
			var ele = opt.elements[i];
			var name = ele.name;
			// 分类处理
			var tb = null;
			obj.each(function() {
				if ($(this).attr("name") == name + "_normal") {
					tb = $(this);
				}
			});
			if (tb == null) {
				continue;
			}
			var p = getVarByPath(values, ele.key + ",normal");
			this[name].set(tb, p ? p : {});
			if (ele.extend) {
				ele.extend.set(tb, "normal");
			}
			var tb = null;
			obj.each(function() {
				if ($(this).attr("name") == name + "_emphasis") {
					tb = $(this);
				}
			});
			if (tb == null) {
				continue;
			}
			var p = getVarByPath(values, ele.key + ",emphasis");
			this[name].set(tb, p ? p : {});
			if (ele.extend) {
				ele.extend.set(tb, "emphasis");
			}
		}
	},
	getValue : function() {
		var opt = this.opt;
		var obj = opt.obj;
		var type = opt.type;
		var style = {};
		for (var i = 0, size = opt.elements.length; i < size; i++) {
			var ele = opt.elements[i];
			var name = ele.name;
			var data = {};
			// 分类处理
			var normal = obj.find("tbody[name=" + name + "_normal]");
			if (normal.length > 0) {
				var d = this.removeZeroKey(this[name].get(normal));
				if (!$.isEmptyObject(d)) {
					if (ele.extend) {
						ele.extend.set(d, normal, "normal");
					}
					data.normal = d;
				}
			}
			var emphasis = obj.find("tbody[name=" + name + "_emphasis]");
			if (emphasis.length > 0) {
				var d = this.removeZeroKey(this[name].get(emphasis));
				if (!$.isEmptyObject(d)) {
					if (ele.extend) {
						ele.extend.set(d, normal, "emphasis");
					}
					data.emphasis = d;
				}
			}
			if (!$.isEmptyObject(data)) {
				style[ele.key] = data;
			}
		}
		return style;
	},
	removeZeroKey : function(data) {
		var that = this;
		$.each(data, function(key) {
			if (data[key] != null && typeof data[key] == "object") {
				var temp = that.removeZeroKey(data[key]);
				if (temp == null) {
					delete data[key];
				} else {
					data[key] = temp;
				}
			}
			if ($.trim(data[key]) == "") {
				delete data[key];
			}
		});
		return data;
	},
	setDefault : function(obj, value) {
		obj.val(this.getDefault(value, obj));
	},
	setDefaultSel : function(obj, value) {
		obj.customSelect(this.getDefault(value, obj));
	},
	getDefault : function(value, obj) {
		if (value == null) {
			// 如果html模板上有默认值
			var def = $(obj).attr("def");
			if (def == null) {
				return "";
			}
			return def;
		}
		return value;
	},
	item_itemBase : {
		get : function(obj) {
			var opacity = itemStyleManager.parseNum(obj.find("#opacity").val());

			return {
				color : obj.find("#color").val(),
				opacity : opacity,
				shadowColor : obj.find("#shadowColor").val(),
				shadowBlur : obj.find("#shadowBlur").val(),
				shadowOffsetX : obj.find("#shadowOffsetX").val(),
				shadowOffsetY : obj.find("#shadowOffsetY").val()
			}
		},
		set : function(obj, data) {
			itemStyleManager.setDefault(obj.find("#color"), data.color);
			itemStyleManager.setDefault(obj.find("#opacity"), data.opacity);
			itemStyleManager.setDefault(obj.find("#shadowColor"), data.shadowColor);
			itemStyleManager.setDefault(obj.find("#shadowBlur"), data.shadowBlur);
			itemStyleManager.setDefault(obj.find("#shadowOffsetX"), data.shadowOffsetX);
			itemStyleManager.setDefault(obj.find("#shadowOffsetY"), data.shadowOffsetY);
		}
	},
	item_itemStyleNE : {
		get : function(obj) {
			var dataBase = itemStyleManager.item_itemBase.get(obj);
			dataBase.borderColor = obj.find("#borderColor").val();
			dataBase.borderWidth = obj.find("#borderWidth").val();
			dataBase.borderType = obj.find("#borderType").val();
			return dataBase
		},
		set : function(obj, data) {
			itemStyleManager.item_itemBase.set(obj, data);
			itemStyleManager.setDefault(obj.find("#borderColor"), data.borderColor);
			itemStyleManager.setDefault(obj.find("#borderWidth"), data.borderWidth);
			itemStyleManager.setDefaultSel(obj.find("#borderType"), data.borderType);
		}
	},
	item_lineStyleNE : {
		get : function(obj) {
			var dataBase = itemStyleManager.item_itemBase.get(obj);
			dataBase.color = obj.find("#color").val();
			dataBase.width = obj.find("#width").val();
			dataBase.type = obj.find("#otype").val();
			return {
				lineStyle : dataBase
			};
		},
		set : function(obj, data) {
			var lineStyle = data.lineStyle;
			if (lineStyle == null) {
				return;
			}
			itemStyleManager.item_itemBase.set(obj, lineStyle);
			itemStyleManager.setDefault(obj.find("#color"), lineStyle.color);
			itemStyleManager.setDefault(obj.find("#width"), lineStyle.width);
			itemStyleManager.setDefaultSel(obj.find("#otype"), lineStyle.type); // 特殊
		}
	},
	item_textStyle : {
		get : function(obj) {
			return {
				position : obj.find("#position").val(),
				textStyle : {
					color : obj.find("#color").val(),
					fontSize : obj.find("#fontSize").val(),
					fontFamily : obj.find("#fontFamily").val(),
					fontStyle : obj.find("#fontStyle").val(),
					fontWeight : obj.find("#fontWeight").val()
				}
			}
		},
		set : function(obj, data) {
			itemStyleManager.setDefaultSel(obj.find("#position"), data.position);
			var textStyle = data.textStyle;
			if (textStyle == null) {
				return;
			}
			itemStyleManager.setDefault(obj.find("#color"), textStyle.color);
			itemStyleManager.setDefault(obj.find("#fontSize"), textStyle.fontSize);
			itemStyleManager.setDefault(obj.find("#fontFamily"), textStyle.fontFamily);
			itemStyleManager.setDefaultSel(obj.find("#fontStyle"), textStyle.fontStyle);
			itemStyleManager.setDefaultSel(obj.find("#fontWeight"), textStyle.fontWeight);
		}
	}
}

var rtab = {
	init : function(obj, clickIndex, func) {
		var objs = obj.find("div[index]");
		if (objs.length == 0) {
			return;
		}
		var bottomLine = obj.find(".bottomLine");
		if (bottomLine.length == 0) {
			bottomLine = $("<span class=\"bottomLine\"></span>");
			obj.append(bottomLine);
		}
		objs.off("click").on("click", function() {
			if (rtab.getLock(obj, "clicktabLock")) {
				return;
			}
			if ($(this).hasClass("select")) {
				return;
			}
			var oldSel = obj.find("div.select");
			if (oldSel.length == 0) {
				$(this).addClass("select");
				if (func) {
					func(objs, $(this));
				}
				return;
			}
			rtab.setLock(obj, "clicktabLock", true);
			var left = oldSel.position().left + rtab.getMarginLeft(oldSel);
			bottomLine.css({
				"left" : left,
				"width" : oldSel.outerWidth()
			}).show();
			oldSel.removeClass("select");
			var that = this;
			bottomLine.stop(true, false).animate({
				width : $(that).outerWidth(),
				left : $(that).position().left + rtab.getMarginLeft($(that))
			}, 200, function() {
				$(that).addClass("select");
				bottomLine.hide();
				rtab.setLock(obj, "clicktabLock", false);
			});

			if (func) {
				func(objs, $(this));
			}
		});
		if (clickIndex != null) {
			objs.removeClass("select");
			objs.eq(clickIndex).click();
		}
		objs.off("mouseover").mouseover(function() {
			if (rtab.getLock(obj, "fouctabLock") || $(this).hasClass("select")) {
				return;
			}
			rtab.setLock(obj, "fouctabLock", true);
			var point = $(this).find(".point");
			var w = $(this).outerWidth()
			var h = $(this).outerHeight();
			if (point.length == 0) {
				point = $("<span class=\"point\"></span>");
				$(this).append(point);
				point.css({
					width : 0,
					height : 0,
					top : h / 2,
					left : w / 2,
					opacity : '1'
				}).show();
			}
			point.stop(true, false).animate({
				width : w + 15,
				height : h + 15,
				top : 0 - 8,
				left : 0 - 8
			}, 220, function() {
				point.animate({
					opacity : '0'
				}, 400, function() {
					point.css({
						width : 0,
						height : 0,
						top : h / 2,
						left : w / 2,
						opacity : '1'
					}).show();
				});
			});
		});
		objs.off("mouseout").mouseleave(function() {
			rtab.setLock(obj, "fouctabLock", false);
		});

	},
	setLock : function(obj, type, val) {
		$(obj).data(type, val);
	},
	getLock : function(obj, type) {
		return $(obj).data(type);
	},
	getMarginLeft : function(obj) {
		var ml = $(obj).css("margin-left");
		return ml != "" && ml != null ? parseInt(ml.replace("px", ""), 10) : 0;
	}
}

var orderRule = {
	openRule : function(obj) {
		var node = dataManager.findParentObj(obj);
		var title = node.find(".stitle .titleText").text();
		var nodeSetting = node.data("nodeSetting");
		if (nodeSetting == null) {
			nodeSetting = {
				orderRule : []
			};
		}
		$("#ordercontent").html(this.buildHtml(nodeSetting.orderRule == null ? {} : nodeSetting.orderRule));
		this.initSelect();
		var that = this;
		var buttons = [];
		if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
			$("svg[name=typeSetting]").remove();
			$("select").attr("disabled", "disabled").addClass("disable");
		} else {
			buttons.push({
				text: '确定',
				cls: "blue",
				handler: function () {
					var rule = that.getRule();
					if (rule != null) {
						nodeSetting.orderRule = rule;
						node.data("nodeSetting", nodeSetting);
					}
					$("#orderDialog").dialog("close");
				}
			});
		}
		buttons.push({
			text: '取消',
			handler: function () {
				$("#orderDialog").dialog("close");
			}
		});
		$("#orderDialog").dialog({
			title : "排序设置",
			buttons: buttons
		});
	},
	getRule : function() {
		var objGroup = {};
		var jsonArray = [];
		var ordercontent = $("#ordercontent div.maxDiv");
		if (ordercontent.find("table[name=ruleTable]").is(":visible")) {
			ordercontent.find("tr[name=orderList]").each(function(i) {
				var obj = {};
				obj.field = $(this).find(".column").val();
				obj.sort = $(this).find(".order").val();
				jsonArray.push(obj);
			});
			objGroup.orderList = jsonArray;
		} else {
			objGroup.orderText = ordercontent.find("textarea").val();
			if (objGroup.orderText == "") {
				isOk = false;
				$.simpleAlert("[方案规则]不允许为空", "info", 2000);
				return false;
			}
		}
		return objGroup;
	},
	buildHtml : function(rule) {
		var isText = rule && rule.orderText ? true : false;
		var orderText = isText ? rule.orderText : "";
		var html = "  <div class=\"maxDiv\">" + "<table width='100%' name=\"ruleTable\" border='0' cellpadding=\"0\" cellspacing=\"3\" " + (isText ? "style=\"display:none;\"" : "") + ">" + "<col width='186px' /><col width='186px' /><col/>" + "<tr>" + "     <td style=\"text-align:left;\" >字段名</td>" + "     <td style=\"text-align:left;\" >排序方式</td>"
				+ "     <td style=\"text-align:left;\" ><span style=\"cursor:pointer;\" onclick=\"orderRule.objAddtr(this)\"><svg name=typeSetting class=\"icon icon-plus\"   style=\"margin-top: 2px;\" ><use xlink:href=\"#icon-plus2\"/></svg></span><span style=\"cursor:pointer;margin-left: 4px;display:none;\"  onclick=\"orderRule.edit(this)\" title=\"输入排序子句\"><img src=\"../commons/img/edit.png\"></span></td>" + "</tr>";
		if (rule.orderList && rule.orderList.length > 0) {
			html += this.getOrderHtml(rule);
		}
		html += "</table>" + "<table width='100%' name=\"ruleText\" border='0' cellpadding=\"0\" cellspacing=\"0\" " + (!isText ? "style=\"display:none;\"" : "") + ">" + "<tr>" + "     <td  colspan=\"2\" style=\"padding-left: 9px;\">" + "			<span class=\"required\"><textarea   style=\"width:100%;height:50px;\"  placeholder=\"输入排序子句，例：NAME DESC,TIME DESC\" >" + orderText + "</textarea></span></td>"
				+ "     <td width=\"15%\" ><span style=\"cursor:pointer;margin-left:12px;\" title=\"选择排序列\" onclick=\"orderRule.choose(this)\"><img  src=\"../commons/img/deploy_16.png\"></span></td>" + "</tr></table>" + "</div>";
		return html;
	},
	getOrderHtml : function(rule, isBtn) {
		rule = rule ? rule : {};
		var rlist = rule.orderList;
		rlist = rlist ? rlist : [];
		var i = 0;
		var html = "";
		do {
			var order = rlist[i];
			html += "<tr name=\"orderList\">" + "<td ><select style=\"width:180px\" class=\"awsui-select awsui-select-nofit column\" >";
			html += dataManager.buildOptionHtml(getValues,2,order == null ? "":  order.field);
			html += dataManager.buildOptionHtml(showValues,1, order == null ? "":  order.field);
			//html += this.getColumnOption(order);
			html += "</select></td>" + "<td ><select style=\"width:150px\" class=\"awsui-select awsui-select-nofit order\" >";
			html += this.getOrderOption(order);
			html += "</select></td>" + "<td>";
			html += "<span style=\"cursor:pointer;\" onclick=\"orderRule.objRemovetr(this)\"> <svg name=typeSetting class=\"icon icon-detele\"   style=\"margin-top: 2px;\" ><use xlink:href=\"#icon-cross\"/></svg></span>";
			html += "</td></tr>";
			i++;
		} while (i < rlist.length);
		return html;
	},

	getColumnOption : function(order) {
		var value = ""
		if (order != null) {
			value = order.field;
		}
		var html = "";
		for (var i = 0; i < columns.length; i++) {
			var field = columns[i].COLUMN_FIELD;
			if (columns[i].HANDLETYPE == 2 || columns[i].HANDLETYPE == 3) {
				continue;
			}
			if (columns[i].HANDLETYPE == 1) {
				field = field.replace(/^_/, "");
			}
			html += "<option value=\"" + field + "\" " + (field == value ? "selected" : "") + ">" + columns[i].COLUMN_LABEL + "</option>";
		}
		return html;
	},
	getOrderOption : function(order) {
		var value = ""
		if (order != null) {
			value = order.sort;
		}
		return "<option value=\"ASC\" " + ("ASC" == value ? "selected" : "") + ">升序</option><option value=\"DESC\"" + ("DESC" == value ? "selected" : "") + ">降序</option>";
	},
	objAddtr : function(obj) {
		var html = this.getOrderHtml(null, true);
		$(obj).parent().parent().parent().append(html);
		this.initSelect();
	},
	objRemovetr : function(obj) {
		$(obj).parent().parent().remove();
	},
	initSelect : function() {
		$("#ordercontent select").customSelect();
	},
	edit : function(obj) {
		var tr = $(obj).parent().parent().parent().parent().parent();
		tr.find("table[name=ruleTable]").hide();
		tr.find("table[name=ruleText]").show();
	},
	choose : function(obj) {
		var tr = $(obj).parent().parent().parent().parent().parent();
		tr.find("table[name=ruleTable]").show();
		tr.find("table[name=ruleText]").hide();
	}
}

var plugsManager = {
	typePluginsParams : {},
	init : function() {
		var reportType = dataManager.getChartType();
		this.typePluginsParams[reportType] = setting.pluginsParams;
	},
	// 组件范围，规定什么图形使用什么组件
	componentRange : {
		pie : [ "visualMap" ],
		funnel : [],
		bar : [ "dataZoom" ],
		line : [ "dataZoom" ],
		treemap : [],
		map : [ "visualMap" ],
		gauge : [],
		scatter : [],
		radar : []
	},
	getRange : function() {
		var reportType = dataManager.getChartType();
		return this.componentRange[reportType];
	},
	// 打开组件页面
	openPlugIn : function() {
		var reportType = dataManager.getChartType();
		var pluginsParams = this.typePluginsParams[reportType];
		if (pluginsParams == null) {
			pluginsParams = {};
		}
		var pluginsDialog = $("#pluginsDialog");
		var pluginsDivs = pluginsDialog.find("div[id$=Div]");
		if (!this.once) {
			// init标签
			var that = this;
			for ( var k in this.plugins) {
				// init初始值
				this.plugins[k].dataDefault = new dataManager.getDefaultParams(this.plugins[k].defualtVals);
			}
			rtab.init(pluginsDialog.find(".rtab"), 0, function(objs, thisobj) {
				var index = thisobj.attr("index");
				pluginsDivs.each(function() {
					if ((index + "Div") == $(this).attr("id")) {
						$(this).show();
						if ($(this).find("tbody[name=content] tr").length == 0) {
							// 直接显示 属性界面
							that.createNew(index);
						}
					} else {
						$(this).hide();
					}
				});
			});
			this.once = true;
		}
		var ranges = this.componentRange[reportType];
		if (ranges.length > 0) {
			pluginsDialog.find("div[index]").hide().removeClass("first").removeClass("select");
			pluginsDivs.hide();
			for (var i = 0, size = ranges.length; i < size; i++) {
				var range = ranges[i];
				var indexDiv = pluginsDialog.find("div[index=" + range + "]").show();
				var pDiv = pluginsDialog.find("div[id=" + range + "Div]");
				var pluginParam = pluginsParams != null ? pluginsParams[range] : null;
				// 创建一个列表
				if (pluginsParams != null) {
					this.buildList(pluginParam, pDiv, range);
				}
				if (i == 0) {
					indexDiv.addClass("first").addClass("select");
					pDiv.show();
					if (pDiv.find("tbody[name=content] tr").length == 0) {
						// 直接显示 属性界面
						this.createNew(range);
					} else {
						// 隐藏属性
						pDiv.find(".pluginParams").hide();
						// 属性界面初始化
						if (this.plugins[range].init) {
							this.plugins[range].init(pluginParam);
						}
					}
				}
			}
			var that = this;
			var buttons = [];
			if (!(typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth)) {
				buttons.push({
					text: '确定',
					cls: "blue",
					handler: function () {
						var type = pluginsDialog.find(".rtab .select").attr("index");
						var plugDiv = $("#" + type + "Div");
						if (plugDiv.find(".pluginParams:visible").length > 0) {
							if (!that.saveParam(plugDiv.find("button[name=save]"), type)) {
								return false;
							}
						}
						that.getPlugInsParams();
						pluginsDialog.dialog("close");
					}
				});
			} else {
				$("svg[name=typeSetting],svg[name=typeSetting],.pluginParams button").remove();
				$("select").attr("disabled", "disabled").addClass('disable');
			}
			buttons.push({
				text: '取消',
				handler: function () {
					pluginsDialog.dialog("close");
				}
			});
			pluginsDialog.dialog({
				height : 400,
				buttons: buttons
			});
			var h = pluginsDialog.find(".dialog-wrap.dlg-content").height();
			var rtabh = pluginsDialog.find(".rtab").outerHeight();
			for ( var k in this.plugins) {
				// 高度
				pluginsDialog.find(".plugDiv").height(h - rtabh - 4);
				pluginsDialog.find(".pluginParams").height(h - rtabh - 4);
			}
		}
	},
	getPlugInsParams : function() {
		var pluginsParams = {};
		var reportType = dataManager.getChartType();
		var ranges = this.componentRange[reportType];
		var pluginsDialog = $("#pluginsDialog");
		if (ranges.length > 0) {
			var hasData = false;
			for (var i = 0, size = ranges.length; i < size; i++) {
				var range = ranges[i];
				var pDiv = pluginsDialog.find("div[id=" + range + "Div]");
				var tros = pDiv.find("tbody[name=content] tr");
				if (tros.length != 0) {
					var typeO = {};
					tros.each(function() {
						var pluginParam = $(this).data("pluginParam");
						var sdatas = $(this).find("select[name=applyNode]").select2('data');
						var datas = [];
						for (var i = 0, size = sdatas.length; i < size; i++) {
							datas.push(sdatas[i].id);
						}
						if (datas.length > 0) {
							pluginParam.applyNode = datas.join();
						} else {
							pluginParam.applyNode = "";
						}
						typeO[pluginParam.name] = pluginParam;
						hasData = true;
					});
					pluginsParams[range] = typeO;
				}
			}
		}
		var reportType = dataManager.getChartType();
		if (hasData) {
			this.typePluginsParams[reportType] = pluginsParams;
		}
	},
	// 获取插件名称，作用显示到图形选项中以方便引用 ,暂时用不到
	getPlugIns : function() {
		var plugins = { // 把已保存的plugins传递过去
			visualMap : "<select><option value=\"\">name</option><option value=\"\">name</option></select>",
			dataZoom : "<select><option value=\"\">name</option><option value=\"\">name</option></select>"
		}
		return a;
	},
	buildList : function(pluginParam, pDiv, type) {
		var html = "";
		var tb = pDiv.find("tbody[name=content]");
		if (pluginParam == null) {
			tb.html("");
			return;
		}
		for ( var name in pluginParam) {
			html += this.getTrHtml(pluginParam[name]);
		}
		tb.html(html);
		var i = 0;
		var tros = tb.find("tr");
		for ( var name in pluginParam) {
			var tro = tros.eq(i);
			// 绑定事件
			var select2o = tro.find("select[name=applyNode]");
			select2o.select2();
			setSelect2Val(select2o, pluginParam[name].applyNode);
			// 赋值
			tro.data("pluginParam", pluginParam[name]);
			tro.data("type", type);
			i++;
		}
	},
	getApplyNodes : function() {
		var nodes = [];
		$("#dataArea div[name=nodes]").each(function(i) {
			var text = $(this).find(".stitle .titleText:first").text();
			var node = [ text + "@" + i, text ];
			nodes.push(node);
		});
		return nodes;
	},
	getApplySelect : function(applyNode) {
		var select2Html = "<select name=\"applyNode\"  class=\"js-example-basic-multiple\"  multiple=\"multiple\" style=\"width:100%\">";
		var nodes = this.getApplyNodes();
		for (var i = 0, size = nodes.length; i < size; i++) {
			var node = nodes[i];
			select2Html += "<option " + (applyNode == node[0] ? "selected" : "") + " value=\"" + node[0] + "\">" + node[1] + "</option>";
		}
		select2Html += "</select>";
		return select2Html;
	},
	getTrHtml : function(pluginParam) {
		var html = "";
		html += "<tr><td><font class=\"pname\" onclick=\"plugsManager.edit(this);\">" + pluginParam.name + "</font></td>";

		html += "<td>" + this.getApplySelect(pluginParam.applyNode) + "</td>";

		html += "<td><span style=\"cursor:pointer;\" onclick=\"plugsManager.objRemovetr(this)\"> <svg name=typeSetting class=\"icon icon-detele\"   style=\"margin-top: 2px;\" ><use xlink:href=\"#icon-cross\"/></svg></span></td></tr>";
		return html;
	},
	createNew : function(type) {
		var pluginDiv = $("#" + type + "Div");
		pluginDiv.find("input[name=plugid]").val("");
		if (this.plugins[type].init) {
			this.plugins[type].init({});
		}
		pluginDiv.find("button[name=save]").data("toObj", null);
		pluginDiv.find(".pluginParams").show();
	},
	edit : function(obj) {
		var tro = $(obj).parent().parent();
		var pluginParam = tro.data("pluginParam");
		var type = tro.data("type");
		if (this.plugins[type].init) {
			this.plugins[type].init(pluginParam);
		}
		var pluginParamsDiv = $("#" + type + "Div .pluginParams");
		pluginParamsDiv.find("input[name=plugid]").val(pluginParam.name);
		pluginParamsDiv.find("button[name=save]").data("toObj", tro);
		pluginParamsDiv.show();
	},
	objRemovetr : function(obj) {
		var that = this;
		$.confirm({
			title : "提示",
			content : "确定要删除该配置吗？",
			onConfirm : function() {
				var reportType = dataManager.getChartType();
				var pluginsParams = that.typePluginsParams[reportType];
				if (pluginsParams == null) {
					pluginsParams = {};
				}
				var type = $("#pluginsDialog .plugDiv:visible").attr("id").replace(/Div$/, "");
				var plugins = pluginsParams[type];
				var tro = $(obj).parent().parent();
				for ( var k in plugins) {
					if (k == tro.data("pluginParam").name) {
						delete plugins[k];
						break;
					}
				}
				tro.remove();
			}
		});
	},
	saveParam : function(obj, type) {
		var pluginParam = this.plugins[type].getPluginParam();
		var pluginDiv = $("#" + type + "Div");
		pluginParam.name = pluginDiv.find("input[name=plugid]").val();
		if ($.trim(pluginParam.name) == "") {
			$.simpleAlert("[名称]不允许为空");
			return false;
		}
		var isOk = true;
		pluginDiv.find("tbody[name=content] tr").each(function() {
			if ($(obj).data("toObj") != null && $(obj).data("toObj").is($(this))) {
				// 编辑本身不判断重复
				return true;
			}
			if ($(this).find("td:first font").text() == pluginParam.name) {
				$.simpleAlert("[名称]不允许重复");
				isOk = false;
				return false;
			}
		});
		if (!isOk) {
			return false;
		}
		if ($(obj).data("toObj") != null) {
			// 如果是编辑状态
			var tro = $(obj).data("toObj");
			tro.data("pluginParam", pluginParam);
			tro.find("td:first font").text(pluginParam.name);
			tro.data("toObj", null);
			pluginDiv.find(".pluginParams").hide();
			return true;
		}
		// 新增状态
		var html = this.getTrHtml(pluginParam);
		var newNode = $(html).appendTo(pluginDiv.find("tbody[name=content]"));
		// 绑定事件
		var select2o = newNode.find("select[name=applyNode]");
		select2o.select2();
		// 赋值
		newNode.data("pluginParam", pluginParam);
		newNode.data("type", type);
		// 隐藏属性界面
		pluginDiv.find(".pluginParams").hide();
		return true;
	},
	plugins : {
		// 图形缩放组件开始
		dataZoom : {
			defualtVals : {
				dataZoom : {
					slider : false,
					inside : false
				}
			},
			init : function(data) {
				var pluginsDialog = $("#pluginsDialog");
				var dataZoomDiv = pluginsDialog.find("#dataZoomDiv");
				var dataZoom = this.dataDefault.getValue(data, "dataZoom");
				var dataZoomHtml = dataZoomDiv.find("#dataZoomSlider");
				var dataZoomInside = dataZoomDiv.find("#dataZoomInside");
				var sliderValue = dataZoom != null && dataZoom.slider;
				var insideValue = dataZoom != null && dataZoom.inside;
				initSwitch(dataZoomHtml, sliderValue, function() {
					var ptd = $("#dataZoomSliderParam");
					if ($(this).prop("checked")) {
						ptd.show();
					} else {
						ptd.hide();
					}
				});
				initSwitch(dataZoomInside, insideValue);
				if (dataZoom != null && dataZoom != "") {
					var ptd = $("#dataZoomSliderParam");
					if (dataZoomHtml.prop("checked")) {
						ptd.show();
					} else {
						ptd.hide();
					}
					dataZoomDiv.find("#width").val(this.dataDefault.getStrValue(dataZoom.width, "width"));
					dataZoomDiv.find("#height").val(this.dataDefault.getStrValue(dataZoom.height, "height"));
					dataZoomDiv.find("#left").val(this.dataDefault.getStrValue(dataZoom.left, "left"));
					dataZoomDiv.find("#top").val(this.dataDefault.getStrValue(dataZoom.top, "top"));
					dataZoomDiv.find("#bottom").val(this.dataDefault.getStrValue(dataZoom.bottom, "bottom"));
					dataZoomDiv.find("#right").val(this.dataDefault.getStrValue(dataZoom.right, "right"));
					dataZoomDiv.find("#dataZoomStart").val(this.dataDefault.getStrValue(dataZoom.start, "start"));
					dataZoomDiv.find("#dataZoomEnd").val(this.dataDefault.getStrValue(dataZoom.end, "end"));
				}
			},
			getPluginParam : function() {
				var pluginsDialog = $("#pluginsDialog");
				var dataZoomDiv = pluginsDialog.find("#dataZoomDiv");
				var dataZoomHtml = dataZoomDiv.find("#dataZoomSlider");
				var dataZoomInside = dataZoomDiv.find("#dataZoomInside");
				var values = {}
				if (dataZoomHtml.prop("checked")) {
					values.dataZoom = {
						slider : true,
						left : dataZoomDiv.find("#left").val(),
						top : dataZoomDiv.find("#top").val(),
						bottom : dataZoomDiv.find("#bottom").val(),
						right : dataZoomDiv.find("#right").val(),
						width : dataZoomDiv.find("#width").val(),
						height : dataZoomDiv.find("#height").val(),
						start : dataZoomDiv.find("#dataZoomStart").val(),
						end : dataZoomDiv.find("#dataZoomEnd").val()
					}
				}
				if (dataZoomInside.prop("checked")) {
					if (!values.dataZoom) {
						values.dataZoom = {};
					}
					values.dataZoom.inside = true;
				}
				return values;
			}
		},
		// 图形缩放组件结束

		// 视觉元素组件开始
		visualMap : {
			dataDefault : null, // 获取默认值对象
			defualtVals : {
				show : true,
				inRange : {},
				outOfRange : {}
			},
			init : function(data) {
				var pluginsDialog = $("#pluginsDialog");
				var plugDiv = pluginsDialog.find("#visualMapDiv");
				plugDiv.find("#itemWidth").val(this.dataDefault.getStrValue(data.itemWidth, "itemWidth"));
				plugDiv.find("#itemHeight").val(this.dataDefault.getStrValue(data.itemHeight, "itemHeight"));
				plugDiv.find("#left").val(this.dataDefault.getStrValue(data.left, "left"));
				plugDiv.find("#top").val(this.dataDefault.getStrValue(data.top, "top"));
				plugDiv.find("#bottom").val(this.dataDefault.getStrValue(data.bottom, "bottom"));
				plugDiv.find("#right").val(this.dataDefault.getStrValue(data.right, "right"));
				plugDiv.find("#min").val(this.dataDefault.getStrValue(data.min, "min"));
				plugDiv.find("#max").val(this.dataDefault.getStrValue(data.max, "max"));
				plugDiv.find("#dimension").val(this.dataDefault.getStrValue(data.dimension, "dimension"));
				var texts = this.dataDefault.getStrValue(data.text, "text");
				if (typeof texts == "Array") {
					texts = texts.join();
				}
				plugDiv.find("#text").val(texts);
				plugDiv.find("#show").check("option", "checked", !(data.show == null ? true : data.show));// 字面是 隐藏
				var that = this;
				var setValue = function setinoutParam(obj, dat) {
					obj.find("#color").val(that.dataDefault.getArrayStrValue(dat.color, "color"));
					obj.find("#colorAlpha").val(that.dataDefault.getArrayStrValue(dat.colorAlpha, "colorAlpha"));
					obj.find("#opacity").val(that.dataDefault.getArrayStrValue(dat.opacity, "opacity"));
					obj.find("#colorLightness").val(that.dataDefault.getArrayStrValue(dat.colorLightness, "colorLightness"));
					obj.find("#colorSaturation").val(that.dataDefault.getArrayStrValue(dat.colorSaturation, "colorSaturation"));
					obj.find("#colorHue").val(that.dataDefault.getArrayStrValue(dat.colorHue, "colorHue"));
				}
				setValue(plugDiv.find("#inRangeTb"), this.dataDefault.getValue(data, "inRange"));
				setValue(plugDiv.find("#outRangeTb"), this.dataDefault.getValue(data, "outOfRange"));
			},
			getPluginParam : function() {
				var pluginsDialog = $("#pluginsDialog");
				var plugDiv = pluginsDialog.find("#visualMapDiv");
				var that = this;
				var getValue = function getinoutParam(obj) {
					var value = that.dataDefault.setParam({
						setStrArrayValue : {
							color : obj.find("#color").val()
						},
						setNumArrayValue : {
							colorAlpha : obj.find("#colorAlpha").val(),
							opacity : obj.find("#opacity").val(),
							colorLightness : obj.find("#colorLightness").val(),
							colorSaturation : obj.find("#colorSaturation").val(),
							colorHue : obj.find("#colorHue").val()
						}
					});
					return value;
				}
				var values = that.dataDefault.setParam({
					setValue : {
						left : plugDiv.find("#left").val(),
						top : plugDiv.find("#top").val(),
						bottom : plugDiv.find("#bottom").val(),
						right : plugDiv.find("#right").val(),
						itemWidth : plugDiv.find("#itemWidth").val(),
						itemHeight : plugDiv.find("#itemHeight").val(),
						dimension : plugDiv.find("#dimension").val(),
						text : plugDiv.find("#text").val().split(","),
						show : !plugDiv.find("#show").prop("checked")
					// 字面是 隐藏
					},
					setNumValue : {
						min : plugDiv.find("#min").val(),
						max : plugDiv.find("#max").val()
					}
				});
				var valueIn = getValue(plugDiv.find("#inRangeTb"));
				var valueOut = getValue(plugDiv.find("#outRangeTb"));
				if (values == null) {
					values = {};
				}
				if (valueIn != null) {
					values.inRange = valueIn;
				}
				if (valueOut != null) {
					values.outOfRange = valueOut;
				}
				return values;
			}
		},
		// 视觉元素组件结束

		// 区域选择组件开始
		brush : {
			defualtVals : {

			},
			noSelect : true
		// 不需要node选择使用
		},
		// 区域选择组件结束

		// 原生图形元素组件开始
		graphic : {
			defualtVals : {

			},
			noSelect : true
		// 不需要node选择使用
		},
		// 原生图形元素组件结束

		// 时间线组件开始
		timeline : {
			defualtVals : {

			},
			noSelect : true
		// 不需要node选择使用

		}
	// 时间线组件结束
	}
}
