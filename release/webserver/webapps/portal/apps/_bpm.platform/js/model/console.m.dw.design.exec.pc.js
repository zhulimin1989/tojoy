//import listMode from "./console.m.dw.design.exec.listMode.js"
$(() => {
	$("#grid_custom_set_tdwdm span").off("click").removeAttr("onclick");
	DWDesigner.init();
	$(window).on("click", () => {
		$doExec("closeSomething");
	})
	if (window.noColumnShow) {
		$("#searchertoolbar").remove()
	}
});
Object.assign(DWDesigner, {
	init() {
		this.tree.initReady();
		if (window.DWdataList) {
			this.toolbar.init();
		}
	},
	vueMounted() {
		this.tree.init();
		this.searcher.init();
	},
	refreshGrid() {
		this.grid.init();
	},
	resize() {
		this.toolbar.calcToolbarPos();
	},
	maskExec() {
		$("#firstmainid").css("overflow", "hidden");
	},
	grid: {
		menuList: [],
		gridInstance: null,
		init() {
			this.headBindMenu();
			this.appendPageSize();
			$("#grid_custom_set_tdwdm span").removeAttr("onclick").css("cursor", "default");
		},
		headBindMenu() {
			let gridInstance = $grid.awsGrid("getInstance").grid;
			this.gridInstance = gridInstance;
			let that = this;
			if (typeof settingVue == "undefined") {
				return;
			}
			for (let colData of currentViewConfig.datagrid.column) {
				let colIndex = gridInstance.colIndxs[colData.field];
				if (colIndex != null) {
					let bindDom = gridInstance.getCellHeader({dataIndx: colData.field});
					if (bindDom == null) {
						continue;
					}
					let data = this.buildMenu(colData, currentViewConfig.datagrid, colIndex);
					settingVue.bindMenu(bindDom, {
						data: data,
						field: colData.field,
						enter: () => {
							that.closeActiveMenu();
							bindDom.find(".pq-td-div").addClass("menuactive");
						},
						leave: () => {
							//bindDom.find(".pq-td-div").removeClass("menuactive");
						}
					});
					this.menuList.push(data);
				}
			}
		},
		appendPageSize() {
			if ($("#pageSizeOption").length == 0) {
				let sizes = [5, 10, 15, 20, 30, 50, 100, 200];
				let optionStr = "";
				let configSize = currentViewConfig.datagrid.pagesize == 0 ? 15 : currentViewConfig.datagrid.pagesize;
				if (!sizes.includes(configSize)) {
					sizes.push(configSize);
				}
				for (let size of sizes) {
					optionStr += `<option value="${size}" ${size == configSize ? "selected" : ""}>每页${size}条</option>`;
				}
				let pageSizeOption =
					`<div id="pageSizeOption" style="height:24px;display: inline-block;margin-left:5px;">
						<select style="width:100px;">${optionStr}</select>
					</div>`;
				let $footer = $(".aws-grid-bottom.ui-widget-header.ui-corner-bottom .aws-grid-footer.pq-pager");
				$footer.prepend(pageSizeOption);
				$footer.css({
					"display": "flex",
					"align-items": "center"
				});
				$("#pageSizeOption select").select2();
				$("#pageSizeOption select").on("change", (event) => {
					let size = parseInt($(event.currentTarget).val());
					currentViewConfig.datagrid.pagesize = size;
					settingVue.saveData(null, {
						saveCallback: () => {
							$grid.awsGrid("option", "pageModel.rPP", size);
							$grid.awsGrid("option", "pageModel.curPage", 1);
							$grid.awsGrid("refreshDataAndView");
						}
					});
				});
				$("#pageSizeOption .select2-selection.select2-selection--single").css("height", 24);
				$("#pageSizeOption .select2-selection__arrow").css("height", 23);
			}
		},
		closeActiveMenu() {
			this.gridInstance.$header.find(".pq-td-div.menuactive").removeClass("menuactive")
		},
		saveResize(field, width) {
			for (let c of currentViewConfig.datagrid.column) {
				if (c.field == field) {
					c.width = width;
					break;
				}
			}
			settingVue.saveData();
		},
		canDrag(col) {
			return col.dataIndx != "$fx1";
		},
		canDragTo($td, obj) {
			if ($td.hasClass("dw-check-header")) {
				obj.hideArrows();
				// if (that.$toolbar.hasClass("pq-drop-hover")) {
				// 	self.updateDragHelper(true)
				// } else {
				obj.dropPending = true;
				obj.updateDragHelper()
				// }
				return false;
			}
			obj.dropPending = false;
			return true;
		},
		dragmove($td) {
			settingVue.keepPopClose = true;
			settingVue.closePop++;
		},
		dragend(obj) {
			if (obj.insertCol == null) {
				return;
			}
			let cols = currentViewConfig.datagrid.column;
			let dropIndex = -1, insertIndex = -1;
			cols.forEach((k, v) => {
				if (obj.dropCol.dataIndx == k.field) {
					dropIndex = v;
					return false;
				}
			});
			let c = cols.splice(dropIndex, 1)[0];
			cols.forEach((k, v) => {
				if (obj.insertCol.dataIndx == k.field) {
					insertIndex = v;
					return false;
				}
			});
			cols.splice(insertIndex, 0, c);
			cols.forEach((k, v) => {
				k.orderindex = v;
			});
			settingVue.keepPopClose = false;
			//	this.headBindMenu();
			settingVue.saveData();
		},
		setSort(val, b, col, type) {
			let no = settingVue.findMenuNoByName(b.menuList[1], "sort");
			if (val.checked) {
				b.menuList[0][type == "asc" ? 1 : 0].checked = false;
				col.sort = type;
				b.menuList[1][no].stext = type == "asc" ? "升序" : "降序";
			} else {
				col.sort = "";
				b.menuList[1][no].stext = "";
			}
			settingVue.saveData();
		},
		deleteColumn(clickData) {
			let label = "", id = clickData.id.split("~")[0];
			currentViewConfig.datagrid.column.forEach((item, i) => {
				if (id == item.field) {
					label = item.label;
				}
			});
			settingVue.nextTransmit.closePop++;
			DWDesigner.tool.confirm({
				title: "提示",
				content: "确定要删除吗？",
				onConfirm: function () {
					DWDesigner.grid._deleteColById(currentViewConfig.datagrid.column, id);
					settingVue.saveData({}, {
						saveCallback() {
							DWDesigner.grid.deleteGridColumn(clickData.id.split("~")[0]);
							// $doExec("refreshView", {
							// 	type : "pc",
							// 	viewId : currentViewConfig.id
							// })
						}
					});
				}
			});
		},
		deleteGridColumn(field) {
			for (let c of $grid.awsGrid("option").colModel) {
				if (c.dataIndx == field) {
					c.hidden = true;
				}
			}
			// $grid.awsGrid("refresh");
			settingVue.nextTransmit.closePop++;
			// this.headBindMenu();
		},
		_deleteColById(col, field) {
			let newCol = [];
			col.forEach((item, i) => {
				if (field == item.field) {
					col.splice(i, 1);
				}
			});
		},
		buildMenu(col, datagrid, num) {
			if (typeof settingVue == "undefined") {
				return;
			}
			//
			let rules = DWDesigner.rules;
			let ruleChildren = [
				{
					label: "显示规则",
					hidden: rules.showRuleType.includes(col.boType) || rules.specialType.includes(col.field),
					stext: col.showrule === '' || col.showrule === undefined ? '' : '已配置',
					exec(val) {
						$doExec('openRuleConfig', {val, col, 'ruleType': 'showRule', datagrid, dwViewId});
					}
				},
				{
					label: "修改规则",
					hidden: rules.editRuleType.includes(col.boType) || col.handleType != 0,
					stext: col.upshowrule === '' || col.upshowrule === undefined ? '' : '已配置',
					exec(val) {
						$doExec('openRuleConfig', {val, col, 'ruleType': 'modifyRule', datagrid, dwViewId});
					},
				},
				{
					label: "点击规则",
					hidden:
						rules.clickRuleType.includes(col.boType)   //特殊字段要隐藏
						|| (col.upshowrule !== '' && col.upshowrule !== undefined && col.upshowrule.indexOf("\"type\":\"rd\"") == -1) //修改规则配置了，点击规则要隐藏
						|| (col.showrule.indexOf("\"uitype\":\"buttons\"") > -1) //显示规则有按钮
						|| rules.specialType.includes(col.field) // 特殊字段
					,
					stext: col.colrefbehaviorid === '' || col.colrefbehaviorid === undefined ? '' : '已配置',
					exec(val) {
						$doExec('openRuleConfig', {val, col, 'ruleType': 'clickRule', datagrid, dwViewId});
					},
				},
			];
			let list = [
				{
					label: col.label,
					icon: "&#xe636;",
					placeholder: "请输入名称",
					required: true, //必填后增加括号
					requiredName: "列名称",
					update: settingVue.updateColLabel,
					checkGroup: "d",
					editable: true,
				},
				{
					label: "样式",
					childrenNoIcon: true, //不显示图标
					icon: "&#xe8bb;",
					children: [
						{
							label: "居左",
							checked: col.align == "left",
							checkGroup: "kk",
							multiple: false,
							exec() {
								col.align = "left";
								settingVue.saveData();
							},
						},
						{
							label: "居中",
							checked: col.align == "center",
							checkGroup: "kk",
							multiple: false,
							exec() {
								col.align = "center";
								settingVue.saveData();
							},
						},
						{
							label: "居右",
							checked: col.align == "right",
							checkGroup: "kk",
							multiple: false,
							exec() {
								col.align = "right";
								settingVue.saveData();
							},
						},
						{
							label: "字体大小",
							update(val) {
								if (val.indexOf("undefined") > -1) {
									debugger;
								}
								col.fontsize = val;
								settingVue.saveData();
							},
							type: "inputNumber",
							inputNumber: {
								value: col.fontsize,
								options: [
									{value: "px"}
								],
								max: 30,
								min: 12,
								uplength: 1,
							},
						},
						{
							label: "字体颜色",
							update(val) {
								col.fontcolor = val;
								settingVue.saveData();
							},
							type: "colorPicker",
							colorPicker: {
								value: col.fontcolor,
							},
						},
						{
							label: "背景颜色",
							update(val) {
								col.bgcolor = val;
								settingVue.saveData();
							},
							type: "colorPicker",
							colorPicker: {
								value: col.bgcolor,
							},
						},
					],
				},
				{
					topLine: true,
					label: "规则",
					hidden: ruleChildren.filter(f => f.hidden == false).length == 0,
					childrenNoIcon: true, //不显示图标
					icon: "&#xe8d4;",
					children: ruleChildren,
				},
				{
					topLine: true,
					label: "冻结到当前列",
					checkGroup: "ug",
					icon: "&#xe7b3;",
					name: "freezeCols",
					checked: datagrid.freezeCols == num,
					multiple: true,
					exec(val) {
						let no = settingVue.findMenuNoByName(DWDesigner.grid.menuList[0], "freezeCols");
						DWDesigner.grid.menuList.forEach((k, v) => {
							if (k[no].id != val.id || !val.checked) {
								k[no].checked = false;
							}
						})
						datagrid.freezeCols = val.checked ? num : 0;
						settingVue.saveData();
					},
				}, {
					label: "排序",
					name: "sort",
					hidden: col.handleType == 2 || col.handleType == 3 || (currentViewConfig.datagrid.orderList != null && currentViewConfig.datagrid.orderList.length > 0),
					icon: "&#xe7aa;",
					stext: col.sort == "" || col.sort == null ? "" : (col.sort == "asc" ? "升序" : "降序"),
					children: [
						{
							label: "升序",
							checked: col.sort == "asc",
							multiple: true,
							exec(val, b) {
								DWDesigner.grid.setSort(val, b, col, "asc");
							},
						}, {
							label: "降序",
							checked: col.sort == "desc",
							multiple: true,
							exec(val, b) {
								DWDesigner.grid.setSort(val, b, col, "desc");
							},
						}]
				},
				{
					label: "隐藏",
					checked: col.ishidden,
					multiple: true,
					checkGroup: "yc",
					exec(val) {
						// let r = confirm("确定要隐藏，此操作会刷新预览界面？");
						// if(r){
						col.ishidden = val.checked;
						col.isusedvalue = val.checked;
						settingVue.saveData({}, {
							saveCallback() {
								DWDesigner.grid.deleteGridColumn(val.id.split("~")[0]);
								// $doExec("refreshView", {
								// 	type: "pc",
								// 	viewId: currentViewConfig.id
								// })
							}
						});
						settingVue.toClose++;
						// }
					},
				}];
			list.push({
				label: "其他",
				childrenNoIcon: true, //不显示图标
				children: [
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
					}, {
						label: "表头排序",
						checked: col.tableheadsort,
						checkGroup: "btpx",
						multiple: true,
						exec(val, b) {
							col.tableheadsort = val.checked;
							settingVue.saveData();
						},
					}, {
						label: "合计",
						checkGroup: "hj",
						hidden: col.datatype != "NUMBER",
						checked: col.count == true,
						multiple: true,
						exec(val) {
							col.count = val.checked;
							settingVue.saveData();
						},
					}, {
						label: "导出",
						checked: col.export,
						hidden: col.handleType == 2 || col.handleType == 3,
						checkGroup: "dc",
						multiple: true,
						exec(val, b) {
							col.export = val.checked;
							settingVue.saveData();
						},
					}]
			});
			let ac = {
				topLine: true,
				label: "访问权限",
				stext: col.hasAc ? "部分人员可见" : "全员可见",
				icon: "&#xe659;",
				exec(val) {
					let field = val.id.split("~")[0], id = "", needChangeState = [];
					currentViewConfig.datagrid.column.forEach((item, i) => {
						if (field == item.field) {
							needChangeState.push(item);
							id = item.id;
							return false;
						}
					});
					settingVue.openAC({id, stextChange: ac, needChangeState});
				}
			}
			list.push(ac);
			if (col.field != "_ID" && col.field != "_BINDID" && col.field != currentViewConfig.datagrid.identifier) {
				list.push({
					label: "删除",
					hidden: true, //暂时屏蔽
					icon: "&#xe626;",
					iconStyle: {color: "red"},
					style: {color: "red"},
					exec: this.deleteColumn,
				});
			}
			DWDesigner.tool.generMenuId({children: list}, col.field);
			return list;
		},
		resizeDWGrid() {
			var toolbarDiv = $("div.ui-grid-toolbar.pq-toolbar");
			var toolbarDivHeight = 58;
			var bnds = $("button[name=DW_toobar_searcher]");
			var $dwStbDiv = $("#dw_stb_div");
			if (bnds.length == 0 && !$dwStbDiv.hasClass("designEdit")) {
				toolbarDivHeight = 44;
			} else {
				toolbarDivHeight = 66;
			}
			// if ($("#select_workflow:visible").length > 0 || toolbarDiv.find("#scroll button").length > 0 || toolbarDiv.find("> button").length > 0) {
			toolbarDiv.css({
				height: toolbarDivHeight
			});
			// }
			//$(".aws-grid-cont").height($(".aws-grid-cont").height() - 28);
			//resizeDwGrid();
		}
	},
	toolbar: {
		btnLabel: {
			"refresh": "刷新",
			"save": "保存",
			"print": "打印",
			"new": "新建",
			"delete": "删除",
			"exportDWData": "数据导出",
			"importDWData": "数据导入",
			"batchPrintQrDataLink": "批量打印二维码",
			"batchPrintFormTpl": "批量打印",
			"separator": "分隔符",
			"searcher": "筛选"
		},
		addBtn: ["new", "save", "delete", "refresh", "importDWData", "batchPrintFormTpl", "batchPrintQrDataLink", "separator", "searcher"],
		init() {
			if (DW_isShowFormPrint != "true") {
				this.addBtn.forEach((v, i) => {
					if (v == "batchPrintFormTpl") {
						this.addBtn.splice(i, 1);
					}
				})
			}
			this.buildBtnLabel();
			let uitoolbar = $(".ui-grid-toolbar.pq-toolbar");
			let children = uitoolbar.children();
			uitoolbar.append("<div id='console-setting-toolbar-div'><div id='console-setting-toolbar'></div></div>");
			if (!window.DWdataList) {
				$("#console-setting-toolbar").append(children);
			}
			$("#console-setting-toolbar-div").append($("#console-setting-toolbar-btn"));
			let buttonContent = window.DWdataList ? uitoolbar : $("#scroll");
			let buttons = buttonContent.children();
			buttonContent.append("<div id='execToolbar'></div>");
			$("#execToolbar").append(window.DWdataList ? children : buttons);
			buttonContent.append($("#designerToolbar"));
			if (window.DWdataList) {
				$("#console-setting-toolbar").append($("#execToolbar"));
				$("#console-setting-toolbar").append($("#designerToolbar"));
			}
			$("#console-setting-toolbar").append($("#designerToolbarIcon")); //右侧菜单
			this.bindEdit();
			DWDesigner.groupSearch.init();//因为都是toolbar中的dom
		},
		buildBtnLabel() {
			for (let u of DWSettingParams.userextendbutton) {
				this.btnLabel[u.id] = u.label;
			}
		},
		calcToolbarPos() {
			let $dom = $("#console-setting-toolbar-div");
			let width = $dom[0].offsetWidth;
			let dom = $("#console-setting-toolbar-btn")[0];
			let domHeight = dom.offsetHeight;
			let domWidth = dom.offsetWidth;
			settingVue.toolbarBottomBtnStyle.bottom = 0 - domHeight / 2 + "px";
			settingVue.toolbarBottomBtnStyle.left = width / 2 - domWidth / 2 + "px";
			//	settingVue.$forceUpdate();
		},
		enterEdit() {
			$("#toolDiv").css("width", "calc(100% - 169px)")
			DWDesigner.maskExec();
			//进入编辑时，初始化参数
			this.buildMenu();
			this.buildRMenu();
			this.willDeleteBtnrefbuttonid = {};
			this.willEditbtn = {};
			if (!$doExec("getSetting").hasStart) {
				setTimeout(() => {
					$("#enterEditNewBtn").tooltip({
						delay: 2000,
						bgcolor: 'rgb(0, 0, 0)',
						color: "#fff",
						position: 'top',
						text: "未配置启动权限",
						id: "newAddNoStartTip"
					});
				}, 100)
			}
		},
		bindEdit() {
			let that = this;
			let $dom = $("#console-setting-toolbar-div");
			$dom.off("mouseenter.vue").on("mouseenter.vue", function () {
				if (settingVue.enterEdit) {
					return;
				}
				$(this).addClass("designEdit")
				settingVue.editType = "toolbar";
				settingVue.enterEdit = false;
				setTimeout(() => {
					that.calcToolbarPos();
				}, 1);
			});
			$dom.off("mouseleave.vue").on("mouseleave.vue", function () {
				if (settingVue.enterEdit) {
					return;
				}
				$(this).removeClass("designEdit")
				settingVue.editType = "";
			});
		},
		startSetObj: {},
		buildSubMenu(btn) {
			let deleteBtnConfig = {
				topLine: true,
				label: "删除",
				icon: "&#xe626;",
				iconStyle: {color: "red"},
				style: {color: "red"},
				exec: this.deleteBtn,
			};
			let acSet = {
				label: "访问权限",
				icon: "&#xe659;",
				stext: btn.hasAc ? "部分人员可见" : "全员可见",
				needChangeState: () => {
					return [btn, currentViewConfig.toolbar.button.find(value => value.id == btn.id)];
				},
				exec: settingVue.openAC
			}
			if (btn.refbuttonid == "separator") {
				return [deleteBtnConfig];
			}
			if (btn.refbuttonid == "print" || btn.refbuttonid == "exportDWData") { //打印导出不支持移动端，只通过点击设置显示及不显示
				// if (type != "showAdd") { //右侧图标按钮删除时 ,不进行配置
				// }
				return [acSet];
			}
			let children = [], that = this;
			if (btn.refbuttonid == "new") {
				// children.push({
				// 	label: "增、删权限",
				// 	exec(clickData) {
				// 		// $doExec("openImport", {
				// 		// 	config: bConfig,
				// 		// });
				// 	}
				// });
			}
			if (btn.refbuttonid == "importDWData") {
				let btnConfig = btn.config;
				let menuBtnConfig = {
					label: "配置",
					///icon: "&#xe784;",
					stext: btnConfig !== undefined && btnConfig !== "" && JSON.parse(btnConfig).length > 0 ? '已配置' : "",
					exec(clickData) {
						$doExec("openImport", {
							config: btn,
							dwViewId,
							callbackObj: {
								ok: () => {
									menuBtnConfig.stext = '已配置';
								}
							}
						});
					}
				}
				children.push(menuBtnConfig);
			}
			if (btn.refbuttonid == "batchPrintQrDataLink") {
				var btnConfig = btn.config;
				children.push({
					label: "配置",
					///icon: "&#xe784;",
					stext: btnConfig !== undefined && btnConfig !== "" && JSON.parse(btnConfig).length > 0 ? '已配置' : "",
					exec(clickData) {
						$doExec("openBatchPrintQrDataLink", {
							config: btn,
							dwViewId,
							cb: (val) => {
								btn.config = val;
							}
						});
					}
				});
			}
			if (btn.refbuttonid.length > 30) {
				children.push({
					label: "字体颜色",
					update(val) {
						btn.fontColor = val;
					},
					type: "colorPicker",
					colorPicker: {
						value: btn.fontColor,
					},
				});
				children.push({
					label: "背景颜色",
					update(val) {
						btn.bgColor = val;
					},
					type: "colorPicker",
					colorPicker: {
						value: btn.bgColor,
					},
				});
			}
			let showMenu;
			let selectToShow = {
				label: "选中显示",
				checked: btn.selectShow,
				hidden: window.$grid == null || btn.refbuttonid == "importDWData" || btn.refbuttonid == "batchPrintQrDataLink" || btn.refbuttonid == "batchPrintFormTpl",
				multiple: true,
				checkGroup: "xzss",
				exec(val) {
					if (val.checked) {
						btn.isshow = false;
						showMenu.children[0].checked = false;
					}
					btn.selectShow = val.checked;
				},
			};
			showMenu = {
				label: "显示",
				id: "xs11",
				childrenNoIcon: true, //不显示图标
				children: [
					{
						label: "PC端",
						checked: btn.isshow,
						id: "PCShow",
						icon: "&#xe6ec;",
						checkGroup: "xs",
						multiple: true,
						exec: (val) => {
							if (val.checked) {
								selectToShow.checked = false;
								btn.selectShow = false;
							}
							btn.isshow = val.checked;
						},
					},
				],
			};
			showMenu.children.push({
				label: "移动端",
				hidden: btn.refbuttonid == "importDWData" || btn.refbuttonid == "batchPrintQrDataLink" || btn.refbuttonid == "batchPrintFormTpl",
				checked: btn.mobileShow,
				id: "mobileShow",
				checkGroup: "xs",
				icon: "&#xe644;",
				multiple: true,
				exec: (val) => {
					btn.mobileShow = val.checked;
				},
			});
			children.push(showMenu);
			// else {
			// 	if (type != "showAdd") { //右侧图标按钮删除时 ,不进行配置
			// 		let showMenu = {
			// 			label: "PC显示",
			// 			checked: btn.isshow,
			// 			id: "PCShow",
			// 			icon: "&#xe6ec;",
			// 			checkGroup: "xs",
			// 			multiple: true,
			// 			exec: (val) => {
			// 				btn.isshow = val.checked;
			// 			},
			// 		};
			// 		children.push(showMenu);
			// 	}
			// }
			if ((btn.refbuttonid.length > 30 || btn.refbuttonid == "delete")) { //前提pc显示，自定义按钮或删除按钮有此选项
				children.push(selectToShow);
			}
			if (btn.refbuttonid.length > 30) {
				children.push({
					label: "配置",
					btn: btn,
					exec: clickData => {
						$doExec("openBtnRule", {
							btn: clickData.btn,
							willEditbtn: this.willEditbtn,
							callbackObj: {
								ok: (btnBehavior) => {
									this.btnLabel[btnBehavior.id] = btnBehavior.label;
									//放在事件缓存
									this.willEditbtn[btnBehavior.id] = btnBehavior;
									this.buildMenu();
								}
							}
						});
					}
				});
			}
			if (btn.refbuttonid == "new" || btn.refbuttonid == "delete") {
				let processDefIds = $doExec("getSetingParam").processDefIds;
				acSet.exec = null;
				if (engineType == "1") {
					acSet.processDefId = processDefIds[0][0];
					acSet.label = "增/删权限"
				} else {
					acSet.label = "启动权限"
					if (processDefIds.length > 1) {
						acSet.childrenAutoScroll = true;
						acSet.childrenNoIcon = true;
						acSet.children = [];
						for (let process of processDefIds) {
							acSet.children.push({
								label: process[1],
								processDefId: process[0],
								exec(val) {
									$doExec("openCreateSercurity", {
										data: val,
										title: val.label
									})
								}
							})
						}
					} else {
						acSet.processDefId = processDefIds[0][0];
					}
				}
				acSet.stext = $doExec("getSetting").hasStart ? "已授权" : "未授权";
				DWDesigner.toolbar.startSetObj[btn.refbuttonid] = acSet;
				parent.refreshStartSecurityAfter = (rows) => {
					DWDesigner.toolbar.startSetObj["new"].stext = DWDesigner.toolbar.startSetObj["delete"].stext = rows.length > 0 ? "已授权" : "未授权";
					$doExec("getSetting").hasStart = rows.length > 0;
				}
				acSet.exec = (val) => {
					$doExec("openCreateSercurity", {
						data: val,
						title: engineType == "1" ? "增/删" : "启动"
					})
				}
			}
			children.push(acSet);
			// if (type == "showAdd") { //右侧图标按钮删除时显示添加
			// 	children.push({
			// 		topLine: true,
			// 		label: "添加",
			// 		icon: "&#xe623;",
			// 		iconStyle: {color: "#3380e6"},
			// 		style: {color: "#3380e6"},
			// 		exec(val) {
			// 			that.doAddBtn({id: btn.refbuttonid});
			// 		}
			// 	});
			// }
			children.push(deleteBtnConfig);
			return children;
		},
		findBtnMenu(id) {
			id = id.split("~")[0];
			for (let m of settingVue.toolbar.menuList) {
				if (m.id == id) {
					return m;
				}
			}
			for (let m of settingVue.toolbarRightBtn.menuList) {
				if (m.id == id) {
					return m;
				}
			}
		},
		findBtnObj(id) {
			id = id.split("~")[0];
			for (let m of currentViewConfig.toolbar.button) {
				if (m.id == id) {
					return m;
				}
			}
		},
		willDeleteBtnrefbuttonid: {},
		willEditbtn: {},
		deleteBtn(data) {
			let menu = DWDesigner.toolbar.findBtnMenu(data.id);
			settingVue.toClose++;
			DWDesigner.tool.confirm({
				title: "提示",
				content: "确定要删除吗？",
				onConfirm: function () {
					settingVue.toolbarCopy.button.forEach((v, i) => {
						if (v.id == menu.id) {
							settingVue.toolbarCopy.button.splice(i, 1);
							return false;
						}
					});
					settingVue.toolbar.menuList.forEach((v, i) => {
						if (v.id == menu.id) {
							settingVue.toolbar.menuList.splice(i, 1);
							return false;
						}
					});
					//重新build
					if (menu.refbuttonid == "exportDWData" || menu.refbuttonid == "print") {
						DWDesigner.toolbar.buildRMenu();
					} else {
						DWDesigner.toolbar.buildMenu();
					}
					//即将要删除的事件
					if (menu.refbuttonid.length > 30) {
						this.willDeleteBtnrefbuttonid[menu.refbuttonid] = true;
						delete this.willEditbtn[menu.refbuttonid]; //从更改记录中删除
					}
				}
			});
		},
		saveData() {
			settingVue.toolbarCopy.button.forEach((n, v) => {
				n.orderindex = v;
			})
			currentViewConfig.toolbar = settingVue.toolbarCopy;
			//删除或修改事件
			DWSettingParams.userextendbutton.forEach((btnBehavior, i) => {
				if (this.willDeleteBtnrefbuttonid[btnBehavior.id]) {
					//删除
					DWSettingParams.userextendbutton.splice(i, 1);
				}
				if (this.willEditbtn[btnBehavior.id]) { //如果存在则为编辑
					Object.assign(btnBehavior, this.willEditbtn[btnBehavior.id]);
					// eventcall:"teset()"
					// eventscript:"function  teset()%7B%0A   %0A%7D"
					// label:"烦烦烦方法"
					delete this.willEditbtn[btnBehavior.id];
				}
			});
			for (let newBtn in this.willEditbtn) { //新增
				DWSettingParams.userextendbutton.push(this.willEditbtn[newBtn]);
			}
			//删除事件
			DWSettingParams.userextendbutton = DWSettingParams.userextendbutton.filter((a) => {
				return !this.willDeleteBtnrefbuttonid[a.id]
			});
			settingVue.saveData({}, {
				saveCallback() {
					DWDesigner.tool.message("保存成功", "ok", 2000, {
						mode: true,
						callback() {
							settingVue.reloadHTML();
						}
					})
				}
			})
		},
		sort(event) {
			if (event.oldIndex == event.newIndex) {
				return;
			}
			let copyBtns = settingVue.toolbarCopy.button;
			//先把save拿出来
			let saveBtn = null, otherUnSortBtns = [];  //save，print非单记录布局时不显示出来，其他的可能有导出（仅显示在右侧图标形式）
			//真实位置ID
			const ids = settingVue.toolbar.menuList.map(k => k.id);
			const oldTempList = [];
			copyBtns = copyBtns.filter((n, i) => {
				if (currentViewConfig.layout.classname != "com.actionsoft.bpms.dw.exec.layout.LayoutC") {
					if (n.refbuttonid == "save") {
						saveBtn = n;
						return false;
						//copyBtns.splice(v, 1);
					}
					if (n.refbuttonid == "print") {
						otherUnSortBtns.push(n);
						return false;
						//copyBtns.splice(v, 1);
					}
				}
				if (n.refbuttonid == "exportDWData") {
					//copyBtns.splice(v, 1);
					otherUnSortBtns.push(n);
					return false;
				}
				return true;
			});
			copyBtns.forEach((n, i) => {
				if (ids.includes(n.id)) {
					oldTempList.push({
						id: n.id,
						i
					});
				}
			})
			let reallyNewIndexId = oldTempList[event.newIndex].i
				, reallyOldIndex = oldTempList[event.oldIndex].i;
			let oldBtn = copyBtns[reallyOldIndex];
			copyBtns.splice(reallyOldIndex, 1);
			copyBtns.splice(reallyNewIndexId, 0, oldBtn);
			if (saveBtn) {
				//直接加到头位，其他低几率情况不考虑，
				copyBtns.splice(0, 0, saveBtn);
			}
			copyBtns = copyBtns.concat(otherUnSortBtns); //其他按钮一律放最后
			settingVue.toolbarCopy.button = copyBtns;
		},
		buildRMenu() {
			let sorted = ["exportDWData", "print"], items = {};
			let toolbarRList = settingVue.toolbarRightBtn.menuList = [];
			let build = (btn) => {
				let item = {
					icon: btn.refbuttonid == "exportDWData" ? "&#58963;" : "&#xe7b1;",
					refbuttonid: btn.refbuttonid,
					children: this.buildSubMenu(btn),
					create: btn.create, //删除的
					label: this.btnLabel[btn.refbuttonid],
					btn,
				};
				DWDesigner.tool.generMenuId(item, btn.id);
				if (btn.create || !btn.isshow) {
					setTimeout(() => {
						item.childrenTemp = item.children; //不显示菜单
						delete item.children;
					}, 1)
				}
				return item;
			}
			//排序，导出，打印，暂时不支持排序
			for (let btn of settingVue.toolbarCopy.button) {
				if (btn.refbuttonid == "exportDWData" || btn.refbuttonid == "print") {
					items[btn.refbuttonid] = build(btn);
				}
			}
			//排序方案
			toolbarRList.push({
				icon: "&#xe7aa;",
				id: "sortedid",
				refbuttonid: "sorted",
				btn: {isshow: true},
				create: currentViewConfig.datagrid.orderList == null || currentViewConfig.datagrid.orderList.length == 0,
				label: "排序方案",
			});
			for (let s of sorted) {
				if (items[s] == null) {
					toolbarRList.push(build({
						refbuttonid: s,
						create: true,
						isshow: true,
						id: settingVue.toolCustom.uuid()
					}));
				} else {
					toolbarRList.push(items[s]);
				}
			}
		},
		buildMenu() {
			let toolbarList = settingVue.toolbar.menuList = [];
			for (let btn of settingVue.toolbarCopy.button) {
				if (btn.refbuttonid == "exportDWData" || btn.refbuttonid == "print") {
					continue;
				}
				if (btn.refbuttonid == "save" && currentViewConfig.layout.classname != "com.actionsoft.bpms.dw.exec.layout.LayoutC") {
					continue;
				}
				if (currentViewConfig.datagrid.datasource.indexOf("sql:") > -1) {
					if (["new", "delete", "importDWData"].includes(btn.refbuttonid)) {
						continue;
					}
				}
				let item = {
					isActive: false,
					icon: "",
					btn,
					cls: btn.cls,
					refbuttonid: btn.refbuttonid,
					children: this.buildSubMenu(btn),
					disableStyle: !btn.isShow && !btn.mobileShow,
					id: btn.id,
					label: this.btnLabel[btn.refbuttonid],
				};
				DWDesigner.tool.generMenuId(item, btn.id);
				toolbarList.push(item);
			}
			toolbarList.push(this.buildAddBtn())
		},
		buildAddBtn() {
			let addItems = [], that = this;
			for (let refbuttonid of this.addBtn) {
				if (refbuttonid == "separator") {
					continue;
				}
				if (refbuttonid == "save" && currentViewConfig.layout.classname != "com.actionsoft.bpms.dw.exec.layout.LayoutC") {
					continue;
				}
				if (currentViewConfig.datagrid.datasource.indexOf("sql:") > -1) {
					if (["new", "delete", "importDWData"].includes(refbuttonid)) {
						continue;
					}
				}
				let find = false;
				for (let b of settingVue.toolbar.menuList) {
					if (b.refbuttonid == refbuttonid) {
						find = true;
						break;
					}
				}
				if (!find) {
					addItems.push({
						label: this.btnLabel[refbuttonid],
						id: refbuttonid,
						exec(val) {
							that.doAddBtn(val);
						}
					});
				}
			}
			addItems.push({
				id: settingVue.toolCustom.uuid(),
				label: "按钮",
				exec(val) {
					val.id = settingVue.toolCustom.uuid();
					that.doAddBtn(val);
				}
			});
			addItems.push({
				label: "分隔符",
				id: "separator",
				exec(val) {
					that.doAddBtn(val);
				}
			});
			return {
				isActive: false,
				id: "addbtn1212",
				childrenNoIcon: true, //不显示图标
				label: "添加",
				close: false,
				children: addItems,
				drag: false, //不能拖动
				fixed: "last", //固定最后一位，不排序
				editable: false,
				exec(item, param) {
					//that.openAdd();
				},
			};
		},
		doAddBtn(val) {
			let baseNewBtn = {
				cls: "",
				event: "",
				id: settingVue.toolCustom.uuid(),
				isshow: true,
				mobileShow: false,
				orderindex: -1,
				refbuttonid: val.id,
				security: "",
				selectShow: val.id == "delete",
			};
			if (val.id.length < 30) {
				settingVue.toolbarCopy.button.push(baseNewBtn);
				if (val.id == "exportDWData" || val.id == "print") {
					this.buildRMenu();
				} else {
					this.buildMenu();
				}
			} else {
				$doExec("openBtnRule", {
					btn: baseNewBtn,
					willEditbtn: this.willEditbtn,
					callbackObj: {
						ok: (btnBehavior) => {
							settingVue.toolbarCopy.button.push(baseNewBtn);
							this.btnLabel[btnBehavior.id] = btnBehavior.label;
							//放在事件缓存
							this.willEditbtn[btnBehavior.id] = btnBehavior;
							this.buildMenu();
						}
					}
				});
			}
			settingVue.toClose++;
		},
		findBtnConfig(viewConfig, id) {
			for (let b of viewConfig.toolbar.button) {
				if (b.id == id) {
					return b;
				}
			}
		}
	},
	searcher: {
		relationType: {"OR": "或者", "AND": "并且"},
		compareType: [
			['=', "等于", "TEXT,DATE,NUMBER"],
			['!=', "不等于", "TEXT,DATE,NUMBER"],
			['<', "小于", "DATE,NUMBER"],
			['>', "大于", "DATE,NUMBER"],
			['<=', "小于等于", "DATE,NUMBER"],
			['>=', "大于等于", "DATE,NUMBER"],
			['like', "包含" + '(' + "模糊匹配" + ')', "TEXT"],
			['not like', "不包含" + '(' + "模糊匹配" + ')', "TEXT"],
			['isNull', "为空", "TEXT"],
			['isNotNull', "不为空", "TEXT"],
			['right_like', "左包含" + '(' + "以开头" + ')', "TEXT"],
			['left_like', "右包含" + '(' + "以结尾" + ')', "TEXT"],
		],
		uiType: [
			{"id": "文本", "label": "文本", "config": false},
			{"id": "日期", "label": "日期", "config": false},
			{"id": "日期时间", "label": "日期时间", "config": false},
			{"id": "时间", "label": "时间", "config": false},
			{"id": "列表", "label": "列表"},
			{"id": "复选组", "label": "复选组"},
			{"id": "范围", "label": "范围"},
			{"id": "级联", "label": "级联"},
			{"id": "地址簿", "label": "地址簿"},
			{"id": "数据字典", "label": "数据字典"},
			{"id": "树形数据字典", "label": "树形数据字典"}
		],
		positionType: [["fixed", "固定值"], ["scope", "范围值"], ["sql", "常规SQL"], ["treesql", "树形SQL"]],
		init() {
			let $search = $("#searchertoolbar");
			$search.append($("#console-setting-searcher-btn"));
			$search.append($("#designerSearcher"));
			this.bindEdit();
		},
		calcPos() {
			let width = $("#searchertoolbar")[0].offsetWidth;
			let dom = $("#console-setting-searcher-btn")[0];
			let domHeight = dom.offsetHeight;
			let domWidth = dom.offsetWidth;
			settingVue.searcherBottomBtnStyle.bottom = 0 - domHeight / 2 + "px";
			settingVue.searcherBottomBtnStyle.left = width / 2 - domWidth / 2 + "px";
			//	settingVue.$forceUpdate();
		},
		enterEdit() {
			DWDesigner.maskExec();
			$("#searchertoolbar").addClass("designEdit");
			$(".searcherTile,.sfdiv").hide();
			//进入编辑时，初始化参数
			this.buildMenu();
		},
		bindEdit() {
			let that = this, $dom = $("#searchertoolbar");
			$dom.off("mouseenter.vue").on("mouseenter.vue", function () {
				if (settingVue.enterEdit) {
					return;
				}
				$(this).addClass("designEdit");
				settingVue.editType = "searcher";
				settingVue.enterEdit = false;
				setTimeout(() => {
					that.calcPos();
				}, 1);
			});
			$dom.off("mouseleave.vue").on("mouseleave.vue", function () {
				if (settingVue.enterEdit) {
					return;
				}
				$(this).removeClass("designEdit");
				settingVue.editType = "";
			});
		},
		addLikeCond() {
			let firstCol = {};
			for (let c of currentViewConfig.datagrid.column) {
				if (c.handleType == 0) {
					firstCol = c;
					break;
				}
			}
			settingVue.searcherCopy.likecondition.push({
				comparetype: "=",
				event: "",
				extend1: "",
				field: firstCol.field,
				id: settingVue.toolCustom.uuid(),
				label: firstCol.label,
				orderindex: settingVue.searcherCopy.likecondition.length,
				relationship: "",
				required: false,
				security: "",
				uicomponent: firstCol.datatype == "DATE" ? "日期" : "文本",
				uidefault: "",
				uiname: firstCol.datatype,
				uiref: "",
			});
			this.buildMenu();
		},
		doAddCond(items) {
			this.addRangeCon(items[0].label, items);
		},
		changeDefaultIndex: 0,
		addRangeCon(groupName, items, deleteCB) {
			let defaultCol = currentViewConfig.datagrid.column[0];
			let defaultConfig = [{
				"Field": defaultCol.field,
				"Type": defaultCol.datatype,
				"ConditionValue": "",
				"Relationship": "",
				"Compare": "="
			}];
			let defualtCond = {
				positiontype: "flat",
				id: settingVue.toolCustom.uuid(),
				group: groupName,
				label: "",
				position: "up",
				scope: "fixed:" + JSON.stringify(defaultConfig),
				orderindex: settingVue.searcherCopy.condition.length,
			};
			DWDesigner.searcher.configRangeCondition({
				cond: defualtCond,
				isCond: true,
				isAdd: true,
				callBackObj: {
					ok: () => {
						settingVue.searcherCopy.condition.push(defualtCond);
						if (items == null) {
							settingVue.toClose++;
						} else {
							let insertIndx = items.length - 1; //如果下边再加菜单就要-2
							let newMenuCondChild = this.buildRangeConSubMenu(defualtCond, null, items.length - 4);
							items.splice(insertIndx, 0, newMenuCondChild);
						}
						if (deleteCB) {
							deleteCB();
						}
						//let searcherList = settingVue.searcher.menuList;
						this.changeDefaultIndex++;
					}
				},
			});
		},
		buildRangeConSubMenu(cond, item, i) {
			let that = this;
			let condType = DWDesigner.tool.buildSearchObj(cond);
			let child = {
				label: i + 1 + "、" + cond.label,
				obj: cond,
				name: "rangeCond",
				dragable: true,
				conf: condType
			}
			child.children = DWDesigner.searcher.buildRangeChildren(cond, condType,
				(type) => {
					DWDesigner.searcher.configRangeCondition({
						cond,
						isCond: true,
						callBackObj: {
							ok: () => {
								that.buildMenu();
							}
						},
					});
				},
				this.deleteCondSearcher);
			DWDesigner.tool.generMenuId(child, cond.id);
			return child;
		},
		buildMenu() {
			let that = this;
			let searcherList = settingVue.searcher.menuList = [];
			for (let search of settingVue.searcherCopy.likecondition) {
				let item = {
					isActive: false,
					icon: "",
					required: search.required,
					uicomponent: search.uicomponent,
					uirefObj: this.parseItem(search),
					label: search.label,
				};
				item.children = this.buildSubMenu(search, item)
				DWDesigner.tool.generMenuId(item, search.id);
				searcherList.push(item);
			}
			let condItems = {}, index = 0, inGroupIndex = 0;
			for (let cond of settingVue.searcherCopy.condition) {
				if (cond.positiontype == "flat") {
					if (condItems[cond.group]) {
						condItems[cond.group].index++;
						condItems[cond.group].children.push(this.buildRangeConSubMenu(cond, condItems[cond.group], condItems[cond.group].index));
					} else {
						let item = {
							rangeSearch: true,
							id: cond.group + index,
							conf: DWDesigner.tool.buildSearchObj(cond),
							label: cond.group,
						};
						//加常用组件
						item.children = [
							{
								label: cond.group,
								oldLabel: cond.group,
								id: settingVue.toolCustom.uuid(),
								required: true, //必填后增加括号
								requiredName: "名称",
								icon: "&#xe636;",
								update(val) {
									//更新所有组名称
									for (let c of settingVue.searcherCopy.condition) {
										if (c.group == val.oldLabel && c.positiontype == "flat") {
											c.group = val.label;
										}
									}
									val.oldLabel = val.label;
									that.buildMenu();
								},
								editable: true,
							},
							{
								topLine: true,
								label: "添加",
								id: settingVue.toolCustom.uuid(),
								icon: "&#xe623;",
								iconStyle: {color: "#3380e6"},
								style: {color: "#3380e6"},
								exec(val) {
									that.doAddCond(item.children);
								}
							},
						],
							item.children.push(this.buildRangeConSubMenu(cond, item, inGroupIndex));
						searcherList.push(item);
						condItems[cond.group] = item;
						condItems[cond.group].index = inGroupIndex;
					}
					index++;
				}
			}
			for (let g in condItems) {
				condItems[g].children.push({
					label: "删除",
					icon: "&#xe626;",
					id: settingVue.toolCustom.uuid(),
					iconStyle: {color: "red"},
					style: {color: "red"},
					exec() {
						that.deleteCondSearcherGroup(condItems[g])
					},
				})
			}
			searcherList.push(this.buildAddBtn())
		},
		saveLock: false,
		buildSubMenu(search, item) {
			let children = [], that = this;
			let labelItem = {
				label: search.label,
				icon: "&#xe636;",
				required: true, //必填后增加括号
				requiredName: "名称",
				update(val) {
					search.label = val.label;
					item.label = val.label;
					//	that.buildMenu();
				},
				editable: true,
			};
			children.push(labelItem);
			let itemCompare = {
				childrenAutoScroll: true,
				childrenNoIcon: true, //不显示图标
				label: "比较方式"
			}
			let uiItem = {
				label: "UI组件",
				childrenAutoScroll: true,
				childrenNoIcon: true, //不显示图标
				value: search.uicomponent,
				stext: search.uicomponent
			}
			if (search.uicomponent != "级联") {
				let fields = [], item =
					{
						label: "数据项",
						childrenAutoScroll: true,
						childrenNoIcon: true, //不显示图标
						stext: search.field,
						children: fields
					};
				for (let column of currentViewConfig.datagrid.column) {
					if (column.handleType == 0 || column.handleType == 1) {
						fields.push({
							label: column.label,
							field: column.field,
							column: column,
							titleStyle: {"max-width": "213px", "margin-right": "2px"},
							checked: column.field == search.field,
							exec(clickData) {
								item.stext = clickData.field;
								search.field = clickData.field;
								search.uiname = column.datatype;
								itemCompare.children = that.buildComparenChildren(search, itemCompare);
								let changeUI = (type) => {
									uiItem.value = uiItem.stext = search.uicomponent = type;
									for (let uivar of uiItem.children) {
										uivar.checked = uivar.label == type;
									}
								}
								changeUI(column.datatype == "DATE" ? "日期" : "文本");
								labelItem.label = clickData.label;
								search.label = clickData.label;
								that.buildMenu();
							}
						});
					}
				}
				children.push(item);
			}
			if (search.uicomponent != "级联" && search.uicomponent != "范围") {
				itemCompare.children = this.buildComparenChildren(search, itemCompare);
				children.push(itemCompare);
			}
			//UI组件配置
			let uiItemMenu = []
			for (let type of JSON.parse(JSON.stringify(this.uiType))) {
				type.exec = (val) => {
					if (val.label != search.uicomponent) {
						let likeCondition = that.findSearcherObj(val.id);
						//that.buildMenu();
						let oldVal = uiItem.value;
						let toChange = () => {
							uiItem.stext = type.label;
							uiItem.value = type.label;
							likeCondition.uicomponent = uiItem.value;
							item.uicomponent = uiItem.value;
						}
						if (val.config === false) {
							//直接切换
							toChange();
						} else {
							//弹出框，确定后回调
							this.configUI(type, val, {
								ok: () => {
									//确定后更改状态
									DWDesigner.searcher.saveLock = true;  //用于确定后，还会触发关闭恢复，设置锁定不允许执行恢复
									setTimeout(() => {
										DWDesigner.searcher.saveLock = false;
									}, 200);
									toChange();
								},
								close: () => {
									if (DWDesigner.searcher.saveLock) {
										return;
									}
									//取消时还原check
									for (let um of uiItemMenu) {
										um.checked = oldVal == um.label;
									}
								}
							});
						}
					}
					//settingVue.$forceUpdate();
				};
				type.checked = search.uicomponent == type.label;
				type.checkGroup = "uitype";
				type.likeCondition = search;
				if (type.config !== false) {
					type.btn = {
						label: "配置",
						exec: () => {
							this.configUI(type, type); //😓😓😓😓
						},
					};
				}
				uiItemMenu.push(type);
			}
			let defaultValueConfig = {
				topLine: true,
				label: "默认值",
				editType: "showTitle",
				value: search.uidefault,
				maxLength: 256,
				hidden: search.uicomponent === "级联" || search.uicomponent === "范围",
				buttonEdit: {
					icon: "&#xe78f;",
					exec: () => {
						$doExec("openAt", (val) => {
							search.uidefault = val;
							defaultValueConfig.value = val;
						}, search);
					}
				},
				update(obj) {
					search.uidefault = obj.value;
				},
				editable: true,
			};
			uiItemMenu.push(defaultValueConfig);
			uiItem.children = uiItemMenu;
			children.push(uiItem);
			//UI组件配置结束
			children.push({
				label: "必填",
				checked: search.required,
				multiple: true,
				checkGroup: "bt",
				exec(clickData) {
					item.required = search.required = clickData.checked;
					//that.buildMenu();
				}
			});
			let relationItem = {
				label: "关系",
				stext: this.relationType[search.relationship != "OR" ? "AND" : "OR"],
				childrenNoIcon: true, //不显示图标
				children: [
					{
						label: this.relationType["AND"],
						checked: search.relationship != "OR",
						exec(clickData) {
							search.relationship = "AND";
							relationItem.stext = clickData.label;
						}
					}, {
						label: this.relationType["OR"],
						checked: search.relationship == "OR",
						exec(clickData) {
							search.relationship = "OR";
							relationItem.stext = clickData.label;
						}
					}
				]
			};
			children.push(relationItem);
			children.push({
				label: "查询方式",
				stext: "条件",
				childrenNoIcon: true, //不显示图标
				children: [
					{
						label: "条件",
						checked: true,
						exec(clickData) {
						}
					},
					{
						label: "范围",
						exec(clickData) {
							settingVue.toClose++;
							DWDesigner.tool.confirm({
								title: "提示",
								content: "改为范围查询方式将会覆盖此配置，并放置到条件查询之后，确定更改？",
								onConfirm: function () {
									that.addRangeCon("", null, () => {
										let id = clickData.id.split("~")[0];
										//删除此对象
										DWDesigner.tool.deleteItem(settingVue.searcherCopy.likecondition, v => v.id == id, true);
										that.buildMenu();
									});
								}
							});
						}
					}
				]
			});
			children = children.concat([{
				topLine: true,
				label: "访问权限",
				stext: search.hasAc ? "部分人员可见" : "全员可见",
				needChangeState: () => {
					return [search, currentViewConfig.searcher.likecondition.find(value => value.id == search.id)];
				},
				icon: "&#xe659;",
				exec: settingVue.openAC
			}, {
				label: "删除",
				icon: "&#xe626;",
				iconStyle: {color: "red"},
				style: {color: "red"},
				exec: this.deleteSearcher,
			}, {
				label: search.id.toUpperCase(),
				type: "tip",
				value: "ID：" + search.id.toUpperCase()
			}
			])
			return children;
		},
		buildComparenChildren(search, itemCompare) {
			let compareChildren = [], clabel;
			for (let c of this.compareType) {
				if (c[0] == "isNull" || c[0] == "isNotNull") {
					continue;
				}
				if (c[2].indexOf(search.uiname == "BIGTEXT" ? "TEXT" : search.uiname) > -1) {
					if (search.comparetype == c[0]) {
						clabel = c[1]
					}
					compareChildren.push({
						label: c[1],
						id: "cType-" + c[0],
						cm: c[0],
						checked: search.comparetype == c[0],
						exec(clickData) {
							search.comparetype = c[0];
							itemCompare.stext = clickData.label;
						}
					})
				}
			}
			if (clabel == null) {
				itemCompare.stext = this.compareType[0][1];
				if (compareChildren[0] != null) {
					compareChildren[0].checked = true;
				}
				search.comparetype = this.compareType[0][0];
			} else {
				itemCompare.stext = clabel;
			}
			return compareChildren;
		},
		configUI(...args) {
			$doExec("openConfigUI", currentViewConfig, ...args);
		},
		findSearcherMenu(id) {
			id = id.split("~")[0];
			for (let m of settingVue.searcher.menuList) {
				if (m.id == id) {
					return m;
				}
			}
		},
		findSearcherObj(id) {
			id = id.split("~")[0];
			for (let m of settingVue.searcherCopy.likecondition) {
				if (m.id == id) {
					return m;
				}
			}
		},
		deleteCondSearcher(val, conditions, deleteCallback) {
			settingVue.toClose++;
			let id = val.id.split("~")[0];
			let cond = null, conditionIndx = -1;
			conditions = Array.isArray(conditions) ? conditions : settingVue.searcherCopy.condition;
			conditions.forEach((v, i) => {
				if (v.id == id) {
					cond = v;
					conditionIndx = i;
				}
			});
			DWDesigner.tool.confirm({
				title: "提示",
				content: "确定要删除吗？",
				onConfirm: function () {
					conditions.splice(conditionIndx, 1);
					if (deleteCallback != null) {
						deleteCallback();
					} else {
						DWDesigner.searcher.buildMenu();
					}
				}
			});
		},
		deleteCondSearcherGroup(val) {
			settingVue.toClose++;
			DWDesigner.tool.confirm({
				title: "提示",
				content: "确定要删除吗？",
				onConfirm: function () {
					DWDesigner.tool.deleteItem(settingVue.searcherCopy.condition, v => v.group == val.label && v.positiontype == "flat");
					DWDesigner.searcher.buildMenu();
				}
			});
		},
		deleteSearcher(data) {
			let menu = DWDesigner.searcher.findSearcherMenu(data.id);
			menu = menu == null ? data : menu;
			settingVue.toClose++;
			DWDesigner.tool.confirm({
				title: "提示",
				content: "确定要删除吗？",
				onConfirm: function () {
					settingVue.searcherCopy.likecondition.forEach((v, i) => {
						if (v.id == menu.id) {
							settingVue.searcherCopy.likecondition.splice(i, 1);
							return false;
						}
					});
					settingVue.searcher.menuList.forEach((v, i) => {
						if (v.id == menu.id) {
							settingVue.searcher.menuList.splice(i, 1);
							return false;
						}
					});
					//重新build
					//if (menu.refbuttonid == "exportDWData" || menu.refbuttonid == "print") {
					//	DWDesigner.searcher.buildRMenu();
					//	} else {
					//		DWDesigner.searcher.buildMenu();
					//	}
					DWDesigner.searcher.buildMenu();
				}
			});
		},
		saveData() {
			settingVue.searcherCopy.likecondition.forEach((n, v) => {
				n.orderindex = v;
			});
			//条件查询
			currentViewConfig.searcher = settingVue.searcherCopy;
			currentViewConfig.datagrid.autoSearch = settingVue.searcherCopy.autoSearch;
			settingVue.saveData({}, {
				saveCallback() {
					DWDesigner.tool.message("保存成功", "ok", 2000, {
						mode: true,
						callback() {
							settingVue.reloadHTML();
						}
					})
				}
			})
		},
		childrenDragStart() {
		},
		childrenDragMove() {
		},
		childrenDragSort(event, params) {
			let groupName = null;
			let menuList = params.menuList[0];
			for (let menu of menuList) {
				if (menu.conf) {
					groupName = menu.obj.group;
					break;
				}
			}
			let oldMenu = menuList[event.oldIndex];
			menuList.splice(event.oldIndex, 1);
			menuList.splice(event.newIndex, 0, oldMenu);
			this.sortRangeCondition(groupName);
			let index = 1;
			for (let menu of menuList) {
				if (menu.conf) {
					menu.label = index + "、" + menu.obj.label;
					index++;
				}
			}
		},
		moveNum: 0,
		dragStart() {
			this.moveNum = 0;
		},
		checkMoveSearcher(obj) {
			this.moveNum++; //解决第一次定位一个错误位置问题
			if (this.moveNum < 2) {
				obj.noMove = true;
				return;
			}
			if (obj.draggedContext.element.rangeSearch != obj.relatedContext.element.rangeSearch) {
				obj.noMove = true;
			}
		},
		sortRangeCondition(groupName) {
			let groups = [];
			//整理分组名称顺序
			for (let condMenu of settingVue.searcher.menuList) {
				if (condMenu.rangeSearch) {
					let childrenSort = [];
					if (groupName == condMenu.label) {
						//子排序
						condMenu.children.forEach((v, i) => {
							if (v.conf) { //排除4个固定菜单
								childrenSort.push(v.id);
							}
						});
					}
					groups.push({
						name: condMenu.label,
						children: childrenSort
					});
				}
			}
			let otherConds = [];
			//每个分组按顺序放入children
			for (let cond of settingVue.searcherCopy.condition) {
				if (cond.positiontype == "flat") {
					for (let g of groups) {
						if (g.name == cond.group) {
							//子排序
							if (g.name == groupName) {
								g.children.forEach((v, i) => {
									if (typeof v == "string" && v.indexOf(cond.id) > -1) {
										g.children[i] = cond;
										return false;
									}
								});
							} else {
								g.children.push(cond);
							}
						}
					}
				} else {
					otherConds.push(cond);
				}
			}
			let newCondition = [], index = 0;
			//把children放到新的对象
			for (let g of groups) {
				for (let con of g.children) {
					con.orderindex = index;
					newCondition.push(con)
					index++;
				}
			}
			//最后把其他的配置放回数组
			settingVue.searcherCopy.condition = newCondition.concat(otherConds);
		},
		sort(event) {
			if (event.oldIndex == event.newIndex) {
				return;
			}
			let oldSearchItem = settingVue.searcher.menuList[event.oldIndex];
			if (oldSearchItem.rangeSearch) {
				this.sortRangeCondition();
			} else {
				let copySearcher = settingVue.searcherCopy.likecondition;
				let oldSearcher = copySearcher[event.oldIndex];
				copySearcher.splice(event.oldIndex, 1);
				copySearcher.splice(event.newIndex, 0, oldSearcher);
				settingVue.searcherCopy.likecondition = copySearcher;
			}
		},
		parseItem(search) {
			if (search.uiref === "") {
				return {type: "input"}
			} else if (typeof (search.uiref) == 'string') {
				return JSON.parse(search.uiref);
			} else {
				return search.uiref;
			}
		},
		buildAddBtn() {
			let that = this;
			return {
				isActive: false,
				id: "addbtn1213",
				label: "添加",
				close: false,
				iconStyle: {color: "#3380e6"},
				style: {
					"width": "auto",
					"color": "#3380e6",
					"font-size": "12px !important",
					"border-style": "dashed",
					"padding": "3px 12px 3px"
				},
				drag: false, //不能拖动
				fixed: "last", //固定最后一位，不排序
				editable: false
			};
		},
		buildRangeChildren(cond, condType, configCallback, deleteCallback, other) {
			other = other == null ? {} : other;
			var type = condType.type;
			var txt;
			switch (type) {
				case 'fixed':
					txt = "固定值"
					break;
				case 'scope':
					txt = "范围值"
					break;
				case 'sql':
					txt = "常规SQL"
					break;
				case 'treesql':
					txt = "树形SQL"
					break;
				default:
					break;
			}
			let children = [{
				label: "配置",
				stext: txt,
				exec(val) {
					configCallback(type, cond);
				}
			}]
			if (other.showJls) {
				children.push(other.showJls);
			}
			children = children.concat([{
				label: "访问权限",
				icon: "&#xe659;",
				stext: cond.hasAc ? "部分人员可见" : "全员可见",
				needChangeState: () => {
					return [cond, currentViewConfig.searcher.condition.find(value => value.id == cond.id)];
				},
				exec: settingVue.openAC
			}, {
				topLine: true,
				label: "删除",
				icon: "&#xe626;",
				iconStyle: {color: "red"},
				style: {color: "red"},
				exec: deleteCallback,
			}])
			return children;
		},
		configRangeCondition(obj) {
			obj.relationType = DWDesigner.searcher.relationType;
			obj.compareType = DWDesigner.searcher.compareType;
			obj.dwViewId = currentViewConfig.id;
			obj.condConfig = DWDesigner.tool.buildSearchObj(obj.cond);
			let positionType = [];
			for (let pt of DWDesigner.searcher.positionType) {
				if (obj.isCond && pt[0] == "treesql") {
					continue;
				}
				if (obj.isGroupSearch && pt[0] == "sql") {
					continue;
				}
				positionType.push(pt);
			}
			obj.positionType = positionType;
			if (obj.isAdd) {
				delete obj.isAdd;
				$doExec("addTreeSearch", obj);
			} else {
				$doExec("configTreeSearch", obj);
			}
		},
	},
	groupSearch: {
		init() {
			$(".ui-grid-toolbar.pq-toolbar").append($("#dw_stb_div"));
			$("#dw_stb_div").append($("#console-setting-groupSearch-btn"));
			$("#dw_stb_div").append($("#designerGroupSearch"));
			this.bindEdit();
		},
		calcPos() {
			let width = $("#dw_stb_div")[0].offsetWidth;
			let dom = $("#console-setting-groupSearch-btn")[0];
			let domHeight = dom.offsetHeight;
			let domWidth = dom.offsetWidth;
			settingVue.groupSearchBottomBtnStyle.bottom = 0 - domHeight / 2 + "px";
			settingVue.groupSearchBottomBtnStyle.left = width / 2 - domWidth / 2 + "px";
		},
		bindEdit() {
			let that = this;
			let $dom = $("#dw_stb_div");
			$dom.off("mouseenter.vue").on("mouseenter.vue", function () {
				if (settingVue.enterEdit) {
					return;
				}
				settingVue.editType = "groupSearch";
				settingVue.enterEdit = false;
				setTimeout(() => {
					that.calcPos();
				}, 1);
			});
			$dom.off("mouseleave.vue").on("mouseleave.vue", function () {
				if (settingVue.enterEdit) {
					return;
				}
				settingVue.editType = "";
			});
		},
		enterEdit() {
			DWDesigner.maskExec();
			$("#dw_stb_div").addClass("designEdit");
			//进入编辑时，初始化参数
			this.buildMenu();
		},
		sortEndGroupSearch(event) {
			let sortArray = [];
			for (let condMenu of settingVue.groupSearch.menuList) {
				sortArray.push({id: condMenu.id});
			}
			let otherConds = [];
			//每个分组按顺序放入children
			for (let cond of settingVue.searcherCopy.condition) {
				if (cond.positiontype == "button") {
					for (let sortItem of sortArray) {
						if (cond.id == sortItem.id) {
							sortItem.obj = cond;
						}
					}
				} else {
					otherConds.push(cond);
				}
			}
			let newCondition = [], index = 0;
			//把children放到新的对象
			for (let sortItem of sortArray) {
				if (sortItem.obj) {
					sortItem.obj.orderindex = index;
					newCondition.push(sortItem.obj)
					index++;
				}
			}
			//最后把其他的配置放回数组
			settingVue.searcherCopy.condition = newCondition.concat(otherConds);
		},
		buildMenu() {
			let that = this;
			let groupSearch = settingVue.groupSearch.menuList = [];
			for (let cond of settingVue.searcherCopy.condition) {
				if (cond.positiontype == "button") {
					let condType = DWDesigner.tool.buildSearchObj(cond)
					let item = {
						id: cond.id,
						conf: condType,
						label: cond.label,
					};
					item.children = [{
						label: cond.label,
						required: true, //必填后增加括号
						requiredName: "名称",
						icon: "&#xe636;",
						update(val) {
							cond.label = val.label;
							item.label = val.label;
						},
						editable: true,
					}]
					item.children = item.children.concat(DWDesigner.searcher.buildRangeChildren(cond, condType,
						(type) => {
							DWDesigner.searcher.configRangeCondition({
								cond,
								isCond: true,
								isGroupSearch: true,
								callBackObj: {
									ok: () => {
										that.buildMenu();
									}
								}
							});
						},
						(val) => {
							settingVue.toClose++;
							let id = val.id.split("~")[0];
							DWDesigner.tool.confirm({
								title: "提示",
								content: "确定要删除吗？",
								onConfirm: function () {
									settingVue.searcherCopy.condition.forEach((v, i) => {
										if (v.id == id) {
											settingVue.searcherCopy.condition.splice(i, 1);
										}
									});
									DWDesigner.groupSearch.buildMenu();
								}
							});
						}, {
							noShowSqlCond: true,
							showJls: {
								label: "显示记录数",
								checked: cond.showCount,
								checkGroup: "jls",
								multiple: true,
								exec(val) {
									cond.showCount = val.checked;
								}
							}
						})
					);
					DWDesigner.tool.generMenuId(item, cond.id);
					groupSearch.push(item);
				}
			}
			groupSearch.push(this.buildAddBtn())
		},
		buildAddBtn() {
			let that = this;
			return {
				isActive: false,
				id: "addbtn9527",
				label: "添加",
				close: false,
				drag: false, //不能拖动
				fixed: "last", //固定最后一位，不排序
				editable: false,
			};
		},
		addGroupSearch: function (data) {
			if (data.id != 'addbtn9527') {
				return;
			}
			let count = 0;
			for (let cond of settingVue.searcherCopy.condition) {
				if (cond.positiontype == "button") {
					count++;
				}
			}
			// if (count > 9) {
			// 	DWDesigner.tool.message("分组查询不能超过10个", "warning", 2000);
			// 	return;
			// }
			let defaultCol = currentViewConfig.datagrid.column[0];
			let defaultConfig = [{
				"Field": defaultCol.field,
				"Type": defaultCol.datatype,
				"ConditionValue": "",
				"Relationship": "",
				"Compare": "="
			}];
			let searchGroup = {
				positiontype: "button",
				id: settingVue.toolCustom.uuid(),
				showCount: true,
				//label: "条件组" + (settingVue.groupSearch.menuList.length + 1),
				group: "sg",
				label: "",
				scope: "fixed:" + JSON.stringify(defaultConfig),
				position: "left",
				orderindex: settingVue.searcherCopy.condition.length,
			}
			let that = this;
			DWDesigner.searcher.configRangeCondition({
				cond: searchGroup,
				isCond: true,
				isGroupSearch: true,
				isAdd: true,
				callBackObj: {
					ok: () => {
						settingVue.searcherCopy.condition.push(searchGroup);
						that.buildMenu();
					}
				}
			});
			settingVue.toClose++;
		},
		saveData() {
			settingVue.searcherCopy.likecondition.forEach((n, v) => {
				n.orderindex = v;
			});
			//条件查询
			currentViewConfig.searcher = settingVue.searcherCopy;
			settingVue.saveData({}, {
				saveCallback() {
					DWDesigner.tool.message("保存成功", "ok", 2000, {
						mode: true,
						callback() {
							settingVue.reloadHTML();
						}
					})
				}
			})
		},
	},
	tree: {
		init() {
			let $treeBtn = $("#console-setting-treeBtn"), $sLeft = $("#simple-left");
			$sLeft.append($treeBtn);
			$sLeft.css("overflow", "visible");
		},
		initReady() {
			let $treeBtn = $("#console-setting-treeBtn"), $sLeft = $("#simple-left");
			settingVue.menuList = this.buildMenu();
			settingVue.bindMenu($treeBtn, {
				field: "onlyonetreeid",
				positionType: "left",
				data: settingVue.menuList,
				enter: () => {
					$sLeft.addClass("treeactive");
				},
				leave: () => {
				}
			});
		},
		buildMenu() {
			let children = [{
				label: "添加",
				icon: "&#xe623;",
				iconStyle: {color: "#3380e6"},
				style: {color: "#3380e6"},
				exec(val) {
					let cond = {
						positiontype: "tree",
						id: settingVue.toolCustom.uuid(),
						group: "",
						label: "",
						scope: "fixed:[]",
						position: "left",
						orderindex: currentViewConfig.searcher.condition.length,
					}
					DWDesigner.searcher.configRangeCondition({
						cond,
						isAdd: true
					});
				}
			}];
			let groups = [], groupObjs = {};
			for (let cond of currentViewConfig.searcher.condition) {
				if (cond.positiontype == "tree") {
					if (groupObjs[cond.group]) {
						groupObjs[cond.group].push(cond);
					} else {
						groupObjs[cond.group] = [cond];
						groups.push(cond.group);
					}
				}
			}
			let i = 0;
			for (let group of groups) {
				let item = {
					topLine: i == 0,
					label: group,
					group: true,
					iconStyle: {
						width: "0px"
					},
					titleStyle: {
						"margin-left": "-4px"
					},
				};
				children.push(item);
				let j = 0;
				for (let cond of groupObjs[group]) {
					let condConfig = DWDesigner.tool.buildSearchObj(cond);
					let configChildren = DWDesigner.searcher.buildRangeChildren(cond, condConfig, (type) => {
						DWDesigner.searcher.configRangeCondition({
							cond
						});
					}, (val) => {
						DWDesigner.searcher.deleteCondSearcher(val, currentViewConfig.searcher.condition, () => {
							settingVue.menuList = DWDesigner.tree.buildMenu();
							settingVue.saveData({}, {
								saveCallback() {
									DWDesigner.tool.message("保存成功", "ok", 2000, {
										mode: true,
										callback() {
											settingVue.reloadHTML();
										}
									})
								}
							})
						});
					}, {
						showTreeSql: true,
					});
					let item = {
						cond,
						range: true,
						dragable: true,
						gname: group,
						label: j + 1 + "、" + cond.label,
						children: configChildren,
					};
					DWDesigner.tool.generMenuId(item, cond.id);
					children.push(item);
					j++;
				}
				i++;
			}
			return children;
		},
		dragTreeStart(event) {
		},
		checkTreeSortMove(event) {
		},
		dragTreeEnd(event) {
			let copySearcher = settingVue.menuList;
			let oldSearcher = copySearcher[event.oldIndex];
			copySearcher.splice(event.oldIndex, 1);
			copySearcher.splice(event.newIndex, 0, oldSearcher);
			let otherConds = [], treeConds = {};
			for (let cond of currentViewConfig.searcher.condition) {
				if (cond.positiontype == "tree") {
					treeConds[cond.id] = cond;
				} else {
					otherConds.push(cond);
				}
			}
			let groupSort = [], index = 0;
			let groupName = null;
			for (let condMenu of copySearcher) {
				if (condMenu.range) {
					let cond = treeConds[condMenu.id];
					cond.group = groupName;
					cond.orderindex = index;
					groupSort.push(cond);
					index++;
				} else if (condMenu.group) {
					groupName = condMenu.label;
				}
			}
			//最后把其他的配置放回数组
			currentViewConfig.searcher.condition = groupSort.concat(otherConds);
			settingVue.menuList.length = 0;
			for (let item of DWDesigner.tree.buildMenu()) {
				settingVue.menuList.push(item);
			}
			//存储
			settingVue.saveData();
		},
	},
	mask: {
		showMask($dom) {
			//特殊情况偏移量
			let bottomTopA = 0, rightLeftA = 0, topHeightA = 0;
			if ($dom.attr("id") == "console-setting-toolbar-div") {
				bottomTopA -= 1;
				// rightLeftA += 5;
			}
			if ($dom.attr("id") == "dw_stb_div") {
				rightLeftA -= 1;
			}
			let offset = $dom.offset(), width = $dom.outerWidth(), height = $dom.outerHeight();
			let leftWidth = offset.left, topHeight = offset.top + topHeightA, bottomTop = height + offset.top + bottomTopA, rightLeft = width + offset.left + rightLeftA;
			let rightTop = topHeight;
			let rightHeight = bottomTop - topHeight;
			//左侧（计算width，高度100），上侧（取左侧width作为left，计算高度），下侧（取左侧width作为left，计算top定位），右侧（计算top，下侧的top减去上侧的高度）
			$("#vueEditLeftMask").css({
				width: leftWidth
			}).show();
			$("#vueEditTopMask").css({
				height: topHeight,
				left: leftWidth,
			}).show();
			$("#vueEditBottomMask").css({
				top: bottomTop,
				left: leftWidth,
				height: "100%"
			}).show();
			$("#vueEditRightMask").css({
				left: rightLeft,
				top: rightTop,
				height: rightHeight,
				width: "100%"
			}).show();
		},
		closeMask() {
			$("#vueEditTopMask").hide();
			$("#vueEditBottomMask").hide();
			$("#vueEditLeftMask").hide();
			$("#vueEditRightMask").hide();
		}
	},
});
