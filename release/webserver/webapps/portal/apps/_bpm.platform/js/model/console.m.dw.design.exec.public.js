const $doExec = parent.$doExec;
const DWSettingParams = $doExec("getSetting", null);
const currentViewConfig = (
	() => {
		for (let s of DWSettingParams.dataView) {
			if (s.id == dwViewId) {
				return s;
			}
		}
	})();
const defualtTitle = {
	TITLECOLUMN: "标题",
	TITLE: "标题",
	DATECOLUMN: "年-月-日",
	CONTENTCOLUMN: "内容",
	SUBCOLUMN: "注释",
}
$(() => {
	DWDesigner.ready();
	DWDesigner.listMode.htmlReady();
});
const DWDesigner = {
	ready() {
		$doExec("closeLoading");
		let layoutID = currentViewConfig.layout.classname;
		//处理数据源不存在情况
		if ((layoutID.endsWith("A") || layoutID.endsWith("B")) && currentViewConfig.datagrid.datasource == "") {
			$(window).off("resize.awsuiMessagePage");
			$("#firstmainid").html(`
<div class="awsui-message-page">
	<div class="content dwnodataSource">
		<span class="icon" message-type="no_content" style="height: 150px;width: 150px;"><img src="../commons/js/jquery/themes/default/ui/images/messagePage/no_content.png" style="height: 150px;width: 150px;"></span>
		<div class="title" style="width:100%;padding-left:0px;" id="titleDIV">
			暂未配置数据源
		</div>
		<div class="nodatadesc">当前暂未配置数据源，点击<span class="addDataSource" onclick="$doExec('openDataSource',{id:currentViewConfig.id})"><i class="awsui-iconfont">&#xe8b4;</i>添加</span></div>
	</div>
</div>
		`)
			$("#firstmainid").height("100%");
		}
	},
	rules: {
		clickRuleType: ["AWSUI.HTMLEditor", "AWSUI.LogoPhoto", "AWSUI.File", "AWSUI.XCode", "AWSUI.Button", "AWSUI.Slider"], //需要考虑自定义组件
		editRuleType: ["AWSUI.XCode", "AWSUI.Slider", "AWSUI.Button"], //需要考虑自定义组件
		showRuleType: ["AWSUI.HTMLEditor", "AWSUI.LogoPhoto", "AWSUI.File", "AWSUI.XCode", "AWSUI.Slider", "AWSUI.Button"], //需要考虑自定义组件
		specialType: ["_COSTTTIME", "_PRIORITY", "_REVOKE", "_PRESS", "_TRACK", "_ISUNDO", "_STATUS_IMG"],
	},
	listMode: {
		colDataMap: {},
		baseTemplate: null,
		htmlReady() {
			$("body").append(`
				<div id="dataModeBar" class="dataModeBar">
					<div name="btn" class="addRow" title="向下添加行"onclick="DWDesigner.listMode.addRow()"><i class="awsui-iconfont" >&#xe8b4;</i></div>
					<div name="btn" class="toUpRow"  title="上移"onclick="DWDesigner.listMode.moveRow(-1)"><i class="awsui-iconfont">&#xe70f;</i></div>
					<div name="btn" class="toDownRow"  title="下移"onclick="DWDesigner.listMode.moveRow(1)"><i class="awsui-iconfont">&#xe707;</i></div>
					<div name="btn" class="splitRow"  title="拆分为两列" onclick="DWDesigner.listMode.splitRow()"><i class="awsui-iconfont">&#xe8bd;</i></div>
					<div name="btn" class="closeRowBar"  title="关闭" onclick="DWDesigner.tool.openMenu.closeMenu()"><i class="awsui-iconfont">&#xec7b;</i></div>
				</div>
				`)
		},
		init() {
			if (window.DWdataList) {
				this.bindRowBtn();
				this.colDataMap = {};
				for (let colData of currentViewConfig.datagrid.column) {
					this.colDataMap[colData.field] = colData;
				}
				let that = this;
				this.styleObjMenuMap = {}; //清空，每次不能指定一个唯一id
				let count = $(".awsui-grid-list .awsui-grid-data:first [dataindx]").length;
				let menuDataMap = {};
				$(".awsui-grid-list .awsui-grid-column").each((k, row) => {
					let $row = $(row), colIndx = $row.attr("colindx");
					let $column = $row.attr("dataindx") == null ? $row.find("[dataindx]") : $row;
					$column.each((i, dom) => {
						let $dom = $(dom), dataIndx = $dom.attr("dataindx"), cellIndx = $dom.attr("cellindx");
						//if (that.colDataMap[dataIndx] != null) {
						let key = colIndx + "~" + cellIndx + "~" + k;
						let data = menuDataMap[key] != null ? menuDataMap[key] : (menuDataMap[key] = that.buildMenu(that.colDataMap[dataIndx], colIndx, cellIndx, count, $dom, dataIndx, k));
						settingVue.bindMenu($dom, {
							data: data,
							field: key,
							enter: () => {
								$(".awsui-grid-list .colMenuActive").removeClass("colMenuActive");
								$dom.addClass("colMenuActive");
							},
							leave: () => {
								//bindDom.find(".pq-td-div").removeClass("menuactive");
							}
						});
						//}
					});
				});
			}
		},
		buildName(value, dataIndx, rowData) {
			if (value == null) {
				let title = defualtTitle[dataIndx]
				return title;
			}
			return value;
		},
		templateHandle(template) {
			if (this.baseTemplate == null) {
				//第一次加载
				this.baseTemplate = template;
			}
			let count = template.split("awsui-grid-column").length - 1, no = 0;
			if (count == 1) {
				template = template.replace(/ isOnly/g, "");
			}
			if (count > 1) {
				template = template.replace(/ isFirst/g, "");
				template = template.replace(/ isLast/g, "");
			}
			return template.replace(/awsui\-grid\-column/g, (val) => {
				if (count == 1) {
					return val + " isOnly";
				}
				if (no == 0) {
					val += " isFirst";
				} else if (no + 1 == count) {
					val += " isLast";
				}
				no++;
				return val;
			});
		},
		bindRowBtn() {
			let that = this;
			$(".awsui-grid-data").each(function () {
				DWDesigner.tool.openMenu.init({
					target: $(this).find(".awsui-grid-column"),
					menu: $("#dataModeBar"),
					hoverExec: that.calcRowBtnOffset
				});
			});
		},
		calcRowBtnOffset($dom) {
			let showUp = true, showDown = true;
			if ($dom.hasClass("isOnly")) {
				showUp = false;
				showDown = false;
			}
			if ($dom.hasClass("isFirst")) {
				showUp = false;
			}
			if ($dom.hasClass("isLast")) {
				showDown = false;
			}
			if (showUp) {
				$("#dataModeBar .toUpRow").show();
			} else {
				$("#dataModeBar .toUpRow").hide();
			}
			if (showDown) {
				$("#dataModeBar .toDownRow").show();
			} else {
				$("#dataModeBar .toDownRow").hide();
			}
			if ($dom.find(".awsui-grid-left").length > 0 && $dom.find(".awsui-grid-right").length > 0) {
				$("#dataModeBar .splitRow").hide();
			} else {
				if ($dom.find(".awsui-grid-cell").length < 2) {
					$("#dataModeBar .splitRow").show();
				} else {
					$("#dataModeBar .splitRow").hide();
				}
			}
			let offset = $dom.offset();
			//中间
			$("#dataModeBar").css({
				top: offset.top + $dom.outerHeight() - 10,
				left: offset.left + ($dom.outerWidth() - $("#dataModeBar").outerWidth()) / 2
			});
			$("#dataModeBar").data("dom", $dom);
		},
		styleObjMenuMap: {},
		textAlign: {"left": "居左", "center": "居中", "right": "居右"},
		buildNoCol(dataIndx) {
			return {
				field: dataIndx
			}
		},
		buildMenu(col, colIndx, cellIndx, count, $dom, dataIndx, rowIndex) {
			let noCol = false;
			if (col == null) {
				col = this.buildNoCol(dataIndx);
				noCol = true;
			}
			let that = this, fields = [], chooseCol = {
				label: "取值字段",
				childrenAutoScroll: true,
				stext: col.field,
				children: fields
			};
			let list = [chooseCol], columnConfig = {};
			for (let column of currentViewConfig.datagrid.column) {
				if (column.field == dataIndx) {
					columnConfig = column;
				}
				if (column.ishidden) {
					continue;
				}
				fields.push({
					label: column.label,
					field: column.field,
					column,
					titleStyle: {"max-width": "213px", "margin-right": "2px"},
					checked: column.field == col.field,
					exec(clickData) {
						list.forEach((a) => {
							if (a.flag == "rule") {
								let rules = DWDesigner.rules;
								let columnConfig = clickData.column;
								a.children[0].hidden = rules.showRuleType.includes(columnConfig.boType) || rules.specialType.includes(columnConfig.field);
								a.children[1].hidden =
									rules.clickRuleType.includes(columnConfig.boType)   //特殊字段要隐藏
									|| (columnConfig.showrule.indexOf("\"uitype\":\"buttons\"") > -1) //显示规则有按钮
									|| rules.specialType.includes(columnConfig.field) // 特殊字段;
								a.hidden = a.children.filter(f => f.hidden == false).length == 0;
								return false;
							}
						});
						chooseCol.stext = clickData.field;
						that.setDataIndx(clickData.field, colIndx, cellIndx)
					}
				});
			}
			let menukey = colIndx + "-" + cellIndx;
			let styleObj = this.styleObjMenuMap[menukey] != null ? this.styleObjMenuMap[menukey] : (this.styleObjMenuMap[menukey] = this.customCls.getStyleByCls($dom));
			let menuSufkey = colIndx + "-" + cellIndx + "-suf";
			let suffixObj = this.styleObjMenuMap[menuSufkey];
			if (!suffixObj) {
				let $pre = $dom.find("[pre]"), $suf = $dom.find("[suf]");
				suffixObj = this.styleObjMenuMap[menuSufkey] = {
					pre: $pre.length == 0 ? "" : $pre.text(),
					suf: $suf.length == 0 ? "" : $suf.text(),
				};
			}
			let datagrid = currentViewConfig.datagrid;
			let dwViewId = currentViewConfig.viewId;
			let isEmpty = Object.keys(columnConfig).length == 0;
			let rules = DWDesigner.rules;
			let ruleChildren = [
				{
					label: "显示规则",
					hidden: isEmpty || rules.showRuleType.includes(columnConfig.boType) || rules.specialType.includes(columnConfig.field),
					stext: columnConfig.showrule === '' || columnConfig.showrule === undefined ? '' : '已配置',
					exec(val) {
						$doExec('openRuleConfig', {val, col, 'ruleType': 'showRule', datagrid, dwViewId});
					},
				},
				{
					label: "点击规则",
					hidden: isEmpty ||
						rules.clickRuleType.includes(columnConfig.boType)   //特殊字段要隐藏
						|| (columnConfig.showrule.indexOf("\"uitype\":\"buttons\"") > -1) //显示规则有按钮
						|| rules.specialType.includes(columnConfig.field) // 特殊字段
					,
					stext: columnConfig.colrefbehaviorid === '' || columnConfig.colrefbehaviorid === undefined ? '' : '已配置',
					exec(val) {
						$doExec('openRuleConfig', {val, col, 'ruleType': 'clickRule', datagrid, dwViewId});
					},
				},
			]
			// width: "134px"
			list = list.concat([
				{
					label: "样式",
					icon: "&#xe8bb;",
					children: this.getStyleMenu(styleObj, $dom, colIndx, cellIndx)
				},
				{
					topLine: true,
					label: "规则",
					flag: "rule",
					hidden: ruleChildren.filter(f => f.hidden == false).length == 0,
					childrenNoIcon: true, //不显示图标
					icon: "&#xe605;",
					hidden: noCol,
					children: ruleChildren
				},
				{
					topLine: true,
					label: "追加字段",
					hidden: noCol,
					exec() {
						that.appendCol($dom, colIndx, cellIndx);
					},
				}]);
			let presuf = {
				topLine: true,
				label: "前缀",
				maxLength: 256,
				buttonEdit: {
					icon: "&#xe78f;",
					exec: () => {
						$doExec("openAtSuffix", (val) => {
							presuf.value = val;
							that.addSuffix(val, "pre", $dom, colIndx, cellIndx);
						}, presuf);
					}
				},
				editType: "showTitle",
				value: suffixObj.pre,
				update(obj) {
					that.addSuffix(obj.value, "pre", $dom, colIndx, cellIndx);
				},
				editable: true,
			}
			let suf =
				{
					label: "后缀",
					editType: "showTitle",
					value: suffixObj.suf,
					maxLength: 256,
					buttonEdit: {
						icon: "&#xe78f;",
						exec: () => {
							$doExec("openAtSuffix", (val) => {
								suf.value = val;
								that.addSuffix(val, "suf", $dom, colIndx, cellIndx);
							}, suf);
						}
					},
					update(obj) {
						that.addSuffix(obj.value, "suf", $dom, colIndx, cellIndx);
					},
					editable: true,
				}
			list.push({
				label: "其他",
				topLine: true,
				hidden: noCol,
				children: [
					presuf,
					suf,
					{
						label: "模糊查询",
						checked: col.isfilter,
						hidden: col.handleType == 2 || col.handleType == 3 || col.datatype != "TEXT",
						checkGroup: "mhcx",
						multiple: true,
						exec(val, b) {
							col.isfilter = val.checked;
							settingVue.saveData();
						},
					}]
			});
			if (count > 1) {
				list.push({
					topLine: noCol,
					label: "删除",
					icon: "&#xe626;",
					iconStyle: {color: "red"},
					style: {color: "red"},
					exec() {
						that.deleteCell(colIndx, cellIndx)
					},
				});
			}
			DWDesigner.tool.generMenuId({children: list}, col.field + "~" + colIndx + "~" + cellIndx + "~" + rowIndex);
			return list;
		},
		getStyleMenu(styleObj, $dom, colIndx, cellIndx) {
			let that = this;
			let menu = [
				{
					label: "居左",
					checked: styleObj["text-align"] == "left",
					checkGroup: "dq",
					multiple: false,
					exec(val) {
						DWDesigner.listMode.customCls.setCls({
							"text-align": "left",
						}, $dom, colIndx, cellIndx);
					}
				},
				{
					label: "居中",
					checked: styleObj["text-align"] == "center",
					checkGroup: "dq",
					multiple: false,
					exec(val) {
						DWDesigner.listMode.customCls.setCls({
							"text-align": "center",
						}, $dom, colIndx, cellIndx);
					}
				},
				{
					label: "居右",
					checked: styleObj["text-align"] == "right",
					checkGroup: "dq",
					multiple: false,
					exec(val) {
						DWDesigner.listMode.customCls.setCls({
							"text-align": "right",
						}, $dom, colIndx, cellIndx);
					}
				},
			];
			menu = menu.concat([
				{
					label: "字段宽度",
					topLine: true,
					update(val, numStrVal) {
						if (numStrVal == null || numStrVal == "" || numStrVal + "" == "NaN") {
							DWDesigner.listMode.customCls.setCls("width", $dom, colIndx, cellIndx, true);
							delete styleObj["width"];
							return;
						}
						let unit = DWDesigner.listMode.customCls.tool.getSizeUnit(val);
						val = val.replace(unit, "");
						if (val == null || val == "") {
							return;
						}
						if (unit != "%" && unit != "px") {
							unit = "px";
						}
						val += unit;
						if (styleObj["width"] != val) { //逻辑特殊，只能在此判断是否更改
							DWDesigner.listMode.customCls.setCls({
								"width": val
							}, $dom, colIndx, cellIndx);
							styleObj["width"] = val
						}
					},
					type: "inputNumber",
					inputNumber: {
						value: styleObj["width"],
						options: [
							{value: "px"},
							{value: "%"},
						],
						max: 2000,
						min: 10,
						uplength: 1,
					},
				},
				{
					label: "字体大小",
					update(val, numStrVal) {
						if (numStrVal == null || numStrVal == "" || numStrVal + "" == "NaN") {
							DWDesigner.listMode.customCls.setCls("font-size", $dom, colIndx, cellIndx, true);
							delete styleObj["font-size"];
							return;
						}
						let unit = DWDesigner.listMode.customCls.tool.getSizeUnit(val);
						val = val.replace(unit, "");
						if (val == null || val == "") {
							return;
						}
						if (unit != "%" && unit != "px") {
							unit = "px";
						}
						val += unit;
						if (styleObj["font-size"] != val) { //逻辑特殊，只能在此判断是否更改
							DWDesigner.listMode.customCls.setCls({
								"font-size": val
							}, $dom, colIndx, cellIndx);
							styleObj["font-size"] = val
						}
					},
					type: "inputNumber",
					inputNumber: {
						value: isNaN(parseInt(styleObj["font-size"], 10)) ? "" : parseInt(styleObj["font-size"], 10),
						options: [
							{value: "px"}
						],
						max: 30,
						min: 12,
						uplength: 1,
					},
				}]);
			menu = menu.concat([{
				label: "字体颜色",
				update(val) {
					DWDesigner.listMode.customCls.setCls({
						"color": val
					}, $dom, colIndx, cellIndx);
					styleObj["color"] = val;
				},
				type: "colorPicker",
				colorPicker: {
					value: styleObj["color"],
				},
			},
				{
					label: "背景颜色",
					update(val) {
						DWDesigner.listMode.customCls.setCls({
							"background-color": val
						}, $dom, colIndx, cellIndx);
					},
					type: "colorPicker",
					colorPicker: {
						value: styleObj["background-color"],
					},
				},
				{
					label: "加粗",
					checked: styleObj["font-weight"] == "bold",
					checkGroup: "jc",
					multiple: true,
					exec(val) {
						if (val.checked) {
							DWDesigner.listMode.customCls.setCls({
								"font-weight": "bold",
							}, $dom, colIndx, cellIndx);
						} else {
							DWDesigner.listMode.customCls.setCls("font-weight", $dom, colIndx, cellIndx, true);
						}
					}
				},
				{
					label: "斜体",
					checked: styleObj["font-style"] == "italic",
					checkGroup: "jc",
					multiple: true,
					exec(val) {
						if (val.checked) {
							DWDesigner.listMode.customCls.setCls({
								"font-style": "italic",
							}, $dom, colIndx, cellIndx);
						} else {
							DWDesigner.listMode.customCls.setCls("font-style", $dom, colIndx, cellIndx, true);
						}
					}
				},
				{
					label: "下滑线",
					checked: styleObj["text-decoration"] == "underline",
					checkGroup: "jc",
					multiple: true,
					exec(val) {
						if (val.checked) {
							DWDesigner.listMode.customCls.setCls({
								"text-decoration": "underline",
							}, $dom, colIndx, cellIndx);
						} else {
							DWDesigner.listMode.customCls.setCls("text-decoration", $dom, colIndx, cellIndx, true);
						}
					}
				},
			])
			return menu;
		},
		setDataIndx(field, colIndx, cellIndx) {
			let $row = $("#dataModeBar").data("dom");
			let $template = $(this.baseTemplate);
			let $column = $template.find(".awsui-grid-column").eq(colIndx);
			let $dataCell = $column.attr("dataindx") == null ? $column.find("[dataindx]").eq(cellIndx) : $column;
			let preHtml = $dataCell.find("[pre]").length == 0 ? "" : $dataCell.find("[pre]")[0].outerHTML;
			let sufHtml = $dataCell.find("[suf]").length == 0 ? "" : $dataCell.find("[suf]")[0].outerHTML;
			$dataCell.attr("dataindx", field).html(preHtml + "[#" + field + "]" + sufHtml);
			this.reSetTemplate($template.get(0).outerHTML);
			DWDesigner.tool.openMenu.closeMenu();
		},
		addRow(colIndx) {
			let $row = $("#dataModeBar").data("dom");
			let colindex = $row.attr("colindx");
			let $template = $(this.baseTemplate);
			let $column = $template.find(".awsui-grid-column").eq(colindex);
			let dataIndx = null;
			if ($column.attr("dataindx") == null) {
				dataIndx = $column.find("[dataindx]").attr("dataindx");
			} else {
				dataIndx = $column.attr("dataindx");
			}
			$("<div class='awsui-grid-column'><div class='awsui-grid-cell  awsui-grid-ellipsis'><div   dataindx='" + dataIndx + "'>[#" + dataIndx + "]</div></div></div>").insertAfter($column);
			this.reSetTemplate($template.get(0).outerHTML);
			DWDesigner.tool.openMenu.closeMenu();
		},
		moveRow(upOrDown) { //1向下,-1向上
			let $row = $("#dataModeBar").data("dom");
			let colindex = $row.attr("colindx");
			let $template = $(this.baseTemplate);
			let $column = $template.find(".awsui-grid-column").eq(colindex);
			let $column2 = $template.find(".awsui-grid-column").eq(parseInt(colindex, 10) + upOrDown);
			if (upOrDown == -1) {
				$column.insertBefore($column2);
			} else {
				$column.insertAfter($column2);
			}
			this.reSetTemplate($template.get(0).outerHTML);
			DWDesigner.tool.openMenu.closeMenu();
		},
		reSetTemplate(template, noRefreshData, noSave) {
			this.baseTemplate = template;
			DWdataList.dataModel.template = this.templateHandle(this.baseTemplate);
			if (!noRefreshData) {
				DWdataList.dataModel.refreshData();
			}
			let dataParams = JSON.parse(unescape(currentViewConfig.dataParams))
			dataParams["dataMode"][isMobile ? "mobile" : "pc"] ["template"] = template;
			currentViewConfig.dataParams = escape(JSON.stringify(dataParams));
			if (!noSave) {
				settingVue.saveData();
			}
		},
		reSetStyleName($dom) {
			let execList = [];
			if ($dom.attr("dataindx") != null) {
				execList.push($dom);
			}
			$dom.find("[dataindx]").each(function () {
				execList.push($(this));
			})
			if (execList.length > 0) {
				let clsParams = this.customCls.tool.parseStyle($("#DW_List_Custom_Cls").html());
				let doSet = (cls, clsAllName) => {
					if (cls == "") {
						return 0;
					}
					let key = "";
					for (let k in clsParams) {
						if (k.indexOf(cls) > -1) {
							key = k;
							break;
						}
					}
					if (clsAllName != key) {
						clsParams[clsAllName] = clsParams[key];
						delete clsParams[key];
						return 1
					}
					return 1;
				}
				let isSave = 0;
				for (let item of execList) {
					isSave += doSet(this.customCls.tool.getCustomClsName(item.prop("className")), "." + this.customCls.tool.getClsArrayByClsStr(item.prop("className")).join("."));
				}
				if (isSave > 0) {
					let newStyleHtml = this.customCls.tool.generatingHtmlByStyle(clsParams);
					$("#DW_List_Custom_Cls").html(newStyleHtml);
					this.saveStyleHtml(newStyleHtml);
				}
			}
		},
		addSuffix(text, type, $dom, colIndx, cellIndx) {
			let isPre = type == "pre";
			let $template = $(this.baseTemplate);
			let $column = $template.find(".awsui-grid-column").eq(colIndx);
			let $datacell = null, dataindx = null;
			if ($column.attr("dataindx") == null) {
				$datacell = $column.find("[dataindx]").eq(cellIndx);
			} else {
				$datacell = $column;
			}
			let $suffix = $datacell.find("[" + type + "]");
			if ($suffix.length == 0) {
				if (isPre) {
					$datacell.html("<span class=\"awsui-grid-suffix\" pre>" + text + "</span>" + $datacell.html());
				} else {
					$datacell.html($datacell.html() + "<span  class=\"awsui-grid-suffix\" suf>" + text + "</span>");
				}
			} else {
				if (text == "") {
					$suffix.remove();
				} else {
					$suffix.text(text);
				}
			}
			this.reSetTemplate($template.get(0).outerHTML);
		},
		splitRow() {
			let $row = $("#dataModeBar").data("dom");
			let colindex = $row.attr("colindx");
			let $template = $(this.baseTemplate);
			let $column = $template.find(".awsui-grid-column").eq(colindex);
			let dataindx = null, customCls = "", $datacell = null, outerHtml = null, oldAllClassName = "";
			if ($column.attr("dataindx") == null) {
				$column.find("[dataindx]").removeClass("awsui-grid-left").removeClass("awsui-grid-right");
				$datacell = $column.find("[dataindx]").eq(0);
				customCls = this.customCls.tool.getCustomClsName($datacell.prop("className"));
				outerHtml = $datacell[0].outerHTML;
				dataindx = $datacell.attr("dataindx");
			} else {
				$datacell = $column;
				customCls = this.customCls.tool.getCustomClsName($datacell.prop("className"));
				$datacell.removeClass(customCls);
				dataindx = $datacell.attr("dataindx");
				outerHtml = "<div dataindx='" + dataindx + "' class='" + customCls + "'>[#" + dataindx + "]</div>";
			}
			$column.html("<div class='awsui-grid-cell awsui-grid-left awsui-grid-ellipsis'>" + outerHtml + "</div><div class='awsui-grid-cell awsui-grid-right awsui-grid-ellipsis' ><div dataindx='" + dataindx + "'>[#" + dataindx + "]</div></div>");
			$column.removeAttr("dataindx");
			//调用resetCls方法重新设置样式
			this.reSetStyleName($column);
			this.reSetTemplate($template.get(0).outerHTML);
			DWDesigner.tool.openMenu.closeMenu();
		},
		appendCol($dom, colIndx, cellIndx) {
			let $template = $(this.baseTemplate);
			let $column = $template.find(".awsui-grid-column").eq(colIndx);
			let $datacell = null, dataindx = null, leftRightType = "", customCls;
			if ($column.attr("dataindx") == null) {
				$datacell = $column.find("[dataindx]").eq(cellIndx);
				$datacell.addClass("aws-grid-series-cell ");
				leftRightType = $datacell.hasClass("awsui-grid-left") ? "awsui-grid-left" : ($datacell.hasClass("awsui-grid-right") ? "awsui-grid-right" : "");
				if (leftRightType != "") {
					//有 awsui-grid-left 和 aws-grid-right时
					$datacell.removeClass(leftRightType);
					let $col = $("<div class='" + leftRightType + " aws-grid-cell'>" + $datacell[0].outerHTML + $datacell[0].outerHTML + "</div>");
					let $datacellParent = $datacell.parent();
					$datacell.remove();
					$datacellParent.append($col);
					this.reSetStyleName($col);
				} else {
					//无 awsui-grid-left 和 aws-grid-right时
					$($datacell[0].outerHTML).insertAfter($datacell);
				}
				DWDesigner.tool.openMenu.closeMenu();
			} else {
				//特殊单列
				$datacell = $column;
				customCls = this.customCls.tool.getCustomClsName($datacell.prop("className"));
				$datacell.removeClass(customCls);
				dataindx = $datacell.attr("dataindx");
				$datacell.removeAttr("dataindx");
				let getOuterHtml = isCls => "<div dataindx='" + dataindx + "' class='aws-grid-series-cell  " + isCls ? customCls : "" + "'>[#" + dataindx + "]</div>";
				let $Dom = $("<div class='awsui-grid-cell awsui-grid-ellipsis' >" + getOuterHtml(true) + getOuterHtml(false) + "</div>");
				this.reSetStyleName($Dom);
				$column.html($Dom);
			}
			this.reSetTemplate($template.get(0).outerHTML);
			settingVue.nextTransmit.closePop++;
			DWDesigner.tool.openMenu.closeMenu();
		},
		deleteCell(colIndx, cellIndx) {
			settingVue.nextTransmit.closePop++;
			DWDesigner.tool.confirm({
				title: "提示",
				content: "确定要删除吗？",
				onConfirm: () => {
					let $row = $("#dataModeBar").data("dom");
					let $template = $(this.baseTemplate);
					let $column = $template.find(".awsui-grid-column").eq(colIndx);
					if ($column.attr("dataindx") == null) {
						//删除子元素
						let $delCell = $column.find("[dataindx]").eq(cellIndx);
						let $delCellParent = $delCell.parent();
						$delCell.remove();
						if ($delCellParent.find("[dataindx]").length == 0) {
							//该层级没有子元素，删除该层级
							$delCellParent.remove();
						}
						let $dataCell = $column.find("[dataindx]")
						if ($dataCell.length == 0) {
							//该层级没有子元素，删除该层级
							$column.remove();
						} else if ($dataCell.length == 1) {
							//仅一个子元素，恢复样式
							$dataCell.removeClass("aws-grid-series-cell ").removeClass("awsui-grid-left").removeClass("awsui-grid-right");
							$dataCell.parent().removeClass("aws-grid-series-cell ").removeClass("awsui-grid-left").removeClass("awsui-grid-right");
							this.reSetStyleName($dataCell);
						} else {
							$column.find(".aws-grid-cell").each(function () {
								let $cell_dataCell = $(this).find("[dataindx]");
								if ($cell_dataCell.length == 0) {
									//该层级没有子元素，删除该层级
									$(this).remove();
								} else if ($cell_dataCell.length == 1) {
									$cell_dataCell.removeClass("aws-grid-series-cell ");
								}
							});
							$dataCell.removeClass("awsui-grid-left").removeClass("awsui-grid-right");
							//调用resetCls方法重新设置样式
							this.reSetStyleName($column);
							//$dataCell.css("width","");
						}
					} else {
						//字段元素是本身，直接删除
						$column.remove();
					}
					this.reSetTemplate($template.get(0).outerHTML);
					DWDesigner.tool.openMenu.closeMenu();
					//清除失冗余样式表
					this.customCls.clearUnuseCls();
				}
			});
		},
		saveStyleHtml(styleHtml) {
			let dataParams = JSON.parse(unescape(currentViewConfig.dataParams))
			dataParams["dataMode"][isMobile ? "mobile" : "pc"] ["style"] = styleHtml;
			currentViewConfig.dataParams = escape(JSON.stringify(dataParams));
			settingVue.saveData();
		}
	},
	tool: {
		message(msg, type, delay, obj) {
			delay = delay == null ? 2000 : delay;
			$doExec("$message", {
				type: type == "ok" ? "success" : type, //success/warning/info/error
				message: msg,
				showClose: type == "error",
				duration: type == "error" ? 0 : delay,
				onClose: () => {
				}
			});
			if (obj != null && obj.callback) {
				obj.callback();
			}
		},
		confirm(obj) {
			$doExec("$confirm", obj.content, obj.title, {
				confirmButtonText: '确定',
				cancelButtonText: '取消',
				type: obj.type ? obj.type : "warning",
				confirmButtonClass: "awsui-button",
				cancelButtonClass: "awsui-button",
			}).then(() => {
				if (obj.onConfirm) {
					obj.onConfirm();
				}
			}).catch(() => {
				if (obj.cancel) {
					obj.cancel();
				}
			});
		},
		deleteItem(array, equalFunc, isOne) {
			let removeObjs = [];
			for (let i = 0, size_i = array.length; i < size_i; i++) {
				let v = array[i];
				if (equalFunc(v, i)) {
					removeObjs.push(v);
					array.splice(i, 1);
					i--;
					size_i--;
					if (isOne) {
						break;
					}
				}
			}
			return removeObjs;
		}
		,
		_buildIndex(baseId, ...args) {
			let id = baseId;
			if (args != null) {
				for (let a of args) {
					if (a != "") {
						id += "~" + a;
					}
				}
			}
			return id;
		}
		,
		generMenuId(item, baseId, i) {
			i = i == null ? "" : i;
			baseId = this._buildIndex(baseId, i);
			item.id = baseId;
			if (item.children) {
				let m = 1;
				for (let k of item.children) {
					this.generMenuId(k, baseId, m);
					m++;
				}
			}
		}
		,
		findViewConfig() {
			for (let s of DWSettingParams.dataView) {
				if (s.id == dwViewId) {
					return s;
				}
			}
		}
		,
		buildSearchObj(obj) {
			let types = DWDesigner.searcher.positionType;
			for (let type of types) {
				if (obj.scope.startsWith(type[0] + ":")) {
					return {
						type: type[0],
						config: JSON.parse(obj.scope.replace(type[0] + ":", ""))
					}
				}
			}
		},
		openMenu: {
			init(opt) {
				let $target = opt.target;
				let $menu = this.$menu = opt.menu;
				let that = this;
				$target.each((i, dom) => {
					let $dom = $(dom);
					$dom.attr("colIndx", i);
					let $columns = $dom.attr("dataindx") == null ? $dom.find("[dataindx]") : $dom;
					$columns.each((j, cell) => {
						$(cell).attr("cellIndx", j);
					});
					$dom.off("click.openMenu").on("click.openMenu", function (e) {
						that.openMenu($menu, $(this));
						opt.hoverExec($(this));
					});
				})
				// $target.off("mouseenter.openMenu").on("mouseenter.openMenu", function(e) {
				// 	if(settingVue.keepPopClose){
				// 		that.openMenu($menu);
				// 		opt.hoverExec($(this));
				// 	}
				// }).off("mouseleave.openMenu").on("mouseleave.openMenu", function(e) {
				// 	that.closeMenu($menu,true);
				// });
			},
			openMenu($menu, $target) {
				$menu.css("visibility", "visible");
				settingVue.keepPopClose = true;
				settingVue.nextTransmit.closePop++;
				$(".openMenu-keepOpen").removeClass("openMenu-keepOpen");
				$(".awsui-grid-list").addClass("allowHoverRow");
				$target.addClass("openMenu-keepOpen");
			},
			closeMenu($menu, noClose) {
				$menu = $menu == null ? this.$menu : $menu;
				$menu.css("visibility", "hidden");
				settingVue.keepPopClose = noClose == null ? false : noClose;
				$(".openMenu-keepOpen").removeClass("openMenu-keepOpen");
				$(".awsui-grid-list").removeClass("allowHoverRow");
			}
		}
	},
}
DWDesigner.listMode.customCls = {
	clsPrefix: "DW-CU-",
	getStyleByCls($dom, isDefalut) {
		let customCls = this.tool.getCustomClsName($dom.prop("className"));
		let defaultStyle = {
			"background-color": "",
			"color": "",
			"font-size": "",
			"font-weight": "",
			"width": "",
			"text-align": "",
		}
		if (customCls == null || customCls == "") {
			return isDefalut === false ? {} : defaultStyle;
		}
		let clsParams = this.tool.parseStyle($("#DW_List_Custom_Cls").html());
		let styleParams = clsParams[this.tool.findStyleKey(clsParams, customCls)];
		return isDefalut === false ? styleParams : Object.assign(defaultStyle, styleParams);
	},
	setCls(obj, $dom, colIndx, cellIndx, isDel) {
		let oldStyle = this.getStyleByCls($dom, false);
		oldStyle = oldStyle ? oldStyle : {};
		let newStyle = oldStyle;
		if (isDel) {
			delete oldStyle[obj]
		} else {
			newStyle = Object.assign(oldStyle, obj);
		}
		let $template = $(DWDesigner.listMode.baseTemplate);
		let $column = $template.find(".awsui-grid-column").eq(colIndx);
		let $dataIndxs = null;
		if ($column.attr("dataindx") == null) {
			$dataIndxs = $column.find("[dataindx]");
		} else {
			$dataIndxs = $column;
		}
		let cls = $dataIndxs.eq(cellIndx).prop("className");
		let classStr = "", create = true;
		if (cls != null && cls != "") {
			classStr = "." + this.tool.getClsArrayByClsStr(cls).join(".");
			if (classStr.indexOf(this.clsPrefix) > -1) {
				create = false;
			}
		}
		let clsParams = this.tool.parseStyle($("#DW_List_Custom_Cls").html());
		if (create) {
			let newClass = this.clsPrefix + this.tool.generatingUniqueKey();
			clsParams[classStr + "." + newClass] = newStyle;
			//模板更改
			$dataIndxs.eq(cellIndx).addClass(newClass);
			DWDesigner.listMode.reSetTemplate($template.get(0).outerHTML, true, true);
			$(".awsui-grid-column[colindx=" + colIndx + "]").each((i, dom) => {
				if ($(dom).attr("dataindx") == null) {
					$(dom).find("[cellindx=" + cellIndx + "]").addClass(newClass)
				} else {
					$(dom).addClass(newClass)
				}
			})
		} else {
			clsParams[classStr] = newStyle;
		}
		let styleHtml = this.tool.generatingHtmlByStyle(clsParams);
		//cls刷新
		$("#DW_List_Custom_Cls").html(styleHtml);
		//cls存储
		DWDesigner.listMode.saveStyleHtml(styleHtml);
	},
	clearUnuseCls() {
		//仅清理冗余数据
		setTimeout(() => {
			let willDel = []
			let clsParams = this.tool.parseStyle($("#DW_List_Custom_Cls").html());
			for (let name in clsParams) {
				let arrs = name.split(".")
				for (let arr of arrs) {
					if (arr.indexOf(this.clsPrefix) > -1 && DWDesigner.listMode.baseTemplate.indexOf(arr) == -1) {
						willDel.push(name);
					}
				}
			}
			for (let del of willDel) {
				delete clsParams[del];
			}
			let styleHtml = this.tool.generatingHtmlByStyle(clsParams);
			//cls刷新
			$("#DW_List_Custom_Cls").html(styleHtml);
			//cls存储
			DWDesigner.listMode.saveStyleHtml(styleHtml);
		}, 2000)
	},
	tool: {
		getCustomClsName(cls) {
			if (cls != null) {
				let clsarray = cls.split(" ");
				for (let i = 0, size_i = clsarray.length; i < size_i; i++) {
					let x = clsarray[i];
					if (x.indexOf(DWDesigner.listMode.customCls.clsPrefix) == 0) {
						return x;
					}
				}
			}
			return "";
		},
		getClsArrayByClsStr(cls) {
			let classArray = [];
			let clsarray = cls.split(" ");
			for (let i = 0, size_i = clsarray.length; i < size_i; i++) {
				let x = clsarray[i];
				if (x != "") {
					classArray.push(x);
				}
			}
			return classArray;
		},
		deleteAttr: function (param, attr) {
			if (param[attr]) {
				delete param[attr];
			}
		},
		getSizeUnit(val) {
			if (/^[\d\.]+$/g.test(val) || val == null || val == "") {
				return "px";
			}
			return val.replace(/[\d\.]+/g, "");
		},
		defaultPX: function (val) {
			if (/^[\d\.]+$/g.test(val)) {
				return val + "px";
			}
		},
		parseStyle: function (styleHtml) {
			var styleParams = {};
			//解析style
			var mode = styleHtml.split("}");
			for (var i = 0, size_i = mode.length; i < size_i; i++) {
				var x = mode[i];
				var xs = x.split("{");
				if (xs.length == 2) {
					styleParams[$.trim(xs[0])] = this.parseCssBlockStyle(xs[1]);
				}
			}
			return styleParams;
		},
		parseCssBlockStyle: function (cssBlock) {
			var styleObj = {};
			var styleArr = cssBlock.split(";");
			for (var j = 0, size_j = styleArr.length; j < size_j; j++) {
				var s = styleArr[j].split(":");
				if (s.length == 2) {
					styleObj[$.trim(s[0])] = $.trim(s[1]);
				}
			}
			return styleObj;
		},
		findStyleKey: function (styleParams, style) {
			for (var k in styleParams) {
				if (k.indexOf(style) > -1) {
					return k;
				}
			}
		},
		generatingCssByStyle: function (cssParams, placeholder) {
			var html = [];
			for (var i in cssParams) {
				html.push(placeholder + i + " : " + cssParams[i] + ";\n");
			}
			return html.join("");
		},
		generatingHtmlByStyle: function (styleParams) {
			var html = [];
			for (var k in styleParams) {
				html.push(k + "{\n");
				html.push(this.generatingCssByStyle(styleParams[k], "\t"));
				html.push("}\n");
			}
			return html.join("");
		},
		generatingUniqueKey: function () {
			return (new Date()).getTime();
		}
	}
}
