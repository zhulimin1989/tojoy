let vueMixin = {
	grid: {
		methods: {
			findMenuNoByName(list, name) {
				let no = -1;
				list.forEach((k, v) => {
					if (k.name == name) {
						no = v;
						return false;
					}
				});
				return no;
			},
			showMenu(obj) {
				this.nextTransmit.parentValue.id = obj.field;
				this.nextTransmit.popToTarget = obj.target;
				this.nextTransmit.showPop++;
				this.nextTransmit.offset = obj.offset;
				this.menuList = obj.data;
			},
			openState(params) {
				if (!params.open) {
					if (window.$grid != null) {
						DWDesigner.grid.closeActiveMenu();
					} else {
						$(".awsui-grid-list .colMenuActive").removeClass("colMenuActive");
					}
					$("#simple-left").removeClass("treeactive");
					//用于退出菜单状态时，更新
					//this.$forceUpdate();
					//this.isHoverObj[params.value.id] = false;
				}
			},
			liClick(clickData, params) {
				if (clickData.exec) {
					clickData.exec(clickData, params);
				}
			},
			getCol(field) {
				field = field.split("~")[0];
				for (let c of currentViewConfig.datagrid.column) {
					if (c.field == field) {
						return c;
					}
				}
			},
			updateColLabel(val) {
				let col = this.getCol(val.id);
				col.label = val.label;
				this.saveData();
			},
		},
		data() {
			return {
				menuList: [],
				nextTransmit: {
					root: true,
					parentValue: {},
					keepPopClose: false,
					showPop: 0,
					closePop: 0
				},
			}
		}
	},
	toolbar: {
		methods: {
			openSorted() {
				$doExec("openSorted", {currentViewConfig});
			},
			toolbarIconClick(data) {
				let btn = data.btn;
				if (data.refbuttonid == "sorted") {
					return;
				}
				if (data.create) {
					this.toClose++;
					data.create = false;
					data.childrenTemp = data.children; //不显示菜单
					delete data.children;
					DWDesigner.toolbar.doAddBtn({id: data.refbuttonid})
				} else {
					btn.isshow = !btn.isshow;
					if (btn.isshow) {
						if (data.childrenTemp != null) {
							data.children = data.childrenTemp;
						}
					} else {
						this.toClose++;
						data.childrenTemp = data.children; //不显示菜单
						delete data.children;
					}
				}
			},
			toenterEditToolbar() {
				$("#console-setting-toolbar-div").addClass("editingToolbar");
				this.enterEdit = true;
				this.showMask($("#console-setting-toolbar-div"));
				this.toolbarCopy = JSON.parse(JSON.stringify(currentViewConfig.toolbar));
				DWDesigner.toolbar.enterEdit();
				$("#execToolbar").hide();
				$(".ui-grid-toolbar.pq-toolbar").find("[name=iconBtn]").hide();
				setTimeout(() => {
					DWDesigner.toolbar.calcToolbarPos();
				})
			},
			btnStyle(child) {
				let btn = child.btn;
				let style = {};
				if (child.id == 'addbtn1212') {
					return {color: '#3380e6', display: 'flex',"align-items": "baseline",  "border-style": "dashed", "padding": "4px 15px 3px 12px","font-size" : "12px !important",};
				}
				if (btn.fontColor != '') {
					style.color = btn.fontColor;
				}
				if (btn.bgColor != '') {
					style["background-color"] = btn.bgColor;
				}
				return style;
			},
			ishowLeftToolbar(item) {
				return item.refbuttonid != 'print' || window.$grid != null;
			},
			btnClass(child) {
				return {
					button: true,
					hasChild: child.children != null && child.children.length > 0,
					btnSep: child.refbuttonid == "separator" || child.id == "addbtn1212",
					[child.cls]: true,
					blue: child.refbuttonid == 'new',
					red: child.refbuttonid == 'delete'
				}
			},
			saveToolbar() {
				DWDesigner.toolbar.saveData();
			},
			deleteBtn(val) {
				DWDesigner.toolbar.deleteBtn(val);
			},
			sortEndToolbar(...args) {
				DWDesigner.toolbar.sort(...args);
			},
			isConfigBtn(item){
				if(item.data.refbuttonid == 'delete' && window.dwType == 0 && currentViewConfig.implClassName != "com.actionsoft.bpms.dw.design.dataview.MyTaskDataView"){
					//流程视图里的非待办视图时，删除按钮隐藏
					return false;
				}
				return true;
			},
			outEditToolbar() { //toolbar退出编辑
				$("#toolDiv").css("width", "auto")
				$("#console-setting-toolbar-div").removeClass("designEdit").removeClass("editingToolbar");
				$("#execToolbar").show();
				$(".ui-grid-toolbar.pq-toolbar").find("[name=iconBtn]").show();
				settingVue.editType = "";
				this.enterEdit = false;
				if ($("#enterEditNewBtn").length > 0) {
					$("#enterEditNewBtn").tooltip().closeAll();
				}
				this.closeMask();
			},
		},
		data() {
			return {
				toolbarBottomBtnStyle: {
					bottom: 0,
					left: 0,
				},
				toolbar: {
					menuList: [],
				},
				toolbarCopy: {},
				toolbarRightBtn: {
					menuList: [],
				},
				toolbarEditOpt: {
					customClass: {
						root: "toolbar-customT-root",
						base: "toolbar-customT-base",
						open: "toolbar-customT-open",
						isActive: "toolbar-customT-isActive",
						disable: "toolbar-customT-disable",
					},
					customTemplate: true,
					draggable: true, //拖拽
					absoluteTop: 0, //相对偏移量
					absoluteLeft: 4, //相对偏移量
					zIndex: 12040,
					targetMenu: true,
				},
				toolbarEditRightIconOpt: {
					customClass: {
						root: "toolbar-customT-root",
						base: "toolbar-customT-base",
						open: "toolbar-customT-open",
						isActive: "toolbar-customT-isActive",
						disable: "toolbar-customT-disable",
					},
					customTemplate: true,
					draggable: false, //拖拽
					absoluteTop: 0, //相对偏移量
					absoluteLeft: 4, //相对偏移量
					zIndex: 12040,
					targetMenu: true,
				},
			}
		}
	},
	searcher: {
		methods: {
			deleteSearch(val) {
				DWDesigner.searcher.deleteSearcher(val);
			},
			toenterEditSearcher() {
				this.enterEdit = true;
				this.showMask($("#searchertoolbar"));
				this.searcherCopy = JSON.parse(JSON.stringify(currentViewConfig.searcher));
				this.searcherCopy.autoSearch = currentViewConfig.datagrid.autoSearch;
				DWDesigner.searcher.enterEdit();
				//$("#execToolbar").hide();
				//$(".ui-grid-toolbar.pq-toolbar").find("[name=iconBtn]").hide();
				setTimeout(() => {
					DWDesigner.grid.resizeDWGrid();
					DWDesigner.searcher.calcPos();
				});
			},
			searcherClass(child) {
				return {
					// button: true,
					// hasChild: child.children != null && child.children.length > 0,
					// btnSep: child.refbuttonid == "separator" || child.id == "addbtn1212",
					// [child.cls]: true,
					// blue: child.refbuttonid == 'new',
					// red: child.refbuttonid == 'delete'
				}
			},
			saveSearcher() {
				DWDesigner.searcher.saveData();
			},
			deleteBtn(val) {
				DWDesigner.searcher.deleteSearcher(val);
			},
			dragStart(...args) {
				DWDesigner.searcher.dragStart(...args);
			},
			sortEndSearcher(...args) {
				DWDesigner.searcher.sort(...args);
			},
			childrenDragSort(...args) {
				DWDesigner.searcher.childrenDragSort(...args);
			},
			childrenDragStart(...args) {
				DWDesigner.searcher.childrenDragStart(...args);
			},
			childrenDragMove(...args) {
				DWDesigner.searcher.childrenDragMove(...args);
			},
			checkMoveSearcher(...args) {
				return DWDesigner.searcher.checkMoveSearcher(...args);
			},
			outEditSearcher() { //退出编辑
				let close = $("#openSearcherBtn").attr("state") == "close"
				if (close) {
					$("#searchertoolbar").find(" .searcherTile").show();
				} else {
					$("#searchertoolbar").find(" .searcherTile,.sfdiv").show();
				}
				$("#searchertoolbar").removeClass("designEdit");
				settingVue.editType = "";
				this.enterEdit = false;
				this.closeMask();
				setTimeout(() => {
					DWDesigner.grid.resizeDWGrid();
				});
			},
			//高级选项配置
			advancedOptionConfig() {
				let $this = this;
			},
			//高级选项遮罩开关方法
			advancedOptionMask(fals) {
				let $this = this;
				$this.whetherOpenMask = fals.fal
			}
		},
		data() {
			return {
				searcherBottomBtnStyle: {
					bottom: 0,
					left: 0,
				},
				searcher: {
					menuList: [],
				},
				searcherCopy: {},
				searcherEditOpt: {
					customClass: {
						root: "searcher-customT-root",
						base: "searcher-customT-base",
						open: "searcher-customT-open",
						isActive: "searcher-customT-isActive",
						disable: "searcher-customT-disable",
					},
					columnNum: currentViewConfig.searcher.tdGroup,
					marginLeftForColumnNum: 3 + 1 + 9 + 1,
					customTemplate: true,
					draggable: true, //拖拽
					absoluteTop(obj) {
						if (obj.root) {
							let $searcherRoot = $(".searcher-customT-root");
							let st = $searcherRoot.scrollTop();
							let sh = $searcherRoot.height();
							let tt = obj.popToTarget.offsetTop;
							let h = st + sh - tt;// 获取此元素可视的高度
							let th = obj.popToTarget.offsetHeight;
							if (h < th) {
								return -(th - h); //返回相对偏移量
							}
						} else {
							return -10;
						}
						return 0;
					}, //相对偏移量
					absoluteLeft: 4, //相对偏移量
					zIndex: 12040,
					targetMenu: true,
				},
			}
		}
	},
	groupSearch: {
		methods: {
			saveGroupSearch() {
				DWDesigner.groupSearch.saveData();
			},
			deleteGroupSearch(val) {
				DWDesigner.groupSearch.deleteSearch(val);
			},
			sortEndGroupSearch(...args) {
				DWDesigner.groupSearch.sortEndGroupSearch(...args);
			},
			btnGroupSearchClass(data) {
				let isAdd = data.id == "addbtn9527";
				return {
					button: true,
					"groupSearch": true,
					"dw-sbtn-select": !isAdd,
					"dw-sbtn-editor": !isAdd,
					"hasChild": !isAdd,
					"dw-sbtn-add": isAdd
				}
			},
			toenterEditGroupSearch() {
				$("#console-setting-toolbar-div").addClass("lockNoHover"); //锁定toolbar部分防止hover
				$("#dw_stb_div").addClass("designEdit")
				this.editType = "groupSearch";
				this.enterEdit = true;
				$("#dw_stb_div>button").hide();
				this.searcherCopy = JSON.parse(JSON.stringify(currentViewConfig.searcher));
				DWDesigner.groupSearch.enterEdit();
				setTimeout(() => {
					DWDesigner.grid.resizeDWGrid();
					DWDesigner.groupSearch.calcPos();
					this.showMask($("#dw_stb_div"));
				});
			},
			outEditGroupSearch() { //退出编辑
				$("#console-setting-toolbar-div").removeClass("lockNoHover"); //锁定toolbar部分防止hover
				$("#dw_stb_div").removeClass("designEdit")
				$("#dw_stb_div>button").css("display", "inline-block");
				settingVue.editType = "";
				this.enterEdit = false;
				this.closeMask();
				setTimeout(() => {
					DWDesigner.grid.resizeDWGrid();
				});
			},
		},
		data() {
			return {
				groupSearch: {
					menuList: [],
				},
				groupSearchEditOpt: {
					customClass: {
						root: "toolbar-customT-root",
						base: "toolbar-customT-base",
						open: "toolbar-customT-open",
						isActive: "toolbar-customT-isActive",
						disable: "toolbar-customT-disable",
					},
					customTemplate: true,
					draggable: true, //拖拽
					absoluteTop: 0, //相对偏移量
					absoluteLeft: 4, //相对偏移量
					zIndex: 12040,
					targetMenu: true,
				},
				groupSearchBottomBtnStyle: {
					bottom: 0,
					left: 0,
				}
			}
		}
	}
}
let settingVue = new Vue({
	el: '#consoleSetting',
	mixins: [vueMixin.grid, vueMixin.toolbar, vueMixin.searcher, vueMixin.groupSearch],
	template: "#console-setting-template-menu",
	components: {},
	methods: {
		showMask($dom) {
			setTimeout(() => {
				DWDesigner.mask.showMask($dom);
			})
		},
		closeMask() {
			DWDesigner.mask.closeMask();
		},
		bindMenu($el, obj) {
			let value = obj.data;
			let that = this;
			$el.off("mouseenter.vue").on("mouseenter.vue", e => {
				if (that.keepPopClose) {
					return;
				}
				let offset = $el.offset();
				if (obj.positionType == "left") {
					offset.left += $el.width() + 17;
					offset.top -= $el.height() + 17;
					that.popStyle["padding-left"] = "2px";
				} else {
					offset.left += 4;
					offset.top -= 2;
					delete that.popStyle["padding-left"];
				}
				if (obj.enter) {
					obj.enter();
				}
				that.showMenu({
					target: $el[0],
					field: obj.field,
					data: value,
					offset
				});
			})
			$el.off("mouseleave.vue").on("mouseleave.vue", e => {
				if (obj.leave) {
					obj.leave();
				}
				that.nextTransmit.closePop++;
			})
		},
		reloadHTML() {
			window.location.reload();
		},
		saveData(partData, params) {
			params = params ? params : {};
			$doExec("saveDWSetting", {}, {all: true, saveCallback: params.saveCallback});
		},
		openAC(...arg) {
			$doExec("openAC", ...arg);
		}
	},
	data() {
		return {
			toClose: 0,
			popStyle: {},
			editType: "",
			enterEdit: false,
			editStyle: {
				top: 0,
				right: 0,
				visibility: "hidden"
			},
			whetherOpenMask: false
		}
	},
	mounted() {
		DWDesigner.vueMounted();
		this.$nextTick(() => {
			$('body').prepend($('#vueAdvancedOptionsMaskLayer'));
		})
		//this.$nextTick(() =>
		//})
	}
});
